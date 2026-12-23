'use client';

import React from 'react';
import { usePortfolioData } from './PortfolioDataContext';

export function ExperienceSection() {
  const { data } = usePortfolioData();
  const entries = data.experience ?? [];

  if (entries.length === 0) return null;

  const padTwo = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="experience"
      className="mx-auto max-w-[1320px] scroll-mt-24 px-5 pb-[88px] pt-[48px] sm:px-10 md:pb-[120px] md:pt-[64px]"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
        <span>Work &amp; experience</span>
        <span className="tabular-index text-[var(--ink)]">
          {padTwo(entries.length)} roles
        </span>
      </div>

      <div className="mt-8 divide-y divide-[var(--border)] border-b border-[var(--border)]">
        {entries.map((item, idx) => (
          <article
            key={item.id || `${item.organization}-${idx}`}
            className="grid gap-6 py-9 md:grid-cols-12 md:gap-8"
          >
            <div className="font-mono text-xs text-[var(--ink-muted)] tabular-index md:col-span-1">
              {padTwo(idx + 1)}
            </div>

            <div className="space-y-2 md:col-span-4">
              <h3 className="editorial-tracking font-serif text-2xl leading-tight text-[var(--ink)] sm:text-3xl">
                {item.role}
              </h3>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink)]">
                {item.organization}
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                <span>{item.period}</span>
                {item.type && (
                  <>
                    <span>·</span>
                    <span>{item.type}</span>
                  </>
                )}
                {item.location && (
                  <>
                    <span>·</span>
                    <span>{item.location}</span>
                  </>
                )}
              </div>
              {item.credential && (
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent-champagne)' }}
                    />
                    {item.credential}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-4 md:col-span-7">
              {item.summary && (
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {item.summary}
                </p>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <ul className="space-y-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--ink-muted)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.skills && item.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
