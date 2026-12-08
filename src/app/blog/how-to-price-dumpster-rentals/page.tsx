import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Calendar,
  Clock,
  User,
} from 'lucide-react';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';
import { FAQPageSchema, ArticleSchema } from '@/components/schema-org';
import { BlogCroInfographic } from '@/components/blog-cro-infographic';
import { ClickableImage } from '@/components/ui/clickable-image';

export const metadata = {
  title: 'How to Price Dumpster Rentals: Dumpster Rental Cost',
  description:
    'Learn how to price dumpster rentals profitably. Master the base rental, included tonnage, and overage fee formula to protect margins from tipping fees.',
  alternates: {
    canonical: 'https://rolloffdumpstersoftware.com/blog/how-to-price-dumpster-rentals',
  },
};

const faqs = [
  {
    question: 'How much should you charge per ton when a bin goes over the limit?',
    answer:
      'Across independent dumpster rental companies, typical tonnage overage fees range between $40 and $100 per ton ($60–$90 average) above the included allowance. A practical rule is to start with your local landfill tipping fee (national average $55–$65/ton) and add a buffer covering truck wear, axle strain, and driver wait time at the scale.',
  },
  {
    question: 'How many days should you rent a dumpster in a base rental?',
    answer:
      'A 7-day rental window is standard when homeowners rent a dumpster for residential driveway drops. Commercial contractors and roofers who turn dumpsters quickly often book 3-day to 5-day rentals. Extra days beyond the base rental period typically run $5 to $20 per day ($10–$15/day average).',
  },
  {
    question: 'Should haulers collect the dumpster rental price up front or after pickup?',
    answer:
      'Always collect the base dumpster rental fee up front when the client books through online checkout. Save their payment card securely on file via Stripe Connect so you can automatically bill extra days and scale-ticket debris removal overages after dumping.',
  },
  {
    question: 'What is the difference between all-inclusive and variable rental prices?',
    answer:
      'All-inclusive packages bundle delivery, pickup, a fixed rental window (such as 7 days), and a defined tonnage allowance (such as 2 tons). Variable pricing pairs a lower base haul charge with exact landfill waste disposal billed after dumping. Most residential renters prefer all-inclusive quotes because there are no surprise bills.',
  },
];

