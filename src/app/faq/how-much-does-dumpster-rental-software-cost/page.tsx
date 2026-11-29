import { FaqAnswerPage } from '@/components/faq-answer';

const QUESTION = 'How much does dumpster rental software cost?';
const SLUG = 'how-much-does-dumpster-rental-software-cost';

export const metadata = {
  title: QUESTION,
  description:
    'Dumpster rental software costs $0 to about $350 per truck a month. Compare RollOS, iCANS, Bin Boss, Docket and ServiceCore pricing.',
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/faq/${SLUG}`,
  },
};

const BODY =
  'Dumpster rental software costs $0 to about $350 per truck per month, depending on how it is priced. RollOS has a free plan at $0 a month, Starter at $29 and Growth Fleet at $99, with no setup fee and no contract; the customer pays a $12 reservation fee on each online booking. iCANS is $99 a month on its Base plan and $159 on Plus, which adds customer texting. Bin Boss is $99 a month flat. Docket and ServiceCore are quote-only and priced per truck, around $300 to $350 a month per truck plus setup, on annual contracts. When you compare, add up the whole bill: the subscription, per-truck charges, texting add-ons, card fees and onboarding. A low base price with per-truck pricing costs more every time you add a truck.';

export default function Page() {
  return (
    <FaqAnswerPage
      question={QUESTION}
      slug={SLUG}
      body={BODY}
      seeAlso={[
        { href: '/pricing', anchor: 'RollOS pricing' },
        { href: '/tools/savings-calculator', anchor: 'savings calculator' },
        { href: '/vs', anchor: 'compare dumpster rental software' },
      ]}
    />
  );
}
