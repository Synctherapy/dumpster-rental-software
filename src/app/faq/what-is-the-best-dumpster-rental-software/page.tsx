import React from 'react';
import Link from 'next/link';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';
import { ClickableImage } from '@/components/ui/clickable-image';
import { splitIntoParagraphs } from '@/lib/prose';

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
  'If you are asking what is the best dumpster rental software for a 1 to 25+ truck hauler, pick a platform that takes online bookings and payments 24/7, tracks every container on a dispatch board, texts your driver each job without an app install, and handles scale ticket invoicing. RollOS includes all four workflows on every plan, including a $0 Free tier where the customer pays a $12 reservation fee per online order. Homeowners complete online booking in about 60 seconds, field crews open a one-tap SMS link, and office staff streamline overage billing from landfill scale tickets. iCANS runs $99 to $159 a month with a mobile app, while Docket and ServiceCore offer quote-only per-truck solutions. Whatever management software your business evaluates for fleet operations, test the tools on live deliveries and pickups before signing a contract.';

export default function Page() {
  return (
    <main className="marketing">
      <MarketingNav currentPath="/faq" />

      <div className="max-w-3xl mx-auto px-6 py-12">
        <SemanticBreadcrumb
          items={[
            { name: 'Home', item: '/' },
            { name: 'FAQ', item: '/faq' },
            { name: 'Best Software Guide', item: `/faq/${SLUG}` },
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
              Core Features of Roll Off Dumpster Management Software
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-base text-[#374a3e] leading-relaxed">
            <li>
              <strong className="text-[#1f2d26]">Self-serve booking software and payments:</strong>{' '}
              let contractors and homeowners check live availability, choose 10 to 40 yard roll-off
              bin sizes, lock delivery scheduling, and complete card payments with order management
              and instant receipts.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Visual scheduling and inventory tracking:</strong>{' '}
              replace spreadsheets and whiteboards with a single container tracking and yard
              management system on one cloud platform covering booked, delivered, and pickup jobs.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Browser-based SMS software tools for drivers:</strong>{' '}
              send turn-by-turn routes, drop-off placement notes, and photo capture with zero app
              install, giving your hauling business higher fleet management efficiency, smoother
              daily operations, and live support.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Scale ticket invoicing and overages:</strong> enter
              landfill weights against each allowance to streamline tonnage fees and extra day
              charges for fleet accounts from rates locked at checkout.
            </li>
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-white p-3 rounded-2xl border border-[#dde4d4] shadow-sm">
              <div className="rounded-xl overflow-hidden border border-[#e5ebd9]">
                <ClickableImage
                  src="/images/screenshots/roll-off-dumpster-dispatch-board-software.png"
                  alt="What is the best dumpster rental software: RollOS live dispatch board showing roll-off containers and scheduled drops"
                  width={1440}
                  height={900}
                  className="w-full h-auto object-cover"
                  badge="Live Board"
                  caption="RollOS live board showing active containers, scheduled drops, and driver routes."
                />
              </div>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-[#dde4d4] shadow-sm">
              <div className="rounded-xl overflow-hidden border border-[#e5ebd9]">
                <ClickableImage
                  src="/images/screenshots/dumpster-rental-online-booking-system.png"
                  alt="RollOS 24/7 self-serve container booking portal and upfront card payment checkout"
                  width={1440}
                  height={900}
                  className="w-full h-auto object-cover"
                  badge="Online Booking"
                  caption="24/7 self-serve booking portal with upfront card payments and receipts."
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 max-w-2xl">
          <div className="pb-3">
            <h2 className="text-xl md:text-2xl font-bold text-[#20302a] tracking-tight">
              Comparing Fleet Management and Service Platforms
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-base text-[#374a3e] leading-relaxed">
            <li>
              <strong className="text-[#1f2d26]">RollOS:</strong> transparent pricing at $0 Free,
              $29 Starter, or $99 Growth per month for 1 to 25+ trucks, with a 3-minute setup, $12
              customer fee on web orders, phone support, a 14-day free trial on Starter, and $10/mo
              Winter Yard Hold for seasonal trucking companies.
            </li>
            <li>
              <strong className="text-[#1f2d26]">iCANS:</strong> $99 to $159 a month platform pairing
              scheduling features and dispatch tools with field solutions and a separate mobile app
              for fleet support.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Docket and ServiceCore:</strong> quote-only,
              per-truck business solutions offering route optimization and back-office service
              features for larger haulers.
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
