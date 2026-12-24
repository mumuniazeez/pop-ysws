import { ChevronDown,  } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";


export type Faq = {
  q: string;
  a: string;
};

export default function FaqAccordion({ faq }: { faq: Faq }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="rounded-[64px] bg-[#F5F3F8] shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] p-10 text-black md:max-w-100 w-full space-y-2 h-fit">
      <button
        type="button"
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between text-left cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <h3 className="text-2xl font-bold font-fredoka">{faq.q}</h3>

        <HugeiconsIcon
          icon={ChevronDown}
          size={34}
          strokeWidth={1.5}
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="pt-2">{faq.a}</p>
        </div>
      </div>
    </div>
  );
}