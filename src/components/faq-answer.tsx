import React from 'react';
import Link from 'next/link';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';
import { splitIntoParagraphs } from '@/lib/prose';

export interface SeeAlsoLink {
  href: string;
  anchor: string;
}

/**
 * Shared shell for the one-question-per-page /faq/ answers.
 *
 * Deliberately plain: the question is the H1, the direct answer is the first
 * sentence of the body, and the only extra element is a "See also" line. No
 * FAQPage schema and no accordion, per the cornerstone spec.
 */
export function FaqAnswerPage({
  question,
  slug,
  body,
  seeAlso,
}: {
  question: string;
  slug: string;
  body: string;
  seeAlso: SeeAlsoLink[];
}) {
  return (
    <main className="marketing">
      <MarketingNav currentPath="/faq" />

      <div className="max-w-3xl mx-auto px-6 py-12">
        <SemanticBreadcrumb
          items={[
            { name: 'Home', item: '/' },
            { name: 'FAQ', item: '/faq' },
            { name: question, item: `/faq/${slug}` },
          ]}
        />

        {/* Global CSS zeroes margins on h1-h4 and p, so spacing lives on wrappers. */}
        <div className="pb-5">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#20302a] tracking-tight leading-tight">
            {question}
          </h1>
        </div>

        {/*
          The approved body is stored as one exact string; it is split into
          short paragraphs for scannability only. splitIntoParagraphs re-joins
          to the original text, and a test enforces that.
        */}
        <div className="max-w-2xl">
          {splitIntoParagraphs(body).map((para, idx) => (
            <div key={para.slice(0, 40)} className="pb-5">
              <p
                className={
                  idx === 0
                    ? 'text-lg md:text-xl font-semibold text-[#1f2d26] leading-relaxed'
                    : 'text-base md:text-lg text-[#374a3e] leading-relaxed'
                }
              >
                {para}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#dde4d4]">
          <p className="text-sm text-[#556658]">
            <span className="font-bold text-[#1f2d26]">See also:</span>{' '}
            {seeAlso.map((link, idx) => (
              <React.Fragment key={link.href}>
                {idx > 0 && ' · '}
                <Link
                  href={link.href}
                  className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
                >
                  {link.anchor}
                </Link>
              </React.Fragment>
            ))}
          </p>
        </div>

        <div className="mt-8">
          <p className="text-sm">
            <Link href="/faq" className="font-semibold text-[#ea580c] hover:underline">
              Back to the dumpster rental software FAQ
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
