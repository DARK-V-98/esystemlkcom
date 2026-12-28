/* eslint-disable no-irregular-whitespace -- the wide spaces are part of the design */
import { Logo } from "@/components/logo/Logo";
import { Tool } from "./tools";
import { HomeScripts } from "./scripts";

// Markup of the ESYSTEMLK homepage. Behaviour lives in public/home/*.js, styles in public/home/*.css.
const glyphs: Record<string, string> = {
  E: "M68 6H5V56H68M5 31H56",
  S: "M68 6H18C0 6 0 31 18 31H53C72 31 72 56 53 56H3",
  Y: "M2 4L35 33L68 4M35 33V60",
  T: "M0 6H70M35 6V60",
  M: "M4 60V6L37 41L70 6V60",
  L: "M5 2V56H68",
  K: "M6 2V60M68 3L31 31L68 59M5 31H31",
};

export default function HomePage() {
  return (
    <>
      <link rel="preload" as="image" href="/home/rim.svg" />
      <svg style={{ position: "absolute", width: 0, height: 0 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <symbol id="arrow" viewBox="0 0 24 24">
            <path d="M4 12H20M13 5L20 12L13 19" />
          </symbol>
          <symbol id="code" viewBox="0 0 24 24">
            <path d="M6 7L1 12L6 17M18 7L23 12L18 17M15 3L9 21" />
          </symbol>
          <symbol id="mobile" viewBox="0 0 24 24">
            <rect x="5" y="1.5" width={14} height={21} rx="3" />
            <path d="M11 19H13" />
          </symbol>
          <symbol id="ads" viewBox="0 0 24 24">
            <path d="M3 9H8L19 3V19L8 14H3Q1 12 3 9ZM8 9V14M5 14L7 21H11L9 15M22 10V12" />
          </symbol>
        </defs>
      </svg>
      <header>
        <div className="wrap">
          <a className="brand" href="#home">
            <Logo />
            ESYSTEM<span>LK</span>
          </a>
          <nav id="nav">
            <a href="#services">Services</a>
            <a href="#universe">Universe</a>
            <a href="#journey">Process</a>
            <a href="#systems">Products</a>
            <a href="/pricing">Pricing</a>
            <a href="#quote">Quote</a>
            <a href="#portfolio">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="/login">Sign in</a>
          </nav>
          <select id="locale" aria-label="Language">
            <option value="en">EN</option>
            <option value="si">සිංහල</option>
            <option value="ta">தமிழ்</option>
          </select>{" "}
          <button className="talk" data-contact="">
            {"Start a project "}
            <svg className="up">
              <use href="#arrow" />
            </svg>
          </button>{" "}
          <button id="menu" aria-label="Toggle navigation" aria-expanded="false">
            ☰
          </button>
        </div>
        <div className="reading" aria-hidden="true" />
      </header>
      <main>
        <div className="hero front" id="home">
          <div className="sky" aria-hidden="true">
            <div className="eclipse">
              <div className="corona" />
              <div className="disk" />
              <div className="flare" />
              <div className="reflections">
                <div className="echo" />
                <div className="echo small" />
              </div>
            </div>
          </div>
          <h1 aria-label="ESYSTEMLK">
            <svg id="wordmark" viewBox="0 0 1120 62" aria-hidden="true">
              {Array.from("ESYSTEMLK", (letter, i) => (
                <g key={i} transform={`translate(${i * 131} 0)`}>
                  <path d={glyphs[letter]} />
                </g>
              ))}
            </svg>
          </h1>
          <div className="intro">
            <p>We build websites, apps and software for everyday work.</p>
            <a className="btn" href="#portfolio">
              {"See our work "}
              <svg>
                <use href="#arrow" />
              </svg>
            </a>{" "}
            <a className="idea" href="#quote">
              Tell us your idea
            </a>
            <small>Working remotely from Sri Lanka for clients in the USA, UK, Australia, Dubai, India and Europe</small>
          </div>
          <label className="quality">
            <span>Motion</span>
            <select id="quality" aria-label="Animation quality">
              <option value="auto">Automatic</option>
              <option value="full">Full</option>
              <option value="balanced">Balanced</option>
              <option value="eco">Eco</option>
              <option value="off">Off</option>
            </select>
          </label>
          <button id="pause" aria-label="Pause motion">
            <svg viewBox="0 0 24 24">
              <path d="M9 6V18M15 6V18" />
            </svg>
          </button>
        </div>
        <section id="services" className="chapter">
          <div className="wrap">
            <div className="script-copy">
              <div className="label">
                <i aria-hidden="true" className="pack software" />
                01 / 04　 Custom software
              </div>
              <h2>
                Your business.
                <br />
                <em>One system.</em>
              </h2>
              <p>
                Ring up a sale and see what’s left on the shelf. Your stock and sales report update
                together.
              </p>
              <a className="try" href="#playground" data-demo="Counter">
                Try a sale ↗
              </a>{" "}
              <button data-service="0">
                {"Explore software "}
                <svg className="up">
                  <use href="#arrow" />
                </svg>
              </button>{" "}
              <button className="more" id="extras">
                More services +
              </button>
            </div>
            <div className="artboard" aria-hidden="true">
              <div className="console">
                <div className="window-head">
                  <i />
                  <i />
                  <i />
                  <b>ESYSTEMLK</b>
                </div>
                <div className="chart-title">
                  {"Sales overview "}
                  <span>↗</span>
                </div>
                <div className="plot trace">
                  <div className="bars" />
                </div>
                <div className="legend">Mon　 Tue　 Wed　 Thu　 Fri　 Sat　 Sun</div>
              </div>
              <div className="base" />
            </div>
          </div>
        </section>
        <section id="apps" className="chapter">
          <div className="wrap">
            <div className="script-copy">
              <div className="label">
                <i aria-hidden="true" className="pack android" />
                02 / 04　 Android apps
              </div>
              <h2>
                One tap.
                <br />
                <em>All set.</em>
              </h2>
              <p>
                Let customers pick a time, book a visit and change their plans from their Android
                phone.
              </p>
              <a className="try" href="#playground" data-demo="Appointments">
                Book a visit ↗
              </a>{" "}
              <button data-service="1">
                {"Explore Android "}
                <svg className="up">
                  <use href="#arrow" />
                </svg>
              </button>
            </div>
            <div className="artboard" aria-hidden="true">
              <div className="device">
                <div className="notch" />
                <div className="device-head">
                  {"ESYSTEMLK "}
                  <b>●</b>
                </div>
                <p>Book a visit</p>
                <div className="mini-orbit">
                  <div>
                    <div className="trace" />
                  </div>
                </div>
                <strong>Booking confirmed</strong>
                <small>Wednesday · 10:30 AM</small>
              </div>
            </div>
          </div>
        </section>
        <section id="ios" className="chapter">
          <div className="wrap">
            <div className="script-copy">
              <div className="label">
                <i aria-hidden="true" className="pack ios" />
                03 / 04　 iOS apps
              </div>
              <h2>
                Every order.
                <br />
                <em>In sight.</em>
              </h2>
              <p>Show iPhone customers when their order leaves the shop and when to expect it.</p>
              <a className="try" href="#playground" data-demo="Store">
                Track an order ↗
              </a>{" "}
              <button data-service="2">
                {"Explore iOS "}
                <svg className="up">
                  <use href="#arrow" />
                </svg>
              </button>
            </div>
            <div className="artboard" aria-hidden="true">
              <div className="device">
                <div className="notch" />
                <div className="device-head">
                  {"My orders "}
                  <b>•••</b>
                </div>
                <div className="map">
                  <div className="trace" />
                </div>
                <strong>Out for delivery</strong>
                <small>Arriving in 12 minutes</small>
                <div className="meter" />
              </div>
            </div>
          </div>
        </section>
        <section id="marketing" className="chapter">
          <div className="wrap">
            <div className="script-copy">
              <div className="label">
                <i aria-hidden="true" className="pack marketing" />
                04 / 04　 Digital marketing
              </div>
              <h2>
                {"Get seen. "}
                <em>Get inquiries.</em>
              </h2>
              <p>Find out which ads lead to enquiries and how much each one costs.</p>
              <a className="try" href="#playground" data-demo="Campaigns">
                Try a budget ↗
              </a>{" "}
              <button data-service="3">
                {"Explore marketing "}
                <svg className="up">
                  <use href="#arrow" />
                </svg>
              </button>
            </div>
            <div className="artboard" aria-hidden="true">
              <div className="trace">
                <div className="bars" />
              </div>
              <div className="lead-note">✦　New inquiry</div>
            </div>
          </div>
        </section>
        <section id="universe">
          <div className="wrap cosmos">
            <div className="star-copy">
              <div className="label">Technology universe</div>
              <h2>
                Our stack<em>in orbit.</em>
              </h2>
              <div className="chosen-tech" aria-live="polite">
                <div className="tech-name">
                  <img alt="" />
                  <strong>Next.js</strong>
                </div>
                <p />
              </div>
              <select id="techList" aria-label="Choose a technology" />
              <div className="tools-nav">
                <button id="prevTech" aria-label="Previous technology">
                  ←
                </button>
                <span id="techCount" />
                <button id="nextTech" aria-label="Next technology">
                  →
                </button>
                <button id="orbitPlay" aria-label="Pause orbit">
                  Ⅱ
                </button>
              </div>
            </div>
            <div className="space">
              <div id="solar" role="group" aria-label="Technologies" />
              <small>Drag to rotate · Select a planet to explore</small>
            </div>
          </div>
        </section>
        <section id="journey">
          <div className="wrap">
            <div className="label">How we work</div>
            <h2>
              From idea to launch<span>.</span>
            </h2>
            <div className="pathway" />
            <div id="stepText" aria-live="polite" />
            <button id="stepNext">Next step →</button>
          </div>
        </section>
        <section id="systems">
          <div className="wrap">
            <div className="planet" aria-hidden="true" />
            <h2>
              Our Products<span>.</span>
            </h2>
            <div className="products">
              <a className="product" href="/kinolayer">
                <img src="/kinolayer/aurora.webp" alt="" width={1280} height={720} loading="lazy" />
                <div>
                  <h3>Kinolayer</h3>
                  <p className="product-kind">Free app for Windows 10 and 11</p>
                  <p>Live wallpapers that freeze and free their memory while you play games.</p>
                  <span className="btn">See Kinolayer</span>
                </div>
              </a>
              <a className="product" href="/kinotill">
                <img
                  src="/kinotill/bill-en.webp"
                  alt=""
                  width={2208}
                  height={1442}
                  loading="lazy"
                />
                <div>
                  <h3>Kinotill</h3>
                  <p className="product-kind">Free app for Windows 10 and 11</p>
                  <p>Billing, customer credit and stock for small shops. Works without internet.</p>
                  <span className="btn">See Kinotill</span>
                </div>
              </a>
            </div>
          </div>
        </section>
        <section id="playground" aria-label="Software playground" data-studio="">
          <Tool name="Playground" />
        </section>
        <section id="work">
          <div className="wrap case-layout">
            <div className="case-copy">
              <div className="label">Client portfolio</div>
              <div id="caseInfo" aria-live="polite" />
              <div className="tools-nav">
                <button id="casePrev" aria-label="Previous project">
                  ←
                </button>
                <span id="caseNumber" />
                <button id="caseNext" aria-label="Next project">
                  →
                </button>
              </div>
              <a href="#portfolio" className="visit">
                Full portfolio ↗
              </a>
            </div>
            <div className="sample">
              <div className="window-head">
                <i />
                <i />
                <i />
                <b id="siteName" />
              </div>
              <div id="caseDemo" />
              <a id="liveSite" className="btn" target="_blank" rel="noopener">
                Visit website ↗
              </a>
            </div>
          </div>
        </section>
        <section id="portfolio" aria-label="Project portfolio" data-studio="">
          <Tool name="Portfolio" />
        </section>
        <section id="quote" aria-label="Quotation builder" data-studio="">
          <Tool name="Quote" />
        </section>
        <section id="about">
          <div className="wrap">
            <div className="story">
              <div className="label">About ESYSTEMLK</div>
              <h2>
                Meet ESYSTEMLK<span>.</span>
              </h2>
              <p>
                We’re a remote team of developers, designers and marketers in Sri Lanka. Since 2018,
                we’ve worked with more than 25 businesses here and overseas. Your first conversation
                with us is free, and we’re here to help after launch.
              </p>
              <button data-contact="">
                {"Let's Talk "}
                <svg className="up">
                  <use href="#arrow" />
                </svg>
              </button>
            </div>
            <div className="network">
              <canvas
                id="globe"
                width={800}
                height={800}
                tabIndex={0}
                role="img"
                aria-label="Interactive world globe. Drag or use the left and right arrow keys to rotate."
              />
              <div className="stat">
                <strong>25+</strong>
                {" businesses served"}
              </div>
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="wrap">
            <div className="label">Contact ESYSTEMLK</div>
            <h2>
              Get in touch<span>.</span>
            </h2>
            <button data-contact="">
              {"Start a project "}
              <svg className="up">
                <use href="#arrow" />
              </svg>
            </button>
            <div className="questions">
              <details>
                <summary>How much will it cost?</summary>
                <p>
                  Compare our <a href="/pricing">packages</a> or{" "}
                  <a href="#quote">build an estimate</a> in rupees or US dollars. If you need
                  something custom, tell us how it should work.
                </p>
              </details>
              <details>
                <summary>Can we start with my current website?</summary>
                <p>
                  Send us the link and one thing you’d like to change. That gives us a starting
                  point for your free consultation.
                </p>
              </details>
              <details>
                <summary>What happens after launch?</summary>
                <p>
                  We’ll show your team how to use the software. Ask us about ongoing support if
                  you’d like help with updates.
                </p>
              </details>
            </div>
            <div className="contacts">
              <div>
                <strong>Call or email</strong>
                <a href="tel:+94765711396">+94 76 571 1396</a>
                <a href="tel:+94775811396">+94 77 581 1396</a>
                <a href="tel:+94706711396">+94 70 671 1396</a>
                <a href="mailto:info@esystemlk.com">info@esystemlk.com</a>
              </div>
              <div>
                <strong>WhatsApp</strong>
                <a href="https://wa.me/94765711396">+94 76 571 1396</a>
                <a href="https://wa.me/94775811396">+94 77 581 1396</a>
              </div>
              <div>
                <strong>Follow us</strong>
                <a href="https://www.facebook.com/esystemlk/">Facebook</a>
                <a href="https://www.instagram.com/esystemlk.dev/">Instagram</a>
              </div>
            </div>
            <footer>
              {"© ESYSTEMLK "}
              <span className="legal">
                <a href="/privacy-policy">Privacy</a>
                <a href="/terms">Terms</a>
                <a href="/refund-policy">Refunds</a>
              </span>
              <a href="#home">Back to top ↑</a>
            </footer>
          </div>
        </section>
      </main>
      <svg id="thread" aria-hidden="true">
        <path />
      </svg>
      <dialog>
        <button className="close" aria-label="Close">
          ×
        </button>
        <div id="detail" />
      </dialog>
      <dialog id="techFocus" aria-labelledby="focusName">
        <div className="veil" />
        <div className="focus-layout">
          <div className="focus-world" aria-hidden="true">
            <img alt="" />
          </div>
          <div className="focus-info">
            <div className="label" id="focusLabel" />
            <h2 id="focusName" />
            <p id="focusIntro" />
            <a className="try" id="techDemo" href="#playground">
              Try a demo ↗
            </a>
            <h3 id="buildLabel" />
            <ul id="buildList" />
            <button id="goBack" autoFocus />
          </div>
        </div>
      </dialog>{" "}
      <HomeScripts />
    </>
  );
}
