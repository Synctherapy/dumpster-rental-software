import { FaqAnswerPage } from '@/components/faq-answer';

const QUESTION = 'Is dumpster rental profitable?';
const SLUG = 'is-dumpster-rental-profitable';

export const metadata = {
  title: QUESTION,
  description:
    "Dumpster rental is profitable for a small operator when containers stay booked. A $450 rental, per-haul profit and a one-truck model.",
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/faq/${SLUG}`,
  },
};

/**
 * Net figures ($70 to $115 per haul, about $3,200 to $5,400 a month) come from
 * /blog/dumpster-rental-profit-margins. If that post's net figures change,
 * update this page to match.
 */
const BODY =
  "Yes, dumpster rental can be profitable for a small operator, mainly because the same container earns again and again. A standard rental runs about $450 for roughly a week. In our one-truck model, a hauler running about 48 pulls a month nets roughly $70 to $115 per haul, or about $3,200 to $5,400 a month after an owner's draw, yard lease and container reserves. Profit depends on utilization: a container sitting in the yard earns nothing. Margins shrink when calls go unanswered, containers get double-booked or overage tonnage never gets billed. Software does not create the margin, but it protects it by keeping containers booked and making sure every ton gets charged.";

export default function Page() {
  return (
    <FaqAnswerPage
      question={QUESTION}
      slug={SLUG}
      body={BODY}
      seeAlso={[
        { href: '/blog/dumpster-rental-profit-margins', anchor: 'one-truck model' },
        {
          href: '/blog/how-to-start-a-dumpster-rental-business',
          anchor: 'how to start a dumpster rental business',
        },
        { href: '/pricing', anchor: 'RollOS pricing' },
      ]}
    />
  );
}
