import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { SavingsCalculator } from '@/components/savings-calculator';
import { Footer } from '@/components/footer';
import { ClickableImage } from '@/components/ui/clickable-image';

export const metadata = {
  title: 'ServiceCore Alternative: Dedicated Roll-Off Tools',
  description:
    'Looking for a ServiceCore alternative built only for roll-off haulers? Skip per-truck contracts and 12-week setups. Try our platform free at $0/month.',
  alternates: {
    canonical: 'https://rolloffdumpstersoftware.com/vs/servicecore',
  },
};

export default function ServiceCoreComparisonPage() {
  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'ServiceCore Alternative: RollOS vs ServiceCore Comparison',
    description:
      'In-depth comparison between RollOS and ServiceCore for roll off dumpster rental businesses.',
    url: 'https://rolloffdumpstersoftware.com/vs/servicecore',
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
            { name: 'ServiceCore Alternative', item: '/vs/servicecore' },
          ]}
        />

        <div className="eyebrow" style={{ color: '#82956d', marginBottom: 12 }}>
          IN-DEPTH PLATFORM REVIEW &amp; COMPARISON · 2026 EDITION
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#20302a] leading-tight mb-6">
          ServiceCore Alternative Built for Roll-Off Hauling Fleets
        </h1>

        <p className="text-lg text-[#556658] leading-relaxed mb-8 max-w-3xl">
          Fleet owners searching for a focused ServiceCore alternative often discover that multi-industry sanitation suites add complexity and per-truck fees their hauling operation does not need. When evaluating dedicated{' '}
          <Link
            href="/"
            className="text-[#1f2d26] font-semibold underline decoration-[#ea580c] underline-offset-2 hover:text-[#ea580c]"
          >
            roll off dumpster software
          </Link>
          , our platform and ServiceCore take two completely different paths. Originally built for portable restroom (porta-potty) sanitation and septic pumping companies, it added roll-off containers as an expansion module after acquiring Docket in May 2023. It operates on a quote-only, per-truck fee structure under annual contracts with a 6–12 week onboarding process, though office staff accounts are free and unlimited. Our platform is 100% focused on roll-off container rentals for operators running 1 to 25+ trucks—giving your team 24/7 online booking, high-efficiency{' '}
          <Link href="/features/dispatch-board" className="text-[#ea580c] font-semibold hover:underline">
            roll-off dispatch software
          </Link>
          , and 1-tap SMS driver links without septic menus or per-truck penalties.
        </p>

        {/* Executive Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 bg-white border-2 border-[#ea580c] rounded-2xl shadow-sm relative">
            <div className="inline-block px-3 py-1 rounded-full bg-[#ffedd5] text-[#c2410c] text-xs font-bold mb-3">
              100% ROLL-OFF FOCUSED
            </div>
            <h3 className="text-xl font-bold text-[#1f2d26] mb-2">RollOS</h3>
            <p className="text-sm text-[#556658] mb-4 leading-relaxed">
              Built exclusively for roll-off hauling businesses with 1 to 25+ trucks. Simple, fast, and transparent with zero per-truck licensing penalties. Free at $0/month, Starter at $29/month (with a 14-day free trial), or Growth Fleet at $99/month plus $10/month Winter Yard Hold. Setup takes 3 minutes self-serve with no sales demo required.
            </p>
            <ul className="space-y-2.5 text-sm text-[#334155]">
              <li className="flex items-center gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0" /> Free ($0/mo) · Starter ($29/mo) · Growth Fleet ($99/mo)
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0" /> Flat-rate billing with $0 setup fee
              </li>
              <li className="flex items-start gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0 mt-0.5" />
                <span>
                  Dedicated container workflow &amp;{' '}
                  <Link href="/features/tonnage-billing" className="text-[#ea580c] font-semibold hover:underline">
                    dumpster tonnage billing software
                  </Link>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-[#ea580c] flex-shrink-0" /> 1-tap SMS browser links (0 driver app install)
              </li>
            </ul>
          </div>

          <div className="p-6 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
            <div className="inline-block px-3 py-1 rounded-full bg-[#f1f5f9] text-[#475569] text-xs font-bold mb-3">
              PORTA-POTTY &amp; SEPTIC ERP
            </div>
            <h3 className="text-xl font-bold text-[#1f2d26] mb-2">ServiceCore</h3>
            <p className="text-sm text-[#556658] mb-4 leading-relaxed">
              An enterprise suite designed for liquid waste, septic pumpers, and portable toilet rental companies, which acquired Docket in May 2023 to expand its roll-off offering. Rates are quote-only on a per-truck basis under annual contracts with 6–12 weeks of onboarding and training. Office staff accounts are free and unlimited.
            </p>
            <ul className="space-y-2.5 text-sm text-[#64748b]">
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> Quote-only per-truck rates under annual contracts
              </li>
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> 6–12 week implementation and training timeline
              </li>
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> Unnecessary features for roll-off (septic logs, porta-potty routes)
              </li>
              <li className="flex items-center gap-2">
                <X size={16} className="text-[#dc2626] flex-shrink-0" /> Customer portal gated to Pro plan
              </li>
            </ul>
          </div>
        </div>

        {/* Embedded Calculator */}
        <div className="my-12">
          <SavingsCalculator showTitle={true} />
          <div className="mt-4 text-center">
            <Link
              href="/tools/savings-calculator"
              className="text-xs font-bold text-[#ea580c] hover:underline inline-flex items-center gap-1"
            >
              <span>Calculate exact fleet savings in our full-screen savings calculator</span> <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="my-12">
          <h2 className="text-2xl font-bold text-[#1f2d26] mb-4">
            ServiceCore Comparison: Side-by-Side Fleet Capabilities
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[#dde4d4]">
            <table
              className="compare-table w-full table-fixed"
              style={{ whiteSpace: 'normal', margin: 0, border: 0 }}
            >
              <thead>
                <tr>
                  <th className="whitespace-normal break-words" style={{ width: '35%' }}>
                    Feature / Capability
                  </th>
                  <th
                    className="highlight-col text-[#1d2527] whitespace-normal break-words"
                    style={{ width: '35%' }}
                  >
                    Our Platform
                  </th>
                  <th className="whitespace-normal break-words" style={{ width: '30%' }}>
                    ServiceCore
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold whitespace-normal break-words">Pricing Model</td>
                  <td className="highlight-col text-[#2e7d32] font-bold whitespace-normal break-words">
                    $0 Free · $29 Starter · $99 Growth (Flat rate)
                  </td>
                  <td className="text-[#b54848] font-semibold whitespace-normal break-words">
                    Quote-only (Per-truck, annual contract; office staff free)
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold whitespace-normal break-words">
                    Setup &amp; Onboarding Fees
                  </td>
                  <td className="highlight-col text-[#2e7d32] font-bold whitespace-normal break-words">
                    $0 (Self-serve)
                  </td>
                  <td className="text-[#b54848] whitespace-normal break-words">
                    Quote-based implementation fee
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold whitespace-normal break-words">
                    Primary Industry Focus
                  </td>
                  <td className="highlight-col text-[#2e7d32] font-bold whitespace-normal break-words">
                    100% Roll-Off Containers
                  </td>
                  <td className="whitespace-normal break-words">
                    Porta-Potties, Septic, &amp; Roll-Off (Owns Docket since May 2023)
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold whitespace-normal break-words">
                    Driver Mobile Access
                  </td>
                  <td className="highlight-col font-semibold whitespace-normal break-words">
                    SMS magic link (0 app install required)
                  </td>
                  <td className="whitespace-normal break-words">Native mobile app</td>
                </tr>
                <tr>
                  <td className="font-semibold whitespace-normal break-words">Setup Time</td>
                  <td className="highlight-col text-[#2e7d32] font-bold whitespace-normal break-words">
                    3 minutes self-serve
                  </td>
                  <td className="whitespace-normal break-words">
                    6–12 weeks implementation &amp; training
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold whitespace-normal break-words">
                    Customer Online Booking &amp; Portal
                  </td>
                  <td className="highlight-col font-semibold whitespace-normal break-words">
                    Included (60s self-checkout widget + portal)
                  </td>
                  <td className="whitespace-normal break-words">
                    Customer portal included on Pro plan
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold whitespace-normal break-words">
                    Overage Dump Fee Invoicing
                  </td>
                  <td className="highlight-col font-semibold whitespace-normal break-words">
                    Automated scale ticket capture &amp; instant card charge
                  </td>
                  <td className="whitespace-normal break-words">
                    Calculates overage automatically for hauler review
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Product Screenshots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white border border-[#dde4d4] rounded-2xl p-4 shadow-sm">
            <ClickableImage
              src="/images/screenshots/roll-off-dumpster-dispatch-board-software.png"
              alt="ServiceCore alternative dispatch board showing live roll-off container assignments and driver job statuses"
              width={1440}
              height={900}
              containerClassName="rounded-xl border border-[#dde4d4]"
              className="w-full h-auto"
              badge="Visual Dispatch Board"
              caption="Live dispatch board displaying container deliveries, swaps, pickups, and driver SMS job status updates across 1 to 25+ trucks."
            />
            <p className="text-xs text-[#556658] mt-3 leading-relaxed">
              Live dispatch board displaying dumpster deliveries, swaps, pickups, and driver SMS job status updates across 1 to 25+ trucks.
            </p>
          </div>
          <div className="bg-white border border-[#dde4d4] rounded-2xl p-4 shadow-sm">
            <ClickableImage
              src="/images/screenshots/dumpster-rental-tonnage-invoice-scale-ticket.png"
              alt="Scale ticket capture and automated tonnage overage billing screen for container haulers"
              width={1440}
              height={900}
              containerClassName="rounded-xl border border-[#dde4d4]"
              className="w-full h-auto"
              badge="Tonnage &amp; Overage Billing"
              caption="Scale ticket photo capture, automated weight overage billing, and clean CSV exports for your accounting workflow."
            />
            <p className="text-xs text-[#556658] mt-3 leading-relaxed">
              Scale ticket photo capture, automated weight overage billing, and clean CSV exports for your accounting workflow.
            </p>
          </div>
        </div>

        {/* Section 1: Why Haulers Switch */}
        <section className="bg-white border border-[#dde4d4] rounded-2xl p-8 shadow-sm mb-10">
          <h2 className="text-2xl font-bold text-[#1f2d26] mb-4">
            Why Haulers Switch to a Dedicated Waste Management Alternative
          </h2>
          <p className="text-base text-[#556658] leading-relaxed mb-4">
            Most hauling companies do not run portable restrooms or septic vacuum trucks, yet ServiceCore forces dispatchers to navigate menus built for route-based servicing. When container haulers compare waste management platforms, the first cost trap they notice is pricing structure. Per-truck annual contracts punish growing fleets every time you add a truck or seasonal driver, whereas flat-rate pricing keeps monthly costs predictable from 1 to 25+ trucks.
          </p>
          <p className="text-base text-[#556658] leading-relaxed mb-4">
            Field execution is the second decisive gap. Instead of asking drivers to download, update, and troubleshoot a native mobile app in the cab, our platform sends a 1-tap SMS browser link for every delivery, swap, or pickup service. Drivers snap a photo of the landfill scale ticket right in the mobile browser, and the system automatically calculates tonnage overages and charges the card on file. That saves dispatchers hours of manual invoice review every week.
          </p>
          <p className="text-base text-[#556658] leading-relaxed">
            For owners focused on the best return per haul, dedicated features matter more than bloated enterprise checklists. You get 24/7 online booking with a 60-second self-checkout widget, a customer portal without paying for a gated Pro tier, and clean CSV export today while QuickBooks integration is on the near-term roadmap. Even seasonal operators benefit from a $10/month Winter Yard Hold option during slow months instead of paying full annual contract pricing for parked iron.
          </p>
        </section>

        {/* Section 2: Launch in Minutes */}
        <section className="bg-white border border-[#dde4d4] rounded-2xl p-8 shadow-sm mb-10">
          <h2 className="text-2xl font-bold text-[#1f2d26] mb-4">
            Launch in Minutes Instead of Waiting Months
          </h2>
          <p className="text-base text-[#556658] leading-relaxed mb-4">
            ServiceCore typically requires a sales call, custom scoping, an implementation fee, and a 6 to 12 week onboarding schedule before your team dispatches its first dumpster. That timeline stalls busy container hauling businesses during peak construction and cleanout season when every missed phone call means lost revenue.
          </p>
          <p className="text-base text-[#556658] leading-relaxed">
            With our platform, you create your yard account in about 3 minutes with a $0 setup fee. Start on the $0/month Free plan to test dumpster sizes, zip-code pricing rules, and the live dispatch board alongside your existing workflow. When your business is ready to scale online bookings and automated overage billing, upgrade to Starter at $29/month (backed by a 14-day free trial) or Growth Fleet at $99/month with zero long-term lock-in.
          </p>
        </section>

        {/* Kyle Roof Spoke-to-Spoke Comparison Silo */}
        <div className="p-6 bg-white border border-[#dde4d4] rounded-2xl mb-8 shadow-sm">
          <h3 className="text-base font-bold text-[#1f2d26] mb-3">
            Compare Other Roll-Off Hauling Alternatives
          </h3>
          <p className="text-xs text-[#556658] mb-4 leading-relaxed">
            Evaluating a dedicated alternative? Explore our side-by-side operational reviews against other major container hauling providers:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <Link
              href="/vs/docket"
              className="p-3 rounded-xl border border-[#dde4d4] hover:border-[#ea580c] hover:bg-[#fff7ed] transition-all font-semibold text-[#1f2d26] flex items-center justify-between"
            >
              <span>RollOS vs. Docket</span>
              <ArrowRight size={13} className="text-[#ea580c] shrink-0" />
            </Link>
            <Link
              href="/vs/dumpster-rental-systems"
              className="p-3 rounded-xl border border-[#dde4d4] hover:border-[#ea580c] hover:bg-[#fff7ed] transition-all font-semibold text-[#1f2d26] flex items-center justify-between"
            >
              <span>RollOS vs. DRS</span>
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
            NO PER-TRUCK FEES · 100% CONTAINER FOCUS
          </div>
          <h3 className="text-xl md:text-2xl font-extrabold text-[#1f2d26] mb-3">
            Ready to test a dedicated system alongside your current workflow?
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
