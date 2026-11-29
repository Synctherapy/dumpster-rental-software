import { FaqAnswerPage } from '@/components/faq-answer';

const QUESTION = 'What is the best dumpster rental software?';
const SLUG = 'what-is-the-best-dumpster-rental-software';

export const metadata = {
  title: QUESTION,
  description:
    'The best dumpster rental software books, dispatches, messages drivers and bills tonnage. What to check, and how RollOS, iCANS and Docket compare.',
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/faq/${SLUG}`,
  },
};

const BODY =
  'For a small hauler, the best dumpster rental software does four things: takes bookings and payment online 24/7, shows every container on a dispatch board, sends drivers their jobs without an app download, and bills overage tonnage from the scale ticket. RollOS does all four on every plan, including the free plan, where the customer pays a $12 reservation fee per online booking. Homeowners book in about 60 seconds, drivers get a one-tap text link, and a scale ticket photo becomes the overage charge. iCANS is the established option at $99 to $159 a month, though its drivers use a mobile app. Docket and ServiceCore suit larger fleets on quote-only, per-truck pricing. Whatever you pick, test it on real jobs before you sign a contract.';

export default function Page() {
  return (
    <FaqAnswerPage
      question={QUESTION}
      slug={SLUG}
      body={BODY}
      seeAlso={[
        { href: '/vs', anchor: 'compare dumpster rental software' },
        { href: '/pricing', anchor: 'RollOS pricing' },
        { href: '/features', anchor: 'what RollOS does' },
      ]}
    />
  );
}
