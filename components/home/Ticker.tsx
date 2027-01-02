import Marquee from "@/components/Marquee";

const phrases = [
  "Verified doctors",
  "Choose your own time slot",
  "No double booking",
  "Pay after your consultation",
  "Secure card payments",
  "AI helper to pick the right specialty",
];

export default function Ticker() {
  return (
    <div className="bg-coral py-3 text-white">
      <Marquee duration={38}>
        {phrases.map((p) => (
          <span key={p} className="whitespace-nowrap pr-10 text-lg font-semibold">
            {p} <span className="pl-10">✚</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}