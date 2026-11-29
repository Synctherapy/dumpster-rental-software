import { FaqAnswerPage } from '@/components/faq-answer';

const QUESTION = 'What is the best dumpster management software?';
const SLUG = 'what-is-the-best-dumpster-management-software';

export const metadata = {
  title: QUESTION,
  description:
    'Dumpster management software tracks containers, jobs and tonnage. What to compare, and what RollOS, iCANS and Bin Boss cost.',
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/faq/${SLUG}`,
  },
};

const BODY =
  'The best dumpster management software tracks three things in one place: containers, jobs and tonnage. You need container tracking so you know which bins are in the yard, on a driveway or in the shop; a dispatch board that moves each job from booked to delivered to picked up; and billing that turns a scale ticket into an overage charge. RollOS covers all three, plus 24/7 online booking, on every plan starting at $0 a month, with the customer paying a $12 reservation fee per online booking. iCANS runs $99 to $159 a month, and Bin Boss is $99 a month flat. For one to five trucks, pick a flat-priced tool built for roll-off. For a large fleet with room for an annual contract, look at Docket or ServiceCore.';

export default function Page() {
  return (
    <FaqAnswerPage
      question={QUESTION}
      slug={SLUG}
      body={BODY}
      seeAlso={[
        { href: '/features/dispatch-board', anchor: 'dispatch board' },
        { href: '/features', anchor: 'dumpster management features' },
        { href: '/pricing', anchor: 'RollOS pricing' },
      ]}
    />
  );
}
