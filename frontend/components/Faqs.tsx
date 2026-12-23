"use client";
import { ChevronDown } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React, { useState } from "react";

type Faq = {
  question: string;
  answer: string;
};

export default function Faqs() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-[80%]">
        <div className="grid grid-cols-2 gap-10">
          <FaqAccordion />
        </div>
      </div>
    </div>
  );
}

function FaqAccordion() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="rounded-[64px] bg-[#F5F3F8] shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] p-10 text-black max-w-100 space-y-2">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <h3 className="text-2xl font-bold font-fredoka">Is This Free?</h3>

        <HugeiconsIcon icon={ChevronDown} size={34} strokeWidth={1.5} />
      </div>
      {isOpen && <p>Yes it is, hack club give you everything for free</p>}
    </div>
  );
}
