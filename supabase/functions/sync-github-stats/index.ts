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
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method not allowed', { status: 405 });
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

    const supabase = createClient(supabaseUrl, serviceKey);
    const { error } = await supabase.from('github_stats_cache').upsert({
      id: 1,
      total_commits_year: user.contributionsCollection.contributionCalendar.totalContributions,
      public_repos: user.repositories.totalCount,
      total_stars: totalStars,
      contribution_weeks: weeks,
      pinned_repos: pinned,
      latest_sha: 'live',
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
