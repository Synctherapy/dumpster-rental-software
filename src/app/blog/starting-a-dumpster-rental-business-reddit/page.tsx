import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';

/**
 * Spec section 4.9.
 *
 * DRAFT is true until seo/reddit-notes.md holds real threads. While it is
 * true the page is noindex, it is kept out of the sitemap, and nothing
 * claims to report what Reddit says. A page titled "Lessons From Reddit"
 * that does not report real threads is the exact failure the spec's
 * source rule exists to prevent, so the thread-sourced sections below are
 * left empty rather than filled from memory.
 *
 * To publish: add the notes, write the H2 sections from them, set DRAFT to
 * false, add the route to src/app/sitemap.ts, and add the inbound link from
 * /blog/how-to-start-a-dumpster-rental-business.
 */
const DRAFT = true;

const TITLE = 'Starting a Dumpster Rental Business: Lessons From Reddit';
const SLUG = 'starting-a-dumpster-rental-business-reddit';

export const metadata = {
  title: TITLE,
  description:
    'What people starting a dumpster rental business learn on Reddit: startup costs, first containers, pricing, and when software is worth it.',
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/blog/${SLUG}`,
  },
  ...(DRAFT ? { robots: { index: false, follow: false } } : {}),
};

/**
 * Written from this site's own published posts, which section 4.9 permits as
 * the only source for figures. Nothing here is attributed to Reddit.
 */
const SOURCED_OPENING = [
  'Starting a dumpster rental business takes a truck, a set of containers, somewhere to park them, and enough working capital to survive the first slow month.',
  'A lean start on a used truck or a heavy-duty trailer runs about $60,000 to $150,000. A commercial setup with a newer truck and a full set of cans runs about $141,500 to $234,500.',
  'Whether you need a CDL depends on your Gross Combination Weight Rating, not on the kind of work you do.',
  'The figures above come from this site’s own startup guide and margin benchmarks, not from any forum.',
];

/** Each needs a thread link in seo/reddit-notes.md before it can be written. */
const PENDING_SECTIONS = [
  'What people say startup costs actually came to',
  'Buying the first containers, and how many',
  'What they charge, and what they got wrong at first',
  'When a spreadsheet stopped being enough',
];

export default function Page() {
  return (
    <main className="marketing">
      <MarketingNav currentPath="/blog" />

      <div className="max-w-3xl mx-auto px-6 py-12">
        <SemanticBreadcrumb
          items={[
            { name: 'Home', item: '/' },
            { name: 'Blog', item: '/blog' },
            { name: 'Starting a Dumpster Rental Business', item: `/blog/${SLUG}` },
          ]}
        />

        {DRAFT && (
          <div className="mb-8 p-5 rounded-xl bg-[#fff7ed] border-2 border-[#fdba74]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#9a3412] mb-2">
              <AlertTriangle size={18} />
              <span>Draft. Not for publication.</span>
            </div>
            <p className="text-sm text-[#7c2d12] leading-relaxed">
              This page is set to noindex and is deliberately absent from the sitemap. The sections
              below need real threads recorded in{' '}
              <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#fdba74]">
                seo/reddit-notes.md
              </code>{' '}
              before anything can be attributed to Reddit.
            </p>
          </div>
        )}

        <div className="pb-7">
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#20302a] tracking-tight leading-tight">
            {TITLE}
          </h1>
        </div>

        <div className="max-w-2xl">
          {SOURCED_OPENING.map((para, idx) => (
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

        {DRAFT && (
          <div className="mt-6 p-5 rounded-xl bg-[#f8faf6] border border-[#dde4d4]">
            <div className="text-xs font-bold text-[#577242] uppercase tracking-wider mb-3">
              Sections awaiting thread notes
            </div>
            <ul className="space-y-2">
              {PENDING_SECTIONS.map((h) => (
                <li key={h} className="text-sm text-[#556658]">
                  <span className="font-mono text-xs text-[#94a3b8] mr-2">H2</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-[#dde4d4]">
          <p className="text-sm text-[#556658]">
            <span className="font-bold text-[#1f2d26]">See also:</span>{' '}
            <Link
              href="/blog/how-to-start-a-dumpster-rental-business"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              how to start a dumpster rental business
            </Link>
            {' · '}
            <Link
              href="/faq/is-dumpster-rental-profitable"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              is dumpster rental profitable
            </Link>
            {' · '}
            <Link
              href="/pricing"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              RollOS pricing
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
