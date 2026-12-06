import { Scale, ShieldCheck, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { ClickableImage } from '@/components/ui/clickable-image';
import { MarketingNav } from '@/components/marketing-nav';
import { InvoiceTemplateView } from '@/components/invoice-template-view';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Dumpster Rental Invoicing Template — Free Overage & Disposal Bill',
  description:
    'Dumpster rental invoicing template for haulers: itemize base rental, extra days, scale slip weights and overages with evidence that wins payment disputes.',
  alternates: {
    canonical: 'https://rolloffdumpstersoftware.com/templates/dumpster-invoice',
  },
};

export default function InvoiceTemplatePage() {
  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'DigitalDocument',
    name: 'Commercial Roll-Off Dumpster Rental Invoice & Overage Bill Template',
    description:
      'Standard commercial roll-off dumpster rental invoice template engineered for independent haulers to itemize base rentals, extended days, certified landfill scale slip tickets, tare/gross weights, and credit card overages.',
    url: 'https://rolloffdumpstersoftware.com/templates/dumpster-invoice',
    encodingFormat: 'text/plain',
    isAccessibleForFree: true,
    creator: {
      '@type': 'SoftwareApplication',
      name: 'RollOS Roll Off Dumpster Software',
      url: 'https://rolloffdumpstersoftware.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'RollOS',
      url: 'https://rolloffdumpstersoftware.com',
    },
  };

  return (
    <main className="marketing">
      {/* Schema.org DigitalDocument JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />

      <div className="print-hide">
        <MarketingNav currentPath="/templates" />
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="print-hide">
          <SemanticBreadcrumb
            items={[
              { name: 'Home', item: '/' },
              { name: 'Templates', item: '/templates' },
              { name: 'Dumpster Rental Invoice Template', item: '/templates/dumpster-invoice' },
            ]}
          />

          <div className="eyebrow" style={{ color: '#82956d', marginBottom: 12 }}>
            FREE OPERATIONAL HAULER BILLING TEMPLATES · 2026 COMMERCIAL STANDARD
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-[#20302a] mb-4 leading-tight">
            Dumpster rental invoicing template for disposal &amp; overage billing
          </h1>

          <p className="text-lg text-[#556658] leading-relaxed mb-4">
            Dumpster rental invoicing lives or dies on documentation. Clear, itemized invoices are the single most important defense against payment chargebacks and delayed contractor payments. While merchants across industries win only about 20% of disputes on average without documentation, agreed rental terms, timestamped photos, and certified scale tickets give haulers strong, verifiable evidence to contest disputes. Use this free, copy-pasteable <strong>commercial roll-off dumpster invoicing template</strong> designed specifically for independent waste haulers to itemize base rentals, extra calendar days, and certified scale tickets with complete mathematical transparency.
          </p>

          {/* On this page */}
          <div className="flex flex-wrap items-center gap-2 p-3 bg-[#f2f6ee] border border-[#d8e2cf] rounded-xl text-xs font-semibold text-[#445548] mb-6">
            <span className="text-[#6d826a] px-2 font-bold uppercase text-[10px] tracking-wider">On this page:</span>
            <a href="#template" className="px-2.5 py-1 rounded-md bg-white hover:text-[#ea580c] transition-colors border border-[#d8e2cf]/50">The Template</a>
            <a href="#what-to-include" className="px-2.5 py-1 rounded-md bg-white hover:text-[#ea580c] transition-colors border border-[#d8e2cf]/50">What to Include</a>
            <a href="#overage-math" className="px-2.5 py-1 rounded-md bg-white hover:text-[#ea580c] transition-colors border border-[#d8e2cf]/50">Overage Math</a>
            <a href="#evidence" className="px-2.5 py-1 rounded-md bg-white hover:text-[#ea580c] transition-colors border border-[#d8e2cf]/50">Evidence Checklist</a>
          </div>

          <div className="p-4 mb-6 bg-[#fffbeb] border border-[#fef3c7] rounded-xl text-xs text-[#92400e] leading-relaxed">
            <strong>Dispute Documentation Best Practice:</strong> Issuers decide disputes based on objective evidence. Always attach certified transfer station scale slips, timestamped delivery/pickup photos, and electronically accepted customer agreements to maximize your win rate on contested overages.
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Link href="/signup" className="btn btn-orange text-sm py-3 px-6 font-bold">
              Create Your Free Account
            </Link>
            <Link href="/features/tonnage-billing" className="text-xs text-[#556658] hover:text-[#1f2d26] underline">
              See automated tonnage billing →
            </Link>
          </div>

          {/* Above-the-fold Trust & Verification Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-white border border-[#dde4d4] rounded-xl flex items-start gap-3 shadow-sm">
              <Scale size={20} className="text-[#ea580c] flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#1f2d26]">Certified Scale Breakdown</div>
                <p className="text-[11px] text-[#687864] mt-0.5">
                  Displays inbound gross, outbound tare, and net tonnage backed by official state scale slips.
                </p>
              </div>
            </div>

            <div className="p-4 bg-white border border-[#dde4d4] rounded-xl flex items-start gap-3 shadow-sm">
              <ShieldCheck size={20} className="text-[#ea580c] flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#1f2d26]">Documented Dispute Defense</div>
                <p className="text-[11px] text-[#687864] mt-0.5">
                  Embeds audit clauses, placement photos, and waiver cross-references to provide solid evidence for payment dispute responses.
                </p>
              </div>
            </div>

            <div className="p-4 bg-white border border-[#dde4d4] rounded-xl flex items-start gap-3 shadow-sm">
              <CreditCard size={20} className="text-[#ea580c] flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#1f2d26]">Dual Settlement Workflow</div>
                <p className="text-[11px] text-[#687864] mt-0.5">
                  Supports residential card-on-file auto-settlement and commercial contractor Net-30 PO billing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Invoice Template Viewer & Guide */}
        <div id="template">
          <InvoiceTemplateView />
        </div>

        <div className="print-hide">
          {/* What to include */}
          <section id="what-to-include" className="py-10 border-t border-[#e2e8da]">
            <h2 className="text-2xl font-extrabold text-[#1f2d26] mb-4">What to include on every invoice</h2>
            <p className="text-sm text-[#556658] leading-relaxed mb-4">
              A defensible dumpster rental invoice answers five questions without a phone call: who rented, what size, which dates, what the scale said, and what pricing was agreed at booking. RollOS keeps that pricing snapshot attached to the job, so later pricing edits never rewrite an earlier rental — the invoice always shows the rates the customer accepted.
            </p>
            <ul className="space-y-2 text-sm text-[#415346] mb-6 list-disc pl-5">
              <li><strong>Customer and job reference:</strong> name, delivery address, container size, drop-off and pickup dates.</li>
              <li><strong>Base rental line:</strong> rental days included, then extra days itemized per day — never buried in a lump sum.</li>
              <li><strong>Scale evidence:</strong> inbound gross, outbound tare, and net tons from the certified scale slip, with the slip attached.</li>
              <li><strong>Overage line:</strong> included tonnage, actual tonnage, and the per-ton rate from the agreed pricing.</li>
              <li><strong>Routing record:</strong> driver route entries for delivery and pickup, with timestamped placement photos, tie the invoice to the physical job.</li>
            </ul>
            <div className="rounded-2xl overflow-hidden border border-[#d8e2cf] shadow-sm mb-3">
              <ClickableImage
                src="/images/screenshots/dumpster-rental-invoicing-bookings.png"
                alt="Bookings list where every rental job carries its size, dates, driver and status for invoicing"
                width={1280}
                height={800}
                badge="Bookings"
                caption="Demo bookings list: each job carries the dates and status an invoice is built from."
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#d8e2cf] shadow-sm">
              <ClickableImage
                src="/images/screenshots/dumpster-rental-invoicing-containers.png"
                alt="Containers screen showing each dumpster size and availability behind the invoice lines"
                width={1280}
                height={800}
                badge="Containers"
                caption="Demo containers view: the fleet behind every invoice line item."
                className="w-full h-auto object-cover"
              />
            </div>
          </section>

          {/* Overage math */}
          <section id="overage-math" className="py-10 border-t border-[#e2e8da]">
            <h2 className="text-2xl font-extrabold text-[#1f2d26] mb-4">The overage math, line by line</h2>
            <p className="text-sm text-[#556658] leading-relaxed mb-4">
              Start with the line your customer actually disputes: the overage. Included tonnage: 2.0 tons. Certified scale net: 3.4 tons. Overage billed: 1.4 tons at your published per-ton rate. Show all three numbers on the invoice, attach the scale slip, and the math argues itself — the customer is disputing a certified scale, not your arithmetic.
            </p>
            <p className="text-sm text-[#556658] leading-relaxed mb-4">
              For cost context, a standard $450 rental typically carries $110–$130 in tipping fees plus roughly $65 in fuel and labor — $175–$195 in direct costs against $255–$275 gross, landing at the 15–25% net margins most one-truck operations actually keep. That context never goes on the customer invoice; it is why the overage line has to be exact.
            </p>
            <p className="text-sm text-[#556658] leading-relaxed mb-6">
              Keep the pricing math identical everywhere: the rate on your booking page, the rate in the agreed terms, and the rate on the invoice. When those three numbers match and the scale ticket is attached, overage disputes collapse — the customer is arguing with a certified scale, not with you. RollOS automates this in its <Link href="/features/tonnage-billing" className="font-semibold text-[#1f2d26] underline hover:text-[#ea580c]">dumpster tonnage billing software</Link>, charging the payment method on file from the entered scale weights.
            </p>
            <div className="rounded-2xl overflow-hidden border border-[#d8e2cf] shadow-sm mb-3">
              <ClickableImage
                src="/images/screenshots/dumpster-rental-invoicing-payments.png"
                alt="Dumpster rental invoicing payments ledger showing deposits, balances and booking fees"
                width={1280}
                height={800}
                badge="Payments"
                caption="Demo payments ledger: deposits, balances and fees reconciled per job."
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#d8e2cf] shadow-sm">
              <ClickableImage
                src="/images/screenshots/dumpster-booking-software-checkout.png"
                alt="Customer checkout where rental pricing is agreed before the invoice exists"
                width={914}
                height={900}
                badge="Checkout"
                caption="Demo checkout: the pricing the customer accepts becomes the invoice baseline."
                className="w-full h-auto object-cover"
              />
            </div>
          </section>

          {/* Evidence checklist */}
          <section id="evidence" className="py-10 border-t border-[#e2e8da]">
            <h2 className="text-2xl font-extrabold text-[#1f2d26] mb-4">Dispute evidence checklist</h2>
            <p className="text-sm text-[#556658] leading-relaxed mb-4">
              Attach this evidence pack to every contested invoice before you respond to the issuer:
            </p>
            <ul className="space-y-2 text-sm text-[#415346] mb-6 list-disc pl-5">
              <li>The agreed rental terms and waiver acceptance from checkout, with timestamps.</li>
              <li>Certified scale slip showing gross, tare, and net weights for the load.</li>
              <li>Timestamped delivery and pickup photos from the driver route record.</li>
              <li>The invoice itself, itemized to match the agreed pricing snapshot.</li>
              <li>Payment authorization record for the deposit and any card-on-file overage charge.</li>
            </ul>
            <p className="text-sm text-[#556658] leading-relaxed mb-6">
              Contractors on Net-30 terms get the same pack with the PO reference added. Either way, the routing history, photos, and scale evidence travel with the invoice instead of living in a driver's camera roll.
            </p>
            <p className="text-sm text-[#556658] leading-relaxed mb-6">
              Send the evidence pack with the first response, not after the issuer asks twice. Disputes are decided on the record you submit, and a complete pack — terms, scale slip, photos, itemized invoice, authorization — answers the issuer's questions before they become a second round of paperwork and a slower payout.
            </p>
            <div className="rounded-2xl overflow-hidden border border-[#d8e2cf] shadow-sm">
              <ClickableImage
                src="/images/screenshots/dumpster-rental-invoicing-customers.png"
                alt="Customers screen tying each invoice to the customer record and job history"
                width={1280}
                height={800}
                badge="Customers"
                caption="Demo customers view: invoices stay tied to the customer and job record."
                className="w-full h-auto object-cover"
              />
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="py-10">
            <div className="p-8 bg-[#eef3e6] border border-[#d2dec3] rounded-2xl text-center">
              <h3 className="text-2xl font-extrabold text-[#1f2d26] mb-3">Stop building invoices by hand</h3>
              <p className="text-sm text-[#556658] max-w-xl mx-auto mb-6 leading-relaxed">
                RollOS builds the invoice from the job record — scale weights, extra days, and overages included — and charges the payment method on file.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href="/signup" className="btn btn-orange font-bold">
                  Create Your Free Account
                </Link>
                <Link href="/pricing" className="btn btn-secondary font-bold">
                  View Pricing ($0, $29, $99/mo)
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="print-hide">
        <Footer />
      </div>
    </main>
  );
}
