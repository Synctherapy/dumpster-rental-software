import Link from 'next/link';
import { ArrowRight, Check, X, DollarSign, Smartphone } from 'lucide-react';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { SavingsCalculator } from '@/components/savings-calculator';
import { VsVisualComparison } from '@/components/vs-visual-comparison';
import { ClickableImage } from '@/components/ui/clickable-image';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Docket Software Alternatives — RollOS vs Docket Compared (2026)',
  description:
    'Docket software alternatives compared: RollOS vs Docket on pricing ($0/mo Free vs quote-only), driver SMS links vs App Store apps, and online booking.',
  alternates: {
    canonical: 'https://rolloffdumpstersoftware.com/vs/docket',
  },
};

export default function DocketComparisonPage() {
  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Docket Software Alternatives — RollOS vs Docket Compared',
    description:
      'Operational and financial comparison of Docket software alternatives for roll-off dumpster rental haulers, RollOS vs Docket.',
    url: 'https://rolloffdumpstersoftware.com/vs/docket',
  };

  return (
    <main className="marketing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />

      <MarketingNav currentPath="/vs" />

      <div className="max-w-5xl mx-auto px-6 py-12">
        <SemanticBreadcrumb
          items={[
            { name: 'Home', item: '/' },
            { name: 'Comparisons', item: '/vs' },
            { name: 'RollOS vs Docket', item: '/vs/docket' },
          ]}
        />

        <div className="eyebrow" style={{ color: '#82956d', marginBottom: 12 }}>
          IN-DEPTH SOFTWARE REVIEW & COMPARISON · 2026 EDITION
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#20302a] leading-tight mb-6">
          Docket software alternatives: RollOS vs Docket for roll-off haulers.
        </h1>

        <p className="text-lg text-[#556658] leading-relaxed mb-8 max-w-3xl">
          Haulers evaluating Docket software alternatives usually land on the same two finalists: Docket itself, and RollOS. Choosing between <strong>RollOS</strong> and <strong>Docket</strong> comes down to operational velocity and cost.
          If you are shopping for modern{' '}
          <Link
            href="/"
            className="text-[#1f2d26] font-semibold underline decoration-[#ea580c] underline-offset-2 hover:text-[#ea580c]"
          >
            dumpster rental software
          </Link>
          , Docket and RollOS take two fundamentally different approaches. Docket is a full-featured waste management platform (acquired by ServiceCore in May 2023) that serves haulers with quote-only pricing per truck under annual contracts, requiring sales demos and having drivers download mobile apps from the App Store.
          RollOS is a booking-first tool where setup takes 3 minutes, drivers use SMS links, and you keep 100% of your rental money.
        </p>

        {/* Executive Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 bg-white border-2 border-[#ea580c] rounded-2xl shadow-sm relative">
            <div className="inline-block px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] text-xs font-bold mb-3">
              MODERN HAULER STACK
            </div>
            <h3 className="text-xl font-bold text-[#1f2d26] mb-2">RollOS</h3>
            <p className="text-sm text-[#556658] mb-4 leading-relaxed">
              Built specifically for small and mid-size roll-off haulers (1–25+ trucks). Start free at $0/month, Starter at $29/month, or Growth at $99/month. Includes our 24/7{' '}
              <Link href="/features/online-booking" className="text-[#ea580c] font-semibold hover:underline">
                dumpster rental online booking system
              </Link>{' '}
              and SMS driver links (customer pays a $12 reservation fee at checkout). You keep 100% of your rental revenue.
            </p>
            <ul className="space-y-2.5 text-sm text-[#334155]">
              <li className="flex items-center gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0" /> Free Plan ($0/mo) · Starter ($29/mo)
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0" /> You keep 100% of dumpster rental fees
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0" /> Driver SMS magic links (zero app store install)
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0" /> 3-minute self-serve onboarding, zero sales calls
              </li>
            </ul>
          </div>

          <div className="p-6 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
            <div className="inline-block px-3 py-1 rounded-full bg-[#f1f5f9] text-[#475569] text-xs font-bold mb-3">
              LEGACY ENTERPRISE
            </div>
            <h3 className="text-xl font-bold text-[#1f2d26] mb-2">Docket</h3>
            <p className="text-sm text-[#556658] mb-4 leading-relaxed">
              An established waste management platform (acquired by ServiceCore in May 2023) serving haulers of all sizes. Does not publish public pricing, requiring mandatory sales demos, quote-only per-truck pricing under annual contracts, and App Store driver downloads.
            </p>
            <ul className="space-y-2.5 text-sm text-[#64748b]">
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> Quote-only pricing per truck with annual contracts
              </li>
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> Hauler absorbs 100% of platform overhead
              </li>
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> Mandatory App Store / Play Store driver downloads
              </li>
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> Card processing: 2.8%–3.0% + 30¢ (Pro plan is 2.8%)
              </li>
            </ul>
          </div>
        </div>

        {/* Visual Interface & Workflow Comparison */}
        <VsVisualComparison
          competitorName="Docket"
          competitorTagline="Docket (acquired by ServiceCore in May 2023) serves haulers with quote-only pricing per truck under annual contracts, mandatory sales demos, setup fees, and App Store driver downloads."
          competitorScreenshot="/images/competitors/docket-preview.png"
          competitorScreenshotAlt="Docket dumpster rental software website homepage and dispatch software preview"
          competitorBulletPoints={[
            "Quote-only pricing per truck with annual contracts",
            "Hauler absorbs 100% of platform overhead with no free tier",
            "Mandatory App Store & Google Play driver app downloads",
            "Card processing: 2.8%–3.0% + 30¢ depending on plan (Pro is 2.8%)",
          ]}
          rollosTagline="Built specifically for 1 to 25+ truck roll-off haulers. $0/month Free Plan ($12 checkout fee paid by customer), 1-tap SMS driver links, direct Stripe card rates, and automated landfill scale ticket billing."
          rollosScreenshot="/images/screenshots/dumpster-rental-tonnage-invoice-scale-ticket.png"
          rollosScreenshotAlt="RollOS dumpster rental invoice and automated landfill scale ticket tonnage overage billing system"
          rollosBulletPoints={[
            "Permanent $0/mo Free Plan ($12 checkout fee paid by customer, 0% commission)",
            "Instant 1-tap SMS driver magic links — zero App Store downloads",
            "Direct Stripe Connect rates (2.9% + 30¢) with Apple Pay and Instant Payouts",
            "Automated landfill scale ticket overage billing",
          ]}
          infographicSrc="/images/infographics/rollos-vs-docket-scale-ticket-tonnage-billing.jpg"
          infographicAlt="Automated landfill scale ticket and tonnage billing workflow: manual paperwork vs RollOS automated billing"
          infographicBadge="TONNAGE BILLING & DISPATCH WORKFLOW BREAKDOWN"
          infographicTitle="Automated Landfill Scale Ticket & Tonnage Billing Engine"
          infographicDescription="Stop chasing lost tonnage fees and late checks. Drivers capture scale tickets in seconds, and RollOS calculates the overage and bills the customer's card on file with zero manual invoicing."
          infographicCaption="Figure 1: Landfill scale ticket reconciliation workflows. Manual invoicing and expensive legacy subscriptions cause missed charges and delayed payments, while RollOS provides scale ticket photo capture, automatic overage calculation, and direct customer billing."
          infographicCtaHeadline="Ready to stop leaking money on landfill overweight fees?"
        />

        {/* Interactive Savings Calculator Embedded */}
        <div className="my-12">
          <SavingsCalculator showTitle={true} />
        </div>

        {/* Comprehensive Head-to-Head Feature Matrix */}
        <div className="my-12">
          <h2 className="text-2xl font-bold text-[#1f2d26] mb-4">
            Feature & Pricing Breakdown: RollOS vs. Docket
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[#dde4d4]">
            <table className="compare-table">
              <thead>
                <tr>
                  <th style={{ width: '35%' }}>Feature / Capability</th>
                  <th className="highlight-col text-[#1d2527]" style={{ width: '35%' }}>
                    RollOS
                  </th>
                  <th style={{ width: '30%' }}>Docket Software</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Monthly Software Cost</td>
                  <td className="highlight-col text-[#2e7d32] font-bold">
                    $0 (Free) · $29 (Starter) · $99 (Growth)
                  </td>
                  <td className="text-[#b54848] font-semibold">Quote-only (Priced per truck, annual contract)</td>
                </tr>
                <tr>
                  <td className="font-semibold">Setup & Onboarding Fees</td>
                  <td className="highlight-col text-[#2e7d32] font-bold">$0 (Self-serve)</td>
                  <td className="text-[#b54848]">Quote-based implementation fee</td>
                </tr>
                <tr>
                  <td className="font-semibold">Hauler Rental Commission</td>
                  <td className="highlight-col text-[#2e7d32] font-bold">
                    0% (Keep 100% of rental price)
                  </td>
                  <td>0% (Fixed subscription)</td>
                </tr>
                <tr>
                  <td className="font-semibold">Customer Online Booking Engine</td>
                  <td className="highlight-col font-semibold">
                    Included (60s embeddable widget)
                  </td>
                  <td>Included in entry plan (DocketShop cart)</td>
                </tr>
                <tr>
                  <td className="font-semibold">Driver Mobile Access</td>
                  <td className="highlight-col font-semibold">
                    SMS magic link (0 app install required)
                  </td>
                  <td>Mandatory native mobile app download</td>
                </tr>
                <tr>
                  <td className="font-semibold">Driveway Photo Proof</td>
                  <td className="highlight-col font-semibold">
                    Photo capture attached to job
                  </td>
                  <td>Available inside mobile app</td>
                </tr>
                <tr>
                  <td className="font-semibold">Scale Landfill Ticket Support</td>
                  <td className="highlight-col font-semibold">
                    1-click photo upload & overage invoice
                  </td>
                  <td>Disposal module (calculates overage automatically)</td>
                </tr>
                <tr>
                  <td className="font-semibold">Setup Time</td>
                  <td className="highlight-col text-[#2e7d32] font-bold">
                    Under 3 minutes self-serve
                  </td>
                  <td>2–3 weeks with sales demo</td>
                </tr>
                <tr>
                  <td className="font-semibold">Contract Lock-In / Commitment</td>
                  <td className="highlight-col text-[#2e7d32] font-bold">
                    Zero lock-in. Cancel anytime.
                  </td>
                  <td>Annual commitments typical</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Deep Dive 1: Cost Math Comparison */}
        <div className="p-8 bg-white border border-[#dde4d4] rounded-2xl shadow-sm mb-10">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="text-[#ea580c]" size={24} />
            <h3 className="text-xl font-bold text-[#1f2d26]">
              Cost Breakdown: Transparent Self-Serve vs. Quote-Only Per-Truck Contracts
            </h3>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed mb-4">
            Consider an independent hauler running 2 roll-off trucks renting 30 dumpsters per month at an average rate of $450 per rental:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#f8faf6] rounded-xl text-xs mb-4">
            <div className="p-4 bg-white border border-[#e2ebd8] rounded-lg">
              <strong className="text-[#b54848] text-sm block mb-1">With Docket:</strong>
              <p className="text-[#64748b] leading-relaxed">
                Monthly subscription: Quote-only (billed per truck)<br />
                Setup fee: Implementation quote<br />
                Contract commitment: 1-year agreement typical<br />
                Card processing: 2.8%–3.0% + 30¢ depending on plan<br />
                Total platform overhead varies by quote and fleet size.
              </p>
            </div>
            <div className="p-4 bg-white border border-[#cbe1b8] rounded-lg">
              <strong className="text-[#2e7d32] text-sm block mb-1">With RollOS Free / Starter:</strong>
              <p className="text-[#47603c] leading-relaxed">
                Monthly subscription: $0/mo (Free) or $29/mo (Starter)<br />
                Homeowner pays: $12 reservation fee at checkout<br />
                Hauler keeps: <strong>100% of the $450 rental ($13,500/mo)</strong><br />
                Card processing: Direct Stripe Connect (2.9% + 30¢)<br />
                Zero setup fees, no per-truck scaling fees, no annual lock-in.
              </p>
            </div>
          </div>
          <p className="text-xs text-[#556658] leading-relaxed">
            Want to see how much your specific fleet can recover? Run your numbers in our interactive{' '}
            <Link href="/tools/savings-calculator" className="text-[#ea580c] font-bold hover:underline">
              dumpster rental software savings calculator
            </Link>.
          </p>
        </div>

        {/* Deep Dive 2: Driver App Friction */}
        <div className="p-8 bg-white border border-[#dde4d4] rounded-2xl shadow-sm mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Smartphone className="text-[#ea580c]" size={24} />
            <h3 className="text-xl font-bold text-[#1f2d26]">
              Driver Experience: Why SMS Magic Links Beat Native App Installs
            </h3>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed mb-4">
            When choosing{' '}
            <Link href="/features/driver-routes" className="text-[#ea580c] font-semibold hover:underline">
              dumpster driver routing software
            </Link>
            , every roll-off business owner knows the friction of getting drivers to install and use phone apps:
          </p>
          <ul className="space-y-3 text-sm text-[#475569] mb-4">
            <li className="flex items-start gap-2">
              <X size={18} className="text-[#dc2626] flex-shrink-0 mt-0.5" />
              <span><strong>App Store Friction:</strong> Drivers have personal phones with forgotten Apple/Google passwords, full storage, or outdated operating systems that crash native apps.</span>
            </li>
            <li className="flex items-start gap-2">
              <X size={18} className="text-[#dc2626] flex-shrink-0 mt-0.5" />
              <span><strong>Relief Driver Headaches:</strong> When you hire a weekend relief driver or subcontractor, onboarding them to Docket requires app downloads, account creation, and passwords.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check size={18} className="text-[#ea580c] flex-shrink-0 mt-0.5" />
              <span><strong>The RollOS Advantage:</strong> RollOS sends a simple encrypted SMS web link. Drivers tap the text message and it opens in Safari or Chrome. One tap launches GPS directions, snaps delivery photos, and records scale weights. Zero installation, zero logins, zero excuses.</span>
            </li>
          </ul>
        </div>

        {/* When to Choose Docket vs RollOS */}
        <div className="p-8 bg-[#1f2621] text-white rounded-2xl mb-12">
          {/* How to evaluate alternatives */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-[#1f2d26] mb-4">How to evaluate Docket software alternatives</h2>
          <p className="text-sm text-[#556658] leading-relaxed mb-4">
            Whichever Docket alternative you shortlist, run the same five checks. Published pricing versus quote-only: can you see the monthly cost before a sales call? Driver workflow: do drivers install an app, or open an SMS link? Tonnage evidence: does billing attach the scale ticket, or rely on manual entry? Contract terms: annual lock-in, or month-to-month? Data exit: can you export customers and job history if you leave?
          </p>
          <p className="text-sm text-[#556658] leading-relaxed mb-6">
            RollOS answers those checks with published plans on the{' '}
            <Link href="/pricing" className="text-[#ea580c] font-semibold hover:underline">
              pricing page
            </Link>
            , SMS driver links, scale-ticket billing, no annual contract, and full CSV export. Docket answers with a broader enterprise platform, quote-based pricing per truck, and native driver apps. The right pick depends on fleet size and how much front-office automation you need — the{' '}
            <Link href="/features/dispatch-board" className="text-[#ea580c] font-semibold hover:underline">
              dispatch board
            </Link>{' '}
            below shows the RollOS side of that trade.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="rounded-2xl overflow-hidden border border-[#d8e2cf] shadow-sm">
              <ClickableImage
                src="/images/screenshots/dumpster-rental-invoicing-bookings.png"
                alt="Docket software alternatives dispatch board showing jobs, drivers and statuses"
                width={1280}
                height={800}
                badge="Dispatch"
                caption="Demo bookings board: jobs and statuses without an app install."
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#d8e2cf] shadow-sm">
              <ClickableImage
                src="/images/screenshots/dumpster-rental-invoicing-payments.png"
                alt="Payments ledger showing deposits, balances and booking fees by job"
                width={1280}
                height={800}
                badge="Payments"
                caption="Demo payments ledger: the billing side of the comparison."
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          <div className="text-center">
            <Link href="/signup" className="btn btn-orange">
              Start Free on RollOS <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">The Verdict: When to Choose RollOS vs Docket</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#cbd5cc] leading-relaxed">
            <div>
              <strong className="text-white text-base block mb-2">Choose Docket if:</strong>
              <ul className="space-y-2 list-disc pl-4">
                <li>You manage large municipal commercial trash contracts alongside roll-off cans.</li>
                <li>You need AI route optimization (IronRouteAI) across 20+ collection trucks.</li>
                <li>You prefer quote-only annual contracts priced per truck with guided onboarding.</li>
              </ul>
            </div>
            <div>
              <strong className="text-[#ea580c] text-base block mb-2">Choose RollOS if:</strong>
              <ul className="space-y-2 list-disc pl-4 text-white">
                <li>You are a small or mid-size roll-off hauler running 1–25+ trucks.</li>
                <li>You want to get dumpster bookings and revenue while you sleep with a 24/7 website widget.</li>
                <li>You want to keep 100% of your rental money and stop paying bloated subscription bills.</li>
                <li>You want drivers to use fast SMS links with zero app downloads or login headaches.</li>
                <li>You want to be up and running today in 3 minutes without a sales demo.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Kyle Roof Spoke-to-Spoke Comparison Silo */}
        <div className="p-6 bg-white border border-[#dde4d4] rounded-2xl mb-8 shadow-sm">
          <h3 className="text-base font-bold text-[#1f2d26] mb-3">
            Compare Other Roll-Off Dumpster Rental Software Alternatives
          </h3>
          <p className="text-xs text-[#556658] mb-4 leading-relaxed">
            Evaluating multiple platforms? Explore our side-by-side operational reviews against other major waste and dumpster platforms:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <Link
              href="/vs/dumpster-rental-systems"
              className="p-3 rounded-xl border border-[#dde4d4] hover:border-[#ea580c] hover:bg-[#fff7ed] transition-all font-semibold text-[#1f2d26] flex items-center justify-between"
            >
              <span>RollOS vs. DRS</span>
              <ArrowRight size={13} className="text-[#ea580c] shrink-0" />
            </Link>
            <Link
              href="/vs/servicecore"
              className="p-3 rounded-xl border border-[#dde4d4] hover:border-[#ea580c] hover:bg-[#fff7ed] transition-all font-semibold text-[#1f2d26] flex items-center justify-between"
            >
              <span>RollOS vs. ServiceCore</span>
              <ArrowRight size={13} className="text-[#ea580c] shrink-0" />
            </Link>
            <Link
              href="/vs"
              className="p-3 rounded-xl border border-[#dde4d4] hover:border-[#ea580c] hover:bg-[#fff7ed] transition-all font-semibold text-[#1f2d26] flex items-center justify-between"
            >
              <span>All Comparisons Hub</span>
              <ArrowRight size={13} className="text-[#ea580c] shrink-0" />
            </Link>
          </div>
        </div>

        {/* Reverse Silo Link to Home */}
        <div className="p-8 bg-[#eef3e6] border border-[#d2dec3] rounded-2xl text-center my-8">
          <div className="eyebrow text-xs font-bold text-[#577242] uppercase tracking-wider mb-2">
            EXPERIENCE THE ROLLOS DIFFERENCE
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-[#1f2d26] mb-3">
            Ready to test RollOS alongside your current dispatch system?
          </h3>
          <p className="text-sm text-[#556658] max-w-xl mx-auto mb-6 leading-relaxed">
            Test the live dispatch board, driver SMS links, and 24/7 online booking engine today. No credit card required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/" className="btn btn-orange">
              Explore Roll Off Dumpster Software <ArrowRight size={14} />
            </Link>
            <Link href="/signup" className="btn btn-secondary">
              Start Free Demo
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
