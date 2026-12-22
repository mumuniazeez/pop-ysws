import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="flex items-center justify-between px-30 py-30 relative">
        <div className="space-y-5">
          <Image src={"/pop-logo.png"} alt="Logo" width={500} height={500} />
          <div>
            <h1 className="text-5xl font-fredoka font-bold">
              Build a pop culture project
              <br />
              <span className="bg-[linear-gradient(180deg,#FFB4D7_0%,#FF80BC_48%,#F44F9C_100%)] bg-clip-text text-transparent drop-shadow-[0px_0.955466px_1.14656px_rgba(129,19,67,0.61)]">
                Get Funko Pops and Lego
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex flex-none text-black font-bold items-center justify-center gap-2 rounded-full border-[3px] border-black bg-secondary px-5.5 py-3.5 shadow-[5px_5px_0px_#6B3FA0]">
              Join the waitlist
            </button>
            <Link
              href={"#"}
              className="font-fredoka font-bold text-3xl underline"
            >
              Join #pop on Slack
            </Link>
          </div>
        </div>
        <div className="z-90">
          <Image
            src={"/funko-pops.png"}
            alt="effect-bg"
            width={700}
            height={50}
          />
        </div>
        <div className="absolute right-0 top-0">
          <Image
            src={"/effect-bg-1.svg"}
            alt="effect-bg"
            width={1000}
            height={50}
            draggable="false"
          />
        </div>
      </section>
      <section className="how-it-works-section py-10">
        <h1 className="text-5xl font-fredoka font-bold text-center">
          How It Works
        </h1>
      </section>
    </main>
  );
}
