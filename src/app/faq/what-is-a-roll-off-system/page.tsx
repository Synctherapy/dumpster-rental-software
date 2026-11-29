import { FaqAnswerPage } from '@/components/faq-answer';

const QUESTION = 'What is a roll-off system?';
const SLUG = 'what-is-a-roll-off-system';

export const metadata = {
  title: QUESTION,
  description:
    'A roll-off system is a truck and a detachable open-top steel container, loaded and unloaded with a hydraulic hoist. Containers run 10 to 40 yards.',
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/faq/${SLUG}`,
  },
};

const BODY =
  'A roll-off system is a truck and a detachable open-top steel container that the truck loads, hauls and unloads with a hydraulic hoist. The container sits on the ground while it is filled, then the truck winches it back on, drives it to the landfill or transfer station, and dumps it. Containers come in 10, 15, 20, 30 and 40 yard sizes, and a rental usually runs about a week. The system is the standard way to move construction debris, renovation waste and cleanout junk in one load. A hauler runs it with a truck, a set of containers and a yard to store them. The software side of a roll-off system is the booking, the dispatch board, the driver messages and the tonnage billing that keep containers moving instead of sitting in the yard.';

export default function Page() {
  return (
    <FaqAnswerPage
      question={QUESTION}
      slug={SLUG}
      body={BODY}
      seeAlso={[
        { href: '/features', anchor: 'roll-off software' },
        { href: '/features/dispatch-board', anchor: 'dispatch board' },
        { href: '/blog/roll-off-fleet-software', anchor: 'roll-off fleet software' },
        {
          href: '/blog/roll-off-truck-vs-dump-trailer',
          anchor: 'roll-off truck vs dump trailer',
        },
      ]}
    />
  );
}
