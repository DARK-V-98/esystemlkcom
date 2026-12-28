"use client";

import { PolicyLayout, PolicySection, PolicyList } from "@/components/home/PolicyLayout";
import { EXTRA_COSTS } from "@/data/pricing";

const link = "text-neon font-semibold";

export default function TermsPage() {
  return (
    <PolicyLayout title="Terms & Conditions" lastUpdated="December 28, 2026">
      <PolicySection title="1. About these terms">
        <p>
          These terms apply when you use <strong>www.esystemlk.com</strong> or buy services from
          ESYSTEMLK (“we”, “us”, “our”), working remotely from Sri Lanka. We provide websites, custom
          software, web and mobile apps, game development, design, hosting and maintenance. By placing
          an order you agree to these terms and to your written quotation. If the two differ, the
          quotation applies.
        </p>
      </PolicySection>

      <PolicySection title="2. Using our website">
        <PolicyList
          items={[
            "You must be at least 18 years old to buy from us.",
            "Please give accurate and current information when you contact us or place an order.",
            "Do not use our website or free tools for anything unlawful, or try to disrupt or break into them.",
            "Keep any passwords we give you private, and tell us quickly if you think someone else has them.",
          ]}
        />
      </PolicySection>

      <PolicySection title="3. Quotations and prices">
        <PolicyList
          items={[
            "Prices on our website are starting prices. Your final price depends on what your project needs and is confirmed in a written quotation before work begins.",
            "Prices are in Sri Lankan Rupees (LKR). Where a US dollar price is shown, it is for clients outside Sri Lanka.",
            "A quotation stays valid for the period stated on it. Website prices can change, but a quotation you have accepted does not.",
            "Package prices cover design and development only. The items below are charged separately if your project needs them. Basic security patches stay free as part of lifetime maintenance.",
          ]}
        />
        {/* Same list as the pricing page, so the two can never disagree. */}
        {EXTRA_COSTS.map((g) => (
          <div key={g.title}>
            <h3 className="font-semibold text-foreground">{g.title}</h3>
            <PolicyList items={g.items.map((x) => `${x.name}: ${x.note}`)} />
          </div>
        ))}
      </PolicySection>

      <PolicySection title="4. Orders and payments">
        <PolicyList
          items={[
            "Your order is confirmed when you accept the quotation and we receive the advance payment stated in it. The balance is due at the agreed milestones or before final handover.",
            "You can pay by bank transfer or, where offered, by card online.",
            <>
              Online card payments are handled by a separate payment provider over an SSL/TLS encrypted
              connection. The provider’s name is always shown before you pay. We never collect or store your card number, CVV/CVC,
              expiry date, PIN or OTP. Our{" "}
              <a href="/privacy-policy#payments" className={link}>
                Privacy Policy
              </a>{" "}
              explains this in more detail.
            </>,
            "If a payment is late, we may pause work until it arrives and move the delivery date.",
            "We may refuse or cancel an order if a price is clearly wrong or we suspect fraud. Any payment for work not delivered is refunded.",
          ]}
        />
      </PolicySection>

      <PolicySection title="5. Monthly and yearly services">
        <PolicyList
          items={[
            "Hosting, maintenance plans and similar services are billed for the period stated in your quotation or invoice.",
            "We will not charge your card automatically unless you first agree in writing to the amount, how often it is charged and for how long.",
            "You can cancel at any time by emailing info@esystemlk.com. The service continues until the end of the period you have paid for.",
            "Timed MIRRA licences do not renew by themselves. You choose whether to buy again.",
          ]}
        />
      </PolicySection>

      <PolicySection id="delivery" title="6. Delivery">
        <PolicyList
          items={[
            "Everything we sell is delivered digitally: a live website or system, a download link, an app store release, a licence key or files sent by email. We do not ship physical goods, so there are no shipping charges.",
            "Typical websites take 2–4 weeks and larger systems 6–10 weeks. App and game timelines depend on the scope. Your quotation gives the estimate for your project.",
            "Licence keys for paid software appear on your order page after payment is confirmed. For bank transfers, this is after we have checked your slip.",
            "Delivery dates depend on receiving your content, feedback and approvals on time. We will tell you if a date needs to change.",
            "App stores and other platforms decide for themselves when to approve an app or game, so we cannot promise their approval or timing.",
            "We deliver to clients in Sri Lanka and other countries, except where the law does not allow it.",
          ]}
        />
      </PolicySection>

      <PolicySection title="7. Approval and revisions">
        <PolicyList
          items={[
            "You approve the design before development begins.",
            "The number of later revision rounds is stated in your quotation. Extra rounds or new features are quoted separately.",
            "We tell you by email or WhatsApp when each delivery is ready. Please approve it or send your changes within 7 days. If we hear nothing, we will send a reminder, and the delivery counts as accepted 7 days after that.",
          ]}
        />
      </PolicySection>

      <PolicySection title="8. Maintenance and support">
        <PolicyList
          items={[
            "Our packages include free lifetime maintenance covering bug fixes, security patches, small content updates and uptime monitoring, for as long as you remain our client.",
            "New features and major changes outside the original scope are quoted separately.",
            "Hosting and domains we manage for you can be transferred to you whenever you ask.",
          ]}
        />
      </PolicySection>

      <PolicySection title="9. Cancellations and refunds">
        <p>
          Our{" "}
          <a href="/refund-policy" className={link}>
            Refund & Cancellation Policy
          </a>{" "}
          explains how to cancel, when you can get a refund and how long it takes. It is part of these
          terms.
        </p>
      </PolicySection>

      <PolicySection title="10. Who owns the work">
        <PolicyList
          items={[
            "Once you have paid in full, the final work made specially for you belongs to you, unless we agree otherwise in writing.",
            "Open-source code, game engines, fonts, stock images and other third-party items stay under their own licences.",
            "We may keep and reuse our general tools and code that are not specific to your project.",
            "We may show finished work in our portfolio unless you ask us not to.",
            "The text, images, logos and software on our website belong to ESYSTEMLK or its licensors. Our own software products, such as Kinolayer, Kinotill and MIRRA, are licensed to you, not sold.",
          ]}
        />
      </PolicySection>

      <PolicySection title="11. Your responsibilities">
        <PolicyList
          items={[
            "You confirm that you have the right to use the content, images and other materials you give us.",
            "You are responsible for running your business, website, app or game lawfully.",
            "Please keep your own copies of important files and data.",
          ]}
        />
      </PolicySection>

      <PolicySection title="12. Limits on our responsibility">
        <PolicyList
          items={[
            "We are not responsible for indirect losses, such as lost profit or lost business.",
            "Our total responsibility for any claim is limited to the amount you paid for the service it relates to.",
            "We are not responsible for downtime, delays or data loss caused by third-party providers or events outside our reasonable control.",
            "Nothing in these terms limits a right or responsibility that the law does not allow us to limit.",
          ]}
        />
      </PolicySection>

      <PolicySection title="13. Law and disputes">
        <p>
          Please contact us first if you have a problem, so we can try to put it right. These terms
          follow the laws of Sri Lanka, and any dispute we cannot settle together goes to the courts of
          Sri Lanka.
        </p>
      </PolicySection>

      <PolicySection title="14. Changes to these terms">
        <p>
          We may update these terms and will post the new version here with a new “last updated” date.
          An order is covered by the terms in place on the day you placed it.
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
