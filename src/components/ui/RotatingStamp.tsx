import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function RotatingStamp({
  label = 'EXPLORE WORK · SELECTED CASES · ',
  onClick,
  href,
  direction = 'down',
  color = '#FF5A26',
  className,
}: {
  label?: string;
  onClick?: () => void;
  href?: string;
  direction?: 'down' | 'up';
  color?: string;
  className?: string;
}) {
  const Icon = direction === 'down' ? ArrowDownRight : ArrowUpRight;
  const pathId = `stamp-path-${direction}-${color.replace('#', '')}`;

  const inner = (
    <span
      className={cn(
        'stamp-trigger group relative inline-flex h-[116px] w-[116px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45',
        className,
      )}
    >
      <svg className="stamp-spin absolute inset-0 h-full w-full" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id={pathId} d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
        </defs>
        <text
          fill={color}
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-mono uppercase"
        >
          <textPath href={`#${pathId}`}>{label}</textPath>
        </text>
      </svg>
      <span className="surface-glass-chip relative flex h-12 w-12 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
        <Icon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
      </span>
    </span>
  );

  if (href) {
    return (
      <a href={href} aria-label={label.trim()} data-cursor="OPEN" className="inline-block">
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={label.trim()} data-cursor="OPEN" className="cursor-pointer">
      {inner}
    </button>
  );
}
