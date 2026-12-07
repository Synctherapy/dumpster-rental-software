import React from 'react';
import Link from 'next/link';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';
import { ClickableImage } from '@/components/ui/clickable-image';
import { splitIntoParagraphs } from '@/lib/prose';

const QUESTION = 'What Is the Best Dumpster Rental Software?';
const SLUG = 'what-is-the-best-dumpster-rental-software';

export const metadata = {
  title: 'What Is the Best Dumpster Rental Software?',
  description:
    'Wondering what is the best dumpster rental software? Compare RollOS, iCANS, Docket and ServiceCore on online booking, SMS dispatch, and tonnage billing.',
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/faq/${SLUG}`,
  },
};

const BODY =
  'If you are asking what is the best dumpster rental software for a 1 to 25+ truck hauler, pick a system that takes bookings and payments 24/7, tracks every container on a dispatch board, texts drivers their jobs without an app install, and bills overage tonnage from landfill scale tickets. RollOS includes all four workflows on every plan, including a $0 Free plan where the customer pays a $12 reservation fee per online booking. Homeowners finish an online booking in about 60 seconds, drivers open a one-tap SMS job link, and office staff turn scale ticket weights into overage invoices. Whatever tool small hauling crews evaluate, test it on live deliveries and pickups before signing a contract.';

export default function Page() {
  return (
    <main className="marketing">
      <MarketingNav currentPath="/faq" />

      <div className="max-w-3xl mx-auto px-6 py-12">
        <SemanticBreadcrumb
          items={[
            { name: 'Home', item: '/' },
            { name: 'FAQ', item: '/faq' },
            { name: QUESTION, item: `/faq/${SLUG}` },
          ]}
        />

        <div className="pb-5">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#20302a] tracking-tight leading-tight">
            What Is the Best Dumpster Rental Software?
            <span className="block text-xl md:text-2xl font-bold text-[#374a3e] mt-2">
              Roll-Off Dispatch &amp; Rental Software Guide
            </span>
          </h1>
        </div>

        <div className="max-w-2xl">
          {splitIntoParagraphs(BODY).map((para, idx) => (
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

        <section className="mt-6 max-w-2xl">
          <div className="pb-3">
            <h2 className="text-xl md:text-2xl font-bold text-[#20302a] tracking-tight">
              Top Features Every Roll-Off Waste Management Platform Needs
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-base text-[#374a3e] leading-relaxed">
            <li>
              <strong className="text-[#1f2d26]">Self-serve website booking:</strong> let customers
              and contractors check dumpster availability, pick 10 to 40 yard container sizes,
              choose delivery dates, and pay upfront with credit cards and receipts.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Visual scheduling calendar:</strong> replace
              spreadsheets and whiteboards by managing dumpster dispatching and yard inventory
              management across booked, delivered, and pickup stages.
            </li>
            <li>
              <strong className="text-[#1f2d26]">SMS driver alerts:</strong> send turn-by-turn
              navigation, drop-off placement notes, and photo capture in any mobile browser with
              zero app install.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Scale ticket invoicing:</strong> enter weight
              against the tonnage allowance and calculate extra rental days and dumpster overages
              from rates locked at booking.
            </li>
          </ul>

          <div className="mt-6 bg-white p-3 rounded-2xl border border-[#dde4d4] shadow-sm">
            <div className="rounded-xl overflow-hidden border border-[#e5ebd9]">
              <ClickableImage
                src="/images/screenshots/roll-off-dumpster-dispatch-board-software.png"
                alt="What is the best dumpster rental software: RollOS live dispatch board showing roll-off containers and driver jobs"
                width={1440}
                height={900}
                className="w-full h-auto object-cover"
                badge="Live Board"
                caption="RollOS live board showing active dumpster units, scheduled drops, and driver jobs."
              />
            </div>
          </div>
        </section>

        <section className="mt-8 max-w-2xl">
          <div className="pb-3">
            <h2 className="text-xl md:text-2xl font-bold text-[#20302a] tracking-tight">
              How Software for Dumpster Rental Companies Compares
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-base text-[#374a3e] leading-relaxed">
            <li>
              <strong className="text-[#1f2d26]">RollOS:</strong> transparent pricing at $0 Free,
              $29 Starter, or $99 Growth monthly for 1 to 25+ trucks, with a 3-minute setup, $12
              customer fee on online orders, a 14-day free trial on Starter, and $10/mo Winter Yard
              Hold.
            </li>
            <li>
              <strong className="text-[#1f2d26]">iCANS:</strong> $99 to $159 a month pricing,
              pairing scheduling tools with a separate mobile app for drivers.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Docket and ServiceCore:</strong> quote-only,
              per-truck solutions with custom quotes; Docket and ServiceCore add multi-stop route
              planning for larger fleets.
            </li>
          </ul>

          <div className="mt-6">
            <Link href="/signup" className="btn btn-orange">
              Start Free in 3 Min
            </Link>
          </div>
        </section>

        <div className="mt-8 pt-6 border-t border-[#dde4d4]">
          <p className="text-sm text-[#556658]">
            <span className="font-bold text-[#1f2d26]">See also:</span>{' '}
            <Link
              href="/vs"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              compare dumpster rental software
            </Link>
            {' · '}
            <Link
              href="/pricing"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              RollOS pricing
            </Link>
            {' · '}
            <Link
              href="/features"
              className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
            >
              what RollOS does
            </Link>
          </p>
        </div>

        <div className="mt-8">
          <p className="text-sm">
            <Link href="/faq" className="font-semibold text-[#ea580c] hover:underline">
              Back to all FAQ answers
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
