import Image from "next/image";
import Link from "next/link";
import { HowItWorksSteps } from "@/components/HowItWorksSteps";
import Faqs from "@/components/Faqs";

export default function Home() {
  return (
    <div>
      <main>
        <section className="md:flex items-center justify-between px-10 py-10 gap-y-20 md:px-30 md:py-30 relative">
          <div className="space-y-5 z-300">
            <Image src={"/pop-logo.svg"} alt="Logo" width={500} height={500} />
            <div>
              <h1 className="text-5xl font-fredoka font-bold">
                Build a pop culture project
                <br />
                <span className="bg-[linear-gradient(180deg,#FFB4D7_0%,#FF80BC_48%,#F44F9C_100%)] bg-clip-text text-transparent drop-shadow-[0px_0.955466px_1.14656px_rgba(129,19,67,0.61)]">
                  Get Funko Pops and Lego
                </span>
              </h1>
            </div>
            <div className="flex items-center flex-wrap gap-3">
              <Link href={"https://hackclub.rsvp/pop"} target="_blank">
                <button className="flex flex-none cursor-pointer text-white font-bold items-center justify-center gap-2 rounded-full border-[3px] border-black bg-secondary px-5.5 py-3.5 shadow-[5px_5px_0px_#6B3FA0] transition-all duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#FF6BAE] hover:shadow-[8px_8px_0px_#6B3FA0] active:translate-x-0.75 active:translate-y-0.75 active:shadow-[2px_2px_0px_#6B3FA0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
                  Join the waitlist
                </button>
              </Link>
              <Link
                href={
                  "https://hackclub.enterprise.slack.com/archives/C0BK11S194J"
                }
                target="_blank"
                className="font-fredoka font-bold text-3xl transition-all underline hover:decoration-wavy underline-offset-9"
              >
                Join #pop on Slack
              </Link>
            </div>
            <p>
              By{" "}
              <Link
                href={
                  "https://hackclub.enterprise.slack.com/archives/D0C7AH4EUA3"
                }
                target="_blank"
                className="transition-all underline hover:decoration-wavy underline-offset-3"
              >
                @Clutch
              </Link>{" "}
              and{" "}
              <Link
                href={
                  "https://hackclub.enterprise.slack.com/archives/D0AE3G9AZBL"
                }
                target="_blank"
                className="transition-all underline hover:decoration-wavy underline-offset-3"
              >
                @AzCodes
              </Link>{" "}
              for{" "}
              <Link
                href={"https://hackclub.com"}
                target="_blank"
                className="transition-all underline hover:decoration-wavy underline-offset-3"
              >
                Hack Club
              </Link>
            </p>
          </div>
          <div className="z-90">
            <Image
              src={"/funko-pops.png"}
              alt="effect-bg"
              width={700}
              height={50}
              loading="eager"
            />
          </div>
          <div className="absolute right-0 top-0 hidden md:block">
            <Image
              src={"/effect-bg-1.svg"}
              alt="effect-bg"
              width={1000}
              height={50}
              className="w-auto h-auto"
              draggable="false"
            />
          </div>
        </section>
        <section className="how-it-works-sectin py-10">
          <h1 className="text-6xl font-fredoka font-bold text-center mb-10">
            How It Works
          </h1>

          <HowItWorksSteps />
        </section>
        <section className="py-10">
          <h1 className="text-6xl font-fredoka font-bold text-center mb-10">
            Frequently Asked Questions
          </h1>

          <Faqs />
        </section>

        <section className="py-10 flex flex-col justify-center items-center gap-10">
          <h1 className="text-6xl font-bold font-fredoka text-center">
            What are you waiting for?
          </h1>
          <Link href={"https://hackclub.rsvp/pop"} target="_blank">
            <button className="flex flex-none cursor-pointer text-white font-bold items-center justify-center gap-2 rounded-full border-[3px] border-black bg-secondary px-5.5 py-3.5 shadow-[5px_5px_0px_#6B3FA0] transition-all duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#FF6BAE] hover:shadow-[8px_8px_0px_#6B3FA0] active:translate-x-0.75 active:translate-y-0.75 active:shadow-[2px_2px_0px_#6B3FA0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
              Join the waitlist
            </button>
          </Link>
        </section>
      </main>
      <Image
        src={"/effect-bg-2.svg"}
        alt="effect"
        width={5}
        height={300}
        className="w-full"
      />
      <footer className="bg-secondary py-10 flex justify-center">
        <div className="w-[80%] flex items-center justify-between flex-wrap gap-5">
          <Link
            href={"https://hackclub.com"}
            target="_blank"
            className="font-fredoka font-bold text-3xl transition-all underline hover:decoration-wavy underline-offset-9"
          >
            Hack Club
          </Link>
          <Link
            href={"https://hackclub.com/privacy-and-terms"}
            target="_blank"
            className="font-fredoka font-bold text-3xl transition-all underline hover:decoration-wavy underline-offset-9"
          >
            Privacy & Terms
          </Link>
          <Link
            href={"https://security.hackclub.com/"}
            target="_blank"
            className="font-fredoka font-bold text-3xl transition-all underline hover:decoration-wavy underline-offset-9"
          >
            Security Bounty
          </Link>
          <Link
            href={"https://forms.hackclub.com/bounty"}
            target="_blank"
            className="font-fredoka font-bold text-3xl transition-all underline hover:decoration-wavy underline-offset-9"
          >
            Fulfillment Bounty
          </Link>
        </div>
      </footer>
    </div>
  );
}