export default function HowToPriceDumpsterRentalsPage() {
  const breadcrumbItems = [
    { name: 'Home', item: '/' },
    { name: 'Blog', item: '/blog' },
    { name: 'Dumpster Pricing Guide', item: '/blog/how-to-price-dumpster-rentals' },
  ];

  return (
    <main className="marketing">
      <ArticleSchema
        title="How to Price Dumpster Rentals: Dumpster Rental Cost & Pricing Formula"
        description="Learn how to price dumpster rentals profitably. Master the base rental, included tonnage, and overage fee formula to protect margins from tipping fees."
        url="/blog/how-to-price-dumpster-rentals"
        datePublished="2026-10-15"
        dateModified="2026-10-15"
      />
      <FAQPageSchema faqs={faqs} />
      <MarketingNav currentPath="/blog" />

      <article className="max-w-4xl mx-auto px-6 py-12">
        <SemanticBreadcrumb items={breadcrumbItems} />

        {/* Header Eyebrow & Published Info */}
        <div className="eyebrow" style={{ color: '#82956d', marginBottom: 12 }}>
          PRICING STRATEGY · HAULER RATE OPTIMIZATION
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-[#20302a] mb-6 tracking-tight leading-tight">
          How to Price Dumpster Rentals: Dumpster Rental Cost &amp; Pricing Formula
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#687864] pb-6 mb-8 border-b border-[#dde4d4]">
          <span className="flex items-center gap-1.5 font-medium">
            <User size={14} className="text-[#ea580c]" /> By Daryl Stubbs · Founder, RollOS
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 font-medium">
            <Calendar size={14} className="text-[#628f34]" /> Updated for 2026
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5 font-medium">
            <Clock size={14} className="text-[#628f34]" /> 10 min read
          </span>
        </div>

        {/* Edward Sturm ATF Metric Bar */}
        <div className="p-6 rounded-2xl bg-[#f4f7f1] border border-[#d2dec3] mb-10">
          <div className="text-xs font-bold text-[#577242] uppercase tracking-wider mb-2">
            THE UNIVERSAL HAULER FORMULA
          </div>
          <div className="text-xl md:text-2xl font-black text-[#1f2d26] leading-snug">
            Total Price = Base Rental + Extra Days Fee + (Scale Weight − Included Tons) × Overage Fee
          </div>
          <div className="text-xs text-[#556658] mt-2 leading-relaxed">
            Never quote an open-ended dumpster rental without hard tonnage limits. A single heavy remodel load can wipe out your entire weekly profit at the transfer station.
          </div>
        </div>

        {/* Intro - Kyle Roof first 100 words exact match */}
        <div className="text-base md:text-lg text-[#3d4f42] leading-relaxed space-y-5 mb-10">
          <p>
            Knowing how to price dumpster rentals accurately is the single most critical factor determining whether your waste hauling operation generates healthy 20%+ net margins or bleeds cash on fuel and landfill tipping fees. See full P&amp;L benchmarks across 1–25+ trucks in our breakdown of{' '}
            <Link href="/blog/dumpster-rental-profit-margins" className="text-[#ea580c] font-semibold hover:underline">
              dumpster rental profit margins
            </Link>.
          </p>
          <p>
            When you deliver a 20-yard roll-off dumpster, you commit truck wear, diesel, commercial insurance, and tie up a ~$5,000 steel container across multiple job-site days. Because dumpster rental pricing varies by location, weight, and container size, a homeowner who loads 4 tons of plaster and wet tile into a bin where you only budgeted 2 tons pulls that extra waste disposal cost straight out of your net profit.
          </p>
          <p>
            Below is the step-by-step roll-off pricing framework independent haulers and local waste removal companies use when planning a profitable dumpster rental price, keeping container turns predictable, and protecting margin on every pull.
          </p>
        </div>

        {/* Section 1: The 4 Core Cost Pillars */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2d26] mb-4">
            1. The 4 Core Cost Pillars Behind Every Dumpster Rental
          </h2>
          <p className="text-base text-[#4a5f4e] leading-relaxed mb-6">
            Build every dumpster rental quote from your real operating cost pillars so you weigh key factors before a truck leaves the yard:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div className="p-5 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-[#eaf8ed] text-[#2e7d32] flex items-center justify-center font-bold mb-3">1</div>
              <h3 className="text-base font-bold text-[#1f2d26] mb-1.5">Fuel &amp; Drive Time</h3>
              <p className="text-xs text-[#556658] leading-relaxed">
                Every drop involves 2 round trips (delivery and pickup). Across a 25-mile service radius from your yard to the delivery address, that equals up to 100 miles of driving per dumpster rental. Fuel runs $45–$70 per 100-mile round trip (at 6–9 MPG and $3.50–$4.20/gal diesel), plus driver labor ($35–$60), totaling $80–$130 on an extended haul.
              </p>
            </div>

            <div className="p-5 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-[#eaf8ed] text-[#2e7d32] flex items-center justify-center font-bold mb-3">2</div>
              <h3 className="text-base font-bold text-[#1f2d26] mb-1.5">Local Landfill Tipping Fees</h3>
              <p className="text-xs text-[#556658] leading-relaxed">
                Local tipping fees vary sharply by region—from $35/ton in rural areas to $100+/ton in the Northeast (national average $55–$65/ton). Your base rate must cover the included waste allowance (e.g., 2 tons = $110–$130 disposal expense) and account for dense construction debris.
              </p>
            </div>

            <div className="p-5 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-[#eaf8ed] text-[#2e7d32] flex items-center justify-center font-bold mb-3">3</div>
              <h3 className="text-base font-bold text-[#1f2d26] mb-1.5">Asset Depreciation &amp; Insurance</h3>
              <p className="text-xs text-[#556658] leading-relaxed">
                Truck maintenance, tire wear, hydraulic upkeep, and commercial auto insurance average roughly $35–$60 per dumpster rental pull across active local fleets.
              </p>
            </div>

            <div className="p-5 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-[#eaf8ed] text-[#2e7d32] flex items-center justify-center font-bold mb-3">4</div>
              <h3 className="text-base font-bold text-[#1f2d26] mb-1.5">Target Net Profit</h3>
              <p className="text-xs text-[#556658] leading-relaxed">
                Target a clean $100 to $175 net profit on every standard 7-day roll-off haul before yard reinvestment.
              </p>
            </div>
          </div>
        </section>

        {/* Visual Pricing Architecture Infographic & CRO Callout */}
        <BlogCroInfographic
          badge="HAULER PRICING ARCHITECTURE & AUTOMATION"
          title="The 3-Tier Roll-Off Pricing Architecture for Independent Haulers"
          description="Master the 3-pillar pricing model: base dumpster rental packages, protective included tonnage caps, and automated scale overage collection via Stripe."
          src="/images/infographics/dumpster-rental-pricing-formula-architecture.jpg"
          alt="The 3-tier dumpster rental pricing architecture showing base rental package included tonnage cap and automatic overage protection"
          caption="Figure 1: The universal roll-off dumpster pricing formula. Every successful quote bundles a base 7-day rental period with a defined tonnage allowance (e.g. 2 tons), backed by automated card charging for excess tons upon landfill scale ticket entry."
          ctaTitle="Lock in Your Base Rate & Collect Payment via Self-Serve Checkout"
          ctaSubtitle="RollOS provides instant self-serve booking with transparent container pricing and automatic scale overage invoicing."
          ctaButtonText="Start Free on RollOS ($0/mo)"
        />

        {/* Section 2: Regional Price Ranges by Size */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2d26] mb-4">
            2. Dumpster Rental Prices by Dumpster Size (10 to 40 Yard Bins)
          </h2>
          <p className="text-base text-[#4a5f4e] leading-relaxed mb-6">
            Below are average costs and typical dumpster rental price ranges observed across regional independent haulers, comparing base 7-day container pricing, included tonnage, and per-ton overage fees by dumpster size:
          </p>

          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse bg-white rounded-xl overflow-hidden border border-[#dde4d4] shadow-sm">
              <thead>
                <tr className="bg-[#142118] text-white text-left text-xs uppercase tracking-wider">
                  <th className="p-3.5">Size</th>
                  <th className="p-3.5">Base Price (7 Days)</th>
                  <th className="p-3.5">Included Tons</th>
                  <th className="p-3.5">Overage Fee (Typical Range)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf1ea] text-[#334639]">
                <tr>
                  <td className="p-3.5 font-bold">10-Yard Bin</td>
                  <td className="p-3.5">$325 – $425</td>
                  <td className="p-3.5">1.0 – 1.5 Tons</td>
                  <td className="p-3.5">$40 – $75 / ton ($60 avg)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold">15-Yard Bin</td>
                  <td className="p-3.5">$375 – $475</td>
                  <td className="p-3.5">1.5 – 2.0 Tons</td>
                  <td className="p-3.5">$50 – $85 / ton ($70 avg)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold">20-Yard Bin</td>
                  <td className="p-3.5">$425 – $550</td>
                  <td className="p-3.5">2.0 – 3.0 Tons</td>
                  <td className="p-3.5">$60 – $90 / ton ($75 avg)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold">30-Yard Bin</td>
                  <td className="p-3.5">$525 – $675</td>
                  <td className="p-3.5">3.0 – 4.0 Tons</td>
                  <td className="p-3.5">$65 – $95 / ton ($80 avg)</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold">40-Yard Bin</td>
                  <td className="p-3.5">$650 – $850+</td>
                  <td className="p-3.5">4.0 – 5.0 Tons</td>
                  <td className="p-3.5">$70 – $100 / ton ($85 avg)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#4a5f4e] leading-relaxed mb-4">
            A residential dumpster rental usually runs on a 7-day rental cycle, whereas commercial contractors and roofers who rent dumpsters for quick turns often book 3-day to 5-day pulls. Choosing the right dumpster size depends on driveway space, material weight, and project volume: 10-yard and 15-yard bins hold 10 to 15 cubic yards of heavy shingles or dirt, while 20-yard, 30-yard, and 40-yard containers handle bulky household junk and renovation debris.
          </p>
          <p className="text-sm text-[#4a5f4e] leading-relaxed">
            When a contractor or homeowner is planning a cleanout on a strict budget, matching container size to expected waste weight keeps total rental costs predictable. In dense metro markets, landfill tipping fees are often higher than in rural counties, so your dumpster cost and local rental service rates should always reflect your exact disposal zone.
          </p>
        </section>

        {/* Section 3: Worked Example */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2d26] mb-4">
            3. How Much Does a Dumpster Rental Cost per Week? A Worked Example
          </h2>
          <p className="text-base text-[#4a5f4e] leading-relaxed mb-4">
            To see this pricing formula applied to a driveway dumpster rental, walk through the weekly rental cost and expense breakdown for a standard 20-yard dumpster booked for a 7-day week within a 25-mile service radius:
          </p>

          <ol className="list-decimal pl-6 space-y-3 text-sm md:text-base text-[#3d4f42] leading-relaxed mb-5">
            <li>
              <strong className="text-[#1f2d26]">Fuel and driver labor ($80–$130):</strong> Delivery plus pickup equals 2 round trips, reaching up to 100 miles total. At 6–9 MPG and $3.50–$4.20/gal diesel, fuel takes $45–$70 and driver wages take $35–$60.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Included landfill disposal ($110–$130):</strong> Using the $55–$65/ton national tipping average, bundling 2 included tons of waste removal requires $110–$130 in direct transfer-station fees.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Truck wear and commercial insurance ($35–$60):</strong> Every dumpster rental pull absorbs hydraulic maintenance, tires, brakes, and commercial coverage.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Target net profit ($100–$175):</strong> Adding your target earnings puts the required base quote at $325–$495, aligning with regional 20-yard dumpster price ranges of $425–$550 once higher local tipping fees or 3-ton allowances are factored in.
            </li>
          </ol>

          <p className="text-sm md:text-base text-[#4a5f4e] leading-relaxed">
            Now suppose that homeowner loads 4 tons of remodel debris instead of the 2 included tons. At a $75/ton overage fee, those 2 excess tons add $150 in disposal costs—wiping out your entire $100–$175 haul earnings unless your invoice rules capture that overage automatically.
          </p>
        </section>

        {/* Interactive Tool Reverse Silo */}
        <section className="mb-12">
          <div className="p-6 md:p-8 rounded-2xl bg-[#f4f7f1] border-2 border-[#d2dec3] my-6">
            <div className="flex items-center gap-2 text-xs font-bold text-[#ea580c] uppercase tracking-wider mb-2">
              <Calculator size={16} />
              <span>FREE HAULER TONNAGE &amp; OVERAGE TOOL</span>
            </div>
            <h3 className="text-xl font-bold text-[#1f2d26] mb-2">
              Calculate Your Tonnage Overage &amp; Landfill Net Profits Instantly
            </h3>
            <p className="text-xs md:text-sm text-[#556658] leading-relaxed mb-5">
              Not sure how much to charge when a waste removal load exceeds your tonnage cap? Use our free interactive{' '}
              <Link href="/tools/tonnage-calculator" className="text-[#1f2d26] font-bold underline">
                dumpster tonnage calculator
              </Link>{' '}
              to simulate scale tickets, disposal surcharges, and renter invoices in seconds. Pair that calculator with dedicated{' '}
              <Link href="/features/tonnage-billing" className="text-[#ea580c] font-semibold hover:underline">
                dumpster tonnage billing software
              </Link>{' '}
              to charge excess landfill tons automatically to the client&apos;s card on file.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/tools/tonnage-calculator" className="btn btn-orange text-xs">
                Launch Tonnage Calculator <ArrowRight size={13} />
              </Link>
              <Link href="/features/tonnage-billing" className="btn btn-secondary text-xs">
                See Automated Scale Ticket Billing
              </Link>
            </div>
          </div>
        </section>

        {/* Section 4: Flat-Rate vs Variable + Junk Removal Comparison */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2d26] mb-4">
            4. All-Inclusive vs. Variable Dumpster Price Models &amp; Junk Removal
          </h2>
          <p className="text-base text-[#4a5f4e] leading-relaxed mb-4">
            Most residential dumpster rental bookings convert best with simple all-inclusive pricing: one clear upfront bin quote covering delivery, pickup, 7 days on site, and 2 included tons. Commercial contractors and multi-pull job sites often prefer variable pricing—a lower base haul fee plus exact landfill waste disposal billed per ton after dumping. Using an instant quoting tool during dispatch or web checkout keeps base prices, included tons, and extra fees consistent across every phone call and booking.
          </p>
          <p className="text-sm md:text-base text-[#4a5f4e] leading-relaxed mb-4">
            Whichever model fits your local service area, enforce these four surcharge rules on every dumpster rental so hidden job-site costs never erode your profit:
          </p>

          <ul className="list-disc pl-6 space-y-2.5 text-sm md:text-base text-[#3d4f42] leading-relaxed mb-8">
            <li>
              <strong className="text-[#1f2d26]">Distance zone surcharges:</strong> Add a mileage fee beyond your 25-mile radius so 100-mile round trips to a distant job site still cover diesel and driver hours.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Daily extension fees ($5–$20/day, $10–$15/day avg):</strong> State clearly up front that an extra day charge may be applied after day seven on homeowner drops or past day 3–5 on contractor pulls.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Dry-run and blocked-access fees:</strong> Bill a trip fee when a driver arrives and cannot safely set or retrieve the roll-off dumpster due to narrow driveway access or blocked gates.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Heavy-debris material caps:</strong> Restrict dense roofing shingles, dirt, and clean concrete to 10-yard or 15-yard containers to avoid overloaded axles and steep disposal bills.
            </li>
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="p-5 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
              <h3 className="text-base font-bold text-[#1f2d26] mb-2">
                Self-Loaded Roll-Off Dumpster Rental
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-[#556658] leading-relaxed">
                <li>
                  Best for multi-day remodeling, roofing debris removal, and estate cleanouts where clients want to rent a container on their own timeline.
                </li>
                <li>
                  Delivers a lower hauling cost per cubic yard for heavy waste removal because the homeowner or crew handles loading across the 3- to 7-day window.
                </li>
                <li>
                  Offers transparent roll-off quotes across 10 to 40 yard dumpsters with defined included tons and clear per-ton overage protection.
                </li>
              </ul>
            </div>

            <div className="p-5 bg-white border border-[#dde4d4] rounded-2xl shadow-sm">
              <h3 className="text-base font-bold text-[#1f2d26] mb-2">
                Full-Service Junk Removal Companies
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-[#556658] leading-relaxed">
                <li>
                  Full-service junk removal companies dispatch a two-person crew to haul away loose items in one quick appointment, which works well when placement room is tight.
                </li>
                <li>
                  Because junk removal quotes bundle on-site loading labor and truck wait time, total cost per cubic yard typically exceeds a self-loaded dumpster rental once debris passes half a load.
                </li>
                <li>
                  Walking prospects through this cost comparison helps property owners planning a major cleanout pick the right waste removal option for their project spend.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 5: Automated Invoicing */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1f2d26] mb-4">
            5. How to Bill Scale Overages Without Chasing Clients
          </h2>
          <p className="text-base text-[#4a5f4e] leading-relaxed mb-4">
            The #1 cash flow killer across independent haulers and waste removal companies is chasing payment on an overweight dumpster rental after the container leaves the job site. Once a driveway is clean, a renter has zero urgency to pay an extra $180 on an overweight scale ticket.
          </p>
          <p className="text-sm md:text-base text-[#4a5f4e] leading-relaxed mb-5">
            If you bill contractors manually, download our free{' '}
            <Link href="/templates/dumpster-invoice" className="text-[#ea580c] font-bold underline">
              dumpster rental invoice template
            </Link>{' '}
            to present clear, itemized debris removal and disposal charges for commercial jobs. Even better, modern{' '}
            <Link href="/" className="text-[#1f2d26] font-bold underline">
              dumpster rental software for haulers
            </Link>{' '}
            replaces manual follow-ups with a predictable three-step workflow:
          </p>

          <ol className="list-decimal pl-6 space-y-3 text-sm md:text-base text-[#3d4f42] leading-relaxed mb-8">
            <li>
              <strong className="text-[#1f2d26]">Capture payment and terms at checkout:</strong> Renters pick a dumpster size, review included tons and overage fees, and save a payment card via Stripe Connect on RollOS (Free $0/mo, Starter $29/mo with a 14-day free trial, or Growth Fleet $99/mo).
            </li>
            <li>
              <strong className="text-[#1f2d26]">Dispatch with 1-tap SMS and log the scale ticket:</strong> Drivers open an expiring SMS route link with zero app install, capture container delivery proof, and staff enter the measured scale-ticket weight after dumping.
            </li>
            <li>
              <strong className="text-[#1f2d26]">Auto-bill overages and export cleanly:</strong> RollOS computes excess tons above the included cap at the pre-agreed dumpster rental overage fee, charges the card on file automatically, and exports CSV reports today (with QuickBooks integration coming soon).
            </li>
          </ol>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <figure className="rounded-2xl overflow-hidden border border-[#dde4d4] bg-white shadow-sm">
              <ClickableImage
                src="/images/screenshots/dumpster-booking-software-checkout.png"
                alt="How to price dumpster rentals in RollOS online booking checkout showing base prices, included tons, and overage rates"
                width={1200}
                height={750}
                className="w-full h-auto block"
                badge="Self-Serve Booking Prices"
                caption="RollOS self-serve booking widget displaying transparent base prices, included tons, and per-ton overage terms before checkout."
              />
              <figcaption className="p-3.5 bg-[#f8faf6] border-t border-[#dde4d4] text-xs text-[#556658] leading-relaxed">
                Clients see base dumpster rental prices, included tons, and overage fees up front before saving their card on file.
              </figcaption>
            </figure>

            <figure className="rounded-2xl overflow-hidden border border-[#dde4d4] bg-white shadow-sm">
              <ClickableImage
                src="/images/screenshots/dumpster-rental-tonnage-invoice-scale-ticket.png"
                alt="RollOS tonnage invoice screen showing measured scale ticket tons and automated overage billing"
                width={1200}
                height={750}
                className="w-full h-auto block"
                badge="Scale Ticket Billing"
                caption="Scale ticket tonnage entry and automated overage invoice calculation inside RollOS."
              />
              <figcaption className="p-3.5 bg-[#f8faf6] border-t border-[#dde4d4] text-xs text-[#556658] leading-relaxed">
                Enter the scale ticket weight after dumping to compute extra tons and charge the card on file automatically.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Section 6: Uncollapsed FAQs */}
        <section className="mb-12 pt-8 border-t border-[#dde4d4]">
          <h2 className="text-2xl font-bold text-[#1f2d26] mb-6">
            Frequently Asked Questions About Dumpster Rentals &amp; Pricing
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="p-5 rounded-2xl bg-white border border-[#dde4d4] shadow-sm">
                <h3 className="text-base font-bold text-[#1f2d26] mb-2">{faq.question}</h3>
                <p className="text-xs md:text-sm text-[#556658] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: CTA Bottom Banner */}
        <div className="p-6 md:p-8 rounded-2xl bg-[#142118] text-white text-center my-10">
          <h3 className="text-xl md:text-2xl font-extrabold mb-2">
            Automate Your Dumpster Rental Quotes &amp; Scale Invoices
          </h3>
          <p className="text-xs md:text-sm text-[#9bb0a0] max-w-xl mx-auto mb-6 leading-relaxed">
            Eliminate phone tag and capture bookings while you sleep. Free tier ($0/mo), Starter ($29/mo with 14-day free trial), Growth Fleet ($99/mo), plus $10/mo Winter Yard Hold.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup" className="btn btn-orange text-xs">
              Start Free Demo <ArrowRight size={13} />
            </Link>
            <Link href="/pricing" className="btn btn-dark text-xs border border-[#2b4232]">
              View Pricing ($0, $29, $99)
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
