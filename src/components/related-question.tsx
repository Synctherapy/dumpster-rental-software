import Link from 'next/link';
import { HelpCircle } from 'lucide-react';

export interface RelatedLink {
  href: string;
  text: string;
}

/**
 * Inbound link block pointing established pages at the /faq/ answers and the
 * roll-off fleet software guide. Keeps the cornerstone link targets in one
 * place so anchors stay exactly as specified.
 */
export function RelatedQuestion({ links }: { links: RelatedLink[] }) {
  return (
    <div className="max-w-5xl mx-auto px-6 pb-12">
      <div className="p-5 rounded-xl bg-[#f4f7f1] border border-[#dde4d4]">
        <div className="flex items-center gap-2 text-[11px] font-bold text-[#577242] uppercase tracking-wider mb-3">
          <HelpCircle size={14} />
          <span>{links.length > 1 ? 'Related questions' : 'Related question'}</span>
        </div>
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-semibold text-[#1f2d26] underline hover:text-[#ea580c]"
              >
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
