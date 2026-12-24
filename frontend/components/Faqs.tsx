"use client";
import FaqAccordion, { Faq } from "./FaqAccordion";

const faq: Faq[] = [
  {
    q: "What is this?",
    a: "This is a You  Ship, We Ship program where you build a project, ship it and we send you Lego sets or Funko Pops.",
  },
  {
    q: "Is this really free?",
    a: "100% free, Hack Club is a a 501(c) nonprofit charity whose mission is to create the next generations of builders.",
  },
  {
    q: "Who can join?",
    a: "Any teenager aged 13 to 18 on planet earth.",
  },
  {
    q: "I'm a beginner, Can I still take part?",
    a: "Yes, you can start with a small project, learn as you build and ask for help on Slack.",
  },
  {
    q: "How do I track my hours?",
    a: "Use Hackatime, It records the time you spend coding in your editor",
  },
  {
    q: "Can I use AI?",
    a: "You can use AI to learn and debug, but don't rely on it to build your project.",
  },
];

export default function Faqs() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-[80%]">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 justify-center gap-10">
          {faq.map((faq, idx) => (
            <FaqAccordion key={idx} faq={faq} />
          ))}
        </div>
      </div>
    </div>
  );
}
