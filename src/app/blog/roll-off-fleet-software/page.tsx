import Link from 'next/link';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';
import { splitIntoParagraphs } from '@/lib/prose';

export const metadata = {
  title: 'Roll-Off Fleet Software: What Small Haulers Actually Need',
  description:
    'Roll-off fleet software for 1 to 5 truck haulers: booking, dispatch, drivers and scale-ticket billing in one place. RollOS, iCANS and Docket compared.',
  alternates: {
    canonical: 'https://rolloffdumpstersoftware.com/blog/roll-off-fleet-software',
  },
};

const PARAGRAPHS = [
  'Roll-off fleet software is the system that runs a roll-off operation: containers, dispatch, drivers and billing in one place. A one-truck hauler and a twenty-truck fleet both need the same four jobs done, but they should not buy the same tool.',
  'The four jobs are booking, dispatch, drivers and billing. Booking means a customer can reserve a container online, pick a size and a date, and pay upfront, including at 2 a.m. when no one answers the phone. Dispatch means a board that shows every container, in the yard, on a driveway or in the shop, and every job moving from booked to delivered to picked up. Drivers means a workflow that needs no app download: a text link with navigation, delivery photo proof and the scale ticket. Billing means the scale ticket photo turns into an overage charge against the card on file, instead of a phone call about tonnage a week later.',
  'The market has split in two. Flat-price tools run $0 to $159 a month and are built for owner-operators. RollOS starts at $0 a month with the customer paying a $12 reservation fee per online booking, iCANS is $99 to $159 a month, and Bin Boss is $99 a month flat. Per-truck platforms are quote-only, run around $300 to $350 a month per truck plus setup, and come with annual contracts: Docket and ServiceCore, which bought Docket in 2023. The split is the decision. If you run 1 to 5 trucks and take card payments, a flat-price tool wins on cost and speed. If you run 20 or more trucks with transfer stations and route optimization, a per-truck platform is built for you.',
  "What to check before you buy: does the customer book and pay without calling you; does the dispatch board show containers, not just jobs; do drivers work from a text link instead of an app they will not install; does the scale ticket photo calculate the overage; and is there a contract or a setup fee. The wrong choice for a small hauler is an enterprise system bought for a five-truck operation, or a generic CRM that treats a 20-yard container like a plumber's appointment. RollOS is built for the 1 to 5 truck hauler, with 24/7 online booking, a visual dispatch board, driver SMS links with delivery photo proof and scale-ticket overage billing on every plan, starting at $0 a month.",
];

const TABLE_ROWS: {
  software: string;
  href: string | null;
  price: string;
  pricedBy: string;
  bestFor: string;
  highlight?: boolean;
}[] = [
  {
    software: 'RollOS',
    href: null,
    price: '$0, $29 or $99 a month; customer pays $12 per online booking',
    pricedBy: 'Plan, no contract',
    bestFor: '1 to 5 truck haulers who want online booking',
    highlight: true,
  },
  {
    software: 'iCANS',
    href: '/vs/icans',
    price: '$99 Base (email notifications) or $159 Plus (customer SMS up to 1,000 a month)',
    pricedBy: 'Flat',
    bestFor: 'Small haulers who want an established all-in-one',
  },
  {
    software: 'Bin Boss',
    href: null,
    price: '$99 a month flat, optional $40 website add-on',
    pricedBy: 'Flat',
    bestFor: 'Startups and small operators',
  },
  {
    software: 'Docket',
    href: '/vs/docket',
    price: 'Quote-only, about $300 a month plus setup, annual contract',
    pricedBy: 'Per truck',
    bestFor: 'Mid-size and larger fleets',
  },
  {
    software: 'ServiceCore',
    href: '/vs/servicecore',
    price: 'Quote-only, about $350 per truck plus setup',
    pricedBy: 'Per truck',
    bestFor: 'Larger fleets and mixed operations',
  },
];

export default function RollOffFleetSoftwarePage() {
  return (
    <main className="marketing">
      <MarketingNav currentPath="/blog" />

      <div className="max-w-5xl mx-auto px-6 py-12">
        <SemanticBreadcrumb
          items={[
            { name: 'Home', item: '/' },
            { name: 'Blog', item: '/blog' },
            { name: 'Roll-Off Fleet Software', item: '/blog/roll-off-fleet-software' },
          ]}
        />

        {/* Global CSS zeroes margins on h1-h4 and p, so spacing lives on wrappers. */}
        <div className="pb-7">
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#20302a] tracking-tight leading-tight">
            Roll-Off Fleet Software: What Small Haulers Actually Need
          </h1>
        </div>

        <div className="max-w-3xl">
          {/*
            Spec paragraphs are kept as the approved strings and split into
            short, scannable blocks for display only; the words are unchanged.
          */}
          {PARAGRAPHS.flatMap((section) =>
            splitIntoParagraphs(section).map((para) => (
              <div key={para.slice(0, 48)} className="pb-5">
                <p className="text-base md:text-lg text-[#374a3e] leading-relaxed">{para}</p>
              </div>
            )),
          )}
        </div>

        {/* Flat-price vs per-truck comparison */}
        <div className="mt-10 overflow-x-auto border border-[#dde4d4] rounded-2xl bg-white shadow-sm">
          <table
            className="w-full min-w-[620px] text-left border-collapse table-auto md:table-fixed text-xs md:text-sm"
            style={{ whiteSpace: 'normal' }}
          >
            <colgroup>
              <col style={{ width: '14%' }} />
              <col style={{ width: '38%' }} />
              <col style={{ width: '16%' }} />
              <col style={{ width: '32%' }} />
            </colgroup>
            <thead>
              <tr className="bg-[#f7f9f4] border-b border-[#dde4d4]">
                <th className="p-3 md:p-4 font-bold text-[#1f2d26]">Software</th>
                <th className="p-3 md:p-4 font-bold text-[#1f2d26]">Price</th>
                <th className="p-3 md:p-4 font-bold text-[#1f2d26]">Priced by</th>
                <th className="p-3 md:p-4 font-bold text-[#1f2d26]">Best for</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_ROWS.map((row, idx) => (
                <tr
                  key={row.software}
                  className={`border-b border-[#edf1e8] ${
                    row.highlight ? 'bg-[#f0fdf4]' : idx % 2 === 1 ? 'bg-[#fafbfa]' : 'bg-white'
                  }`}
                >
                  <td className="p-3 md:p-4 font-bold text-[#1f2d26]">
                    {row.href ? (
                      <Link href={row.href} className="underline hover:text-[#ea580c]">
                        {row.software}
                      </Link>
                    ) : (
                      row.software
                    )}
                  </td>
                  <td className="p-3 md:p-4 text-[#374a3e] align-top">{row.price}</td>
                  <td className="p-3 md:p-4 text-[#374a3e] align-top">{row.pricedBy}</td>
                  <td className="p-3 md:p-4 text-[#374a3e] align-top">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 pt-6 border-t border-[#dde4d4]">
          <p className="text-sm text-[#556658]">
            <span className="font-bold text-[#1f2d26]">See also:</span>{' '}
            <Link
              href="/features"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              features
            </Link>
            {' · '}
            <Link
              href="/features/dispatch-board"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              dispatch board
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
