import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MarketingNav } from '@/components/marketing-nav';
import { SemanticBreadcrumb } from '@/components/semantic-breadcrumb';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Dumpster Rental Software FAQ',
  description:
    'Answers to the questions haulers ask about dumpster rental software: what it costs, which tool is best, digital waste tracking, and the roll-off business itself.',
  alternates: {
    canonical: 'https://rolloffdumpstersoftware.com/faq',
  },
};

const GROUPS = [
  {
    heading: 'Cost and choosing software',
    questions: [
      {
        q: 'How much does dumpster rental software cost?',
        href: '/faq/how-much-does-dumpster-rental-software-cost',
      },
      {
        q: 'What is the best dumpster rental software?',
        href: '/faq/what-is-the-best-dumpster-rental-software',
      },
      {
        q: 'What is the best dumpster management software?',
        href: '/faq/what-is-the-best-dumpster-management-software',
      },
      {
        q: 'Which software providers offer digital waste tracking software?',
        href: '/faq/which-software-providers-offer-digital-waste-tracking-software',
      },
    ],
  },
  {
    heading: 'The roll-off business',
    questions: [
      {
        q: 'Is dumpster rental profitable?',
        href: '/faq/is-dumpster-rental-profitable',
      },
      {
        q: 'What is a roll-off system?',
        href: '/faq/what-is-a-roll-off-system',
      },
    ],
  },
];

export default function FaqHubPage() {
  return (
    <main className="marketing">
      <MarketingNav currentPath="/faq" />

      <div className="max-w-3xl mx-auto px-6 py-12">
        <SemanticBreadcrumb
          items={[
            { name: 'Home', item: '/' },
            { name: 'FAQ', item: '/faq' },
          ]}
        />

        {/* Global CSS zeroes margins on h1-h4 and p, so spacing lives on wrappers. */}
        <div className="pb-5">
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#20302a] tracking-tight">
            Dumpster Rental Software FAQ
          </h1>
        </div>

        <div className="pb-10">
          <p className="text-lg text-[#556658] leading-relaxed">
            Straight answers to the questions roll-off haulers ask most.
          </p>
        </div>

        {GROUPS.map((group) => (
          <section key={group.heading} className="mb-10">
            <div className="pb-4">
              <h2 className="text-xl font-bold text-[#1f2d26]">{group.heading}</h2>
            </div>
            <ul className="space-y-3">
              {group.questions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-4 p-4 bg-white border border-[#dde4d4] rounded-xl shadow-sm hover:border-[#628f34] hover:shadow-md transition-all"
                  >
                    <span className="text-sm md:text-base font-semibold text-[#1f2d26] group-hover:text-[#ea580c] transition-colors">
                      {item.q}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-[#ea580c] shrink-0 group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Footer />
    </main>
  );
}
