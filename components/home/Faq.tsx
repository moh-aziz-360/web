import { Accordion } from "@/components/ui/Accordion";

const faqItems = [
  {
    question: "How much does a project cost?",
    answer:
      "Pricing depends on scope. Indicative starting estimates are listed on the Services page and are subject to written scope.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines vary by complexity. A focused website can take a few weeks; larger platforms take longer. We agree a timeline during planning.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You own the final deliverable and source code on handover, as agreed in scope.",
  },
  {
    question: "How are payments structured?",
    answer:
      "Payments are milestone-based and agreed in writing before work begins.",
  },
  {
    question: "Do you offer maintenance?",
    answer:
      "Yes. Three maintenance plans are available with clear scope notes on the Services page.",
  },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-bold text-off-white sm:text-3xl">
        Frequently Asked Questions
      </h2>
      <div className="mt-6">
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}