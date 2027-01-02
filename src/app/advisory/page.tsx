import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import View from "@/views/AdvisoryView";

export const metadata: Metadata = withSeo({
  title: { absolute: 'Personal Advisory From Lurnable: Polymaths, UCP & UEP' },
  description: 'Online advisory programmes with an experienced advisor alongside your child: Polymaths (ages 12+), UCP (ages 13+) and UEP (ages 15+). Prices shown up front.',
  alternates: { canonical: 'https://lurnable.app/advisory' },
});

const LD = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: [
    ["Which programme is right for my child?", "It depends on the moment. Polymaths (from 12) is for exploring many subjects and industries. UCP (from 13) is for choosing careers, subjects and courses with evidence. UEP (from 15) is for building an application around what your child genuinely cares about. The free consultation helps you choose."],
    ["Do you take commissions from universities?", "No. We take no commissions or referral fees from universities, ever. Our advisors work for your child."],
    ["Can we join from outside the UK?", "Yes. Every programme runs online, and we work with families across the UK, India, the UAE and beyond."],
    ["Do you guarantee a university place?", "No one honestly can. We guide the decision and the application; every offer is the student's own achievement."],
    ["Is the consultation free?", "Yes. The consultation is free; the programmes are paid, and you see the fee in your Proposal & Invoice before anything starts."],
    ["Will you write my child's personal statement or applications?", "No. We coach, we never write. Your child's applications and projects stay their own work."],
  ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD).replace(/</g, "\\u003c") }} />
      <View />
    </>
  );
}
