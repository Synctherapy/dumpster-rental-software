import { FaqAnswerPage } from '@/components/faq-answer';

const QUESTION = 'Which software providers offer digital waste tracking software?';
const SLUG = 'which-software-providers-offer-digital-waste-tracking-software';

export const metadata = {
  title: QUESTION,
  description:
    'Digital waste tracking means knowing where every container is and what it weighed. RollOS, iCANS, Docket and ServiceCore compared.',
  alternates: {
    canonical: `https://rolloffdumpstersoftware.com/faq/${SLUG}`,
  },
};

const BODY =
  'Digital waste tracking software records where every container is and what it weighed, without paper tickets or phone calls. For roll-off haulers, the providers worth comparing are the ones built around containers and scale tickets. RollOS tracks each container from yard to job site to pickup, and the driver photographs the landfill scale ticket so overage tonnage is calculated and charged to the card on file. It runs on every plan, starting at $0 a month. iCANS offers dispatch and tracking at $99 to $159 a month. Docket and ServiceCore include tracking inside larger, quote-only platforms. A general GPS tracker will not tell you whether a bin is sitting unbilled on a driveway, so ask any provider to show you the scale-ticket workflow first.';

export default function Page() {
  return (
    <FaqAnswerPage
      question={QUESTION}
      slug={SLUG}
      body={BODY}
      seeAlso={[
        { href: '/features/tonnage-billing', anchor: 'scale-ticket billing' },
        { href: '/features', anchor: 'container tracking' },
        { href: '/vs/curbwaste', anchor: 'CurbWaste comparison' },
      ]}
    />
  );
}
