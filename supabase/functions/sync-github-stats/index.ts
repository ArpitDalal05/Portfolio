-- Supabase Edge Function: sync-github-stats
-- Runs via pg_cron every 6 hours or manual POST from /admin
import { createClient } from 'jsr:@supabase/supabase-js@2';

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, orderBy: { field: PUSHED_AT, direction: DESC }) {
        totalCount
        nodes {
          stargazerCount
        }
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
            }
          }
        }
      }
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            stargazerCount
            pushedAt
            primaryLanguage { name color }
          }
        }
      }
    }
  }
`;

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const syncSecret = Deno.env.get('SYNC_SECRET');
  if (!syncSecret) {
    return Response.json({ ok: false, error: 'Missing SYNC_SECRET' }, { status: 500 });
  }
  const provided = new TextEncoder().encode(req.headers.get('x-sync-secret') ?? '');
  const expected = new TextEncoder().encode(syncSecret);
  let diff = provided.length ^ expected.length;
  for (let i = 0; i < Math.max(provided.length, expected.length); i += 1) {
    diff |= (provided[i] ?? 0) ^ (expected[i] ?? 0);
  }
  if (diff !== 0) {
    return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const token = Deno.env.get('GITHUB_TOKEN');
  const username = Deno.env.get('GITHUB_USERNAME') ?? 'ArpitDalal05';
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!token || !supabaseUrl || !serviceKey) {
    return Response.json({ ok: false, error: 'Missing required secrets' }, { status: 500 });
  }

  try {
    const ghRes = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'arpit-portfolio-sync',
      },
      body: JSON.stringify({ query: QUERY, variables: { login: username } }),
    });

    if (!ghRes.ok) {
      return Response.json({ ok: false, error: `GitHub API ${ghRes.status}` }, { status: 502 });
    }

    const payload = await ghRes.json();
    const user = payload?.data?.user;
    if (!user) {
      return Response.json({ ok: false, error: 'Empty GitHub user payload' }, { status: 502 });
    }

    const totalStars = (user.repositories.nodes as { stargazerCount: number }[]).reduce(
      (sum, r) => sum + (r.stargazerCount ?? 0),
      0,
    );
    const weeks = (
      user.contributionsCollection.contributionCalendar.weeks as {
        contributionDays: { contributionCount: number }[];
      }[]
    )
      .slice(-24)
      .map((w) => w.contributionDays.reduce((s, d) => s + d.contributionCount, 0));

    const pinned = (user.pinnedItems.nodes as Array<{
      name: string;
      description: string | null;
      url: string;
      stargazerCount: number;
      pushedAt: string;
      primaryLanguage: { name: string; color: string } | null;
    }>).map((r) => ({
      name: r.name,
      description: r.description,
      url: r.url,
      stars: r.stargazerCount,
      pushed_at: r.pushedAt,
      language: r.primaryLanguage?.name ?? null,
      language_color: r.primaryLanguage?.color ?? '#747F91',
    }));

    // Real HEAD SHA for the hero/footer colophon (keep existing value if unavailable).
    let latestSha = '';
    try {
      const commitRes = await fetch(
        `https://api.github.com/repos/${username}/Portfolio/commits?per_page=1`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'User-Agent': 'arpit-portfolio-sync',
          },
        },
      );
      if (commitRes.ok) {
        const commits = await commitRes.json();
        latestSha = typeof commits?.[0]?.sha === 'string' ? commits[0].sha : '';
      }
    } catch {
      // Leave latest_sha untouched on the existing row.
    }

    const supabase = createClient(supabaseUrl, serviceKey);
    const { error } = await supabase.from('github_stats_cache').upsert({
      id: 1,
      total_commits_year: user.contributionsCollection.contributionCalendar.totalContributions,
      public_repos: user.repositories.totalCount,
      total_stars: totalStars,
      contribution_weeks: weeks,
      pinned_repos: pinned,
      ...(latestSha ? { latest_sha: latestSha } : {}),
      synced_at: new Date().toISOString(),
    });

    if (error) {
      return Response.json({ ok: false, error: error.message }, { status: 500 });
    }

    return Response.json({ ok: true, synced_at: new Date().toISOString() });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
});
