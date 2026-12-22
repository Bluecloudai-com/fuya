import Image from "next/image";
import WaitlistForm from "./waitlist-form";

const benefits = [
  {
    number: "01",
    title: "Know your profit per animal",
    description:
      "Track costs and sales as they happen, and build the records buyers and lenders want to see.",
  },
  {
    number: "02",
    title: "Make every bag of feed count",
    description:
      "Get a feeding plan for your animals, checked by a trained animal technician before you act.",
  },
  {
    number: "03",
    title: "Get the right help, sooner",
    description:
      "Find and book animal health technicians and vets, and order feed and medicine in one place.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="FUYA home">
          <Image
            src="/fuya_colour.png"
            alt="FUYA"
            width={184}
            height={58}
            priority
          />
        </a>
        <span className="topbar-note">Built for the business of farming</span>
        <a className="topbar-link" href="#join">
          Get early access <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> FARM UTILITY &amp; YIELD ADVISOR</p>
          <h1 id="hero-title">
            Your farm.
            <br />
            Your numbers.
            <br />
            <span>Your next move.</span>
          </h1>
          <p className="hero-lede">
            The money and feed advisor for livestock farmers.
          </p>
          <p className="hero-description">
            Know what you&apos;re making. Know what it&apos;s costing you. Know
            what to do next.
          </p>
          <div className="livestock-line" aria-label="For cattle, goats and sheep">
            <span>Cattle</span>
            <i />
            <span>Goats</span>
            <i />
            <span>Sheep</span>
          </div>
        </div>

        <aside className="signup-panel" id="join">
          <div className="panel-topline">
            <span>EARLY ACCESS</span>
            <span className="panel-mark" aria-hidden="true">F</span>
          </div>
          <h2>Grow with FUYA.</h2>
          <p className="panel-description">
            Free to start. Join the list and be one of the first farmers in.
          </p>
          <WaitlistForm />
          <p className="privacy-note">
            Your details stay with FUYA. No spam, just useful farm updates.
          </p>
        </aside>
      </section>

      <section className="details" aria-labelledby="details-title">
        <div className="details-intro">
          <p className="eyebrow eyebrow-dark">MADE FOR YOUR FARM</p>
          <h2 id="details-title">Clear answers, from everyday records.</h2>
          <p>
            FUYA turns the records you already keep into practical guidance
            for emerging farmers, co-ops and semi-commercial farms growing
            into full business.
          </p>
          <p className="advisor-note">
            Think of it as a financial advisor for your farm, in your pocket.
          </p>
        </div>
        <div className="benefit-list">
          {benefits.map((benefit) => (
            <article className="benefit" key={benefit.number}>
              <span className="benefit-number">{benefit.number}</span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
              <span className="benefit-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <Image src="/fuya_colour.png" alt="FUYA" width={92} height={29} />
        <span>Farm Utility and Yield Advisor</span>
        <span>Built by CIYA Technologies</span>
      </footer>
    </main>
  );
}