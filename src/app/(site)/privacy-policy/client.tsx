"use client";

import { PolicyLayout, PolicySection, PolicyList } from "@/components/home/PolicyLayout";

const link = "text-neon font-semibold";

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="December 28, 2026">
      <PolicySection title="1. About this policy">
        <p>
          This policy explains what personal information ESYSTEMLK (“we”, “us”, “our”) collects, why
          we collect it, who we share it with and the choices you have. It covers{" "}
          <strong>www.esystemlk.com</strong>, our client hub, our software products and the services
          we provide: websites, software, web and mobile apps, games, design, hosting and maintenance.
        </p>
        <p>
          We follow the principles of Sri Lanka’s Personal Data Protection Act, No. 9 of 2022, as
          amended (the “PDPA”). ESYSTEMLK decides how the information described here is used, which
          makes us its “controller” under the PDPA.
        </p>
      </PolicySection>

      <PolicySection title="2. What we collect and when">
        <PolicyList
          items={[
            <>
              <strong>When you contact us or ask for a quotation:</strong> your name, email address,
              phone number, business name and the details you give us about your project.
            </>,
            <>
              <strong>When you place an order:</strong> your name, contact and billing details, what
              you ordered, the amount, the payment status and the payment reference. If you pay by
              bank transfer, we also keep the payment slip you send.
            </>,
            <>
              <strong>During a project:</strong> the text, images, files, feedback and system access
              you give us so we can do the work.
            </>,
            <>
              <strong>When you use the client hub:</strong> your name, email address, sign-in details
              and project activity. If you sign in with Google, Google shares your name, email address
              and profile picture with us. We never see your Google password.
            </>,
            <>
              <strong>When you activate a paid software licence:</strong> the licence key, a device
              identifier and the activation dates, so the licence works on the right number of devices.
            </>,
            <>
              <strong>When you visit the website:</strong> technical records such as your IP address,
              browser type, pages requested and the time, kept by our hosting provider for security
              and troubleshooting.
            </>,
          ]}
        />
        <p>
          Our free browser tools work on your own device. Estimates you make on our quotation page
          stay in your browser until you choose to send them to us.
        </p>
      </PolicySection>

      <PolicySection title="3. Why we use it">
        <PolicyList
          items={[
            "To reply to you, prepare quotations and deliver the services you ordered. We need this to enter into and carry out our agreement with you.",
            "To take payments, issue invoices and receipts, and handle cancellations and refunds.",
            "To give support, maintenance and important service notices.",
            "To keep our website, products and clients safe from fraud and misuse. This is in our legitimate interest and yours.",
            "To meet our legal, tax and accounting duties.",
            "To send news or offers, only if you have agreed. You can stop these at any time.",
          ]}
        />
        <p>We do not make decisions about you by automated means alone.</p>
      </PolicySection>

      <PolicySection id="payments" title="4. Online payments and card security">
        <p>
          Where we offer online card payment, it is handled by a separate payment provider. The
          provider’s name is always shown before you pay, and its own privacy policy covers the details
          you give it.
        </p>
        <PolicyList
          items={[
            <>
              <strong>We never collect, process or store</strong> your credit or debit card number,
              CVV/CVC code, card expiry date, bank PIN or one-time password (OTP) on our servers. We
              will never ask you for them by phone, email or WhatsApp.
            </>,
            "You enter your card details on the payment provider’s secure page, and your bank may ask you to confirm the payment.",
            "Our website and the payment page use HTTPS with SSL/TLS encryption. This scrambles the information sent between your browser and the server so others cannot read or change it on the way. A padlock or “https://” in your browser’s address bar shows that it is on.",
            "We receive only what we need to match your payment to your order: the amount, date, status and reference and, in some cases, the card type and its last four digits.",
          ]}
        />
      </PolicySection>

      <PolicySection title="5. Who we share it with">
        <p>We do not sell or rent your personal information. We share only what is needed with:</p>
        <PolicyList
          items={[
            "Payment providers and banks, to process payments, refunds and disputes.",
            "Hosting, database, sign-in and email providers that run our website and services for us.",
            "Domain registrars, app stores and similar services, when your project needs them.",
            "Authorities or courts, when the law requires it.",
          ]}
        />
        <p>
          Some of these providers keep data outside Sri Lanka. When we use them, we choose established
          providers that offer suitable protection for personal information, as the PDPA requires.
        </p>
      </PolicySection>

      <PolicySection title="6. How long we keep it">
        <PolicyList
          items={[
            "Enquiries that do not become projects: up to 24 months.",
            "Orders, invoices and payment records: for as long as tax and accounting law requires.",
            "Project files and hub accounts: while you are our client, then until you ask us to delete them or we no longer need them.",
            "Licence records: for as long as the licence is in use and supported.",
          ]}
        />
        <p>After that, we delete the information or remove anything that identifies you.</p>
      </PolicySection>

      <PolicySection title="7. How we protect it">
        <p>
          We use encrypted connections, access limited to the people who need it, and secure sign-in
          for our systems. No website or storage system can be completely secure. If a breach is likely
          to affect you, we will tell you and the Data Protection Authority as the law requires. We can
          also sign a non-disclosure agreement for your project on request.
        </p>
      </PolicySection>

      <PolicySection title="8. Cookies and browser storage">
        <p>
          We use only the cookies and browser storage our website needs, such as keeping you signed in
          and remembering your language, display settings and unfinished estimate. We do not use
          advertising cookies. You can clear or block these in your browser, but some features may stop
          working.
        </p>
      </PolicySection>

      <PolicySection title="9. Your rights and choices">
        <p>You can ask us to:</p>
        <PolicyList
          items={[
            "Tell you what personal information we hold about you and give you a copy.",
            "Correct or complete information that is wrong or out of date.",
            "Delete information we no longer have a legal reason to keep.",
            "Stop or limit how we use your information, including for marketing.",
            "Act on your decision to withdraw a consent you gave us earlier.",
          ]}
        />
        <p>
          Email{" "}
          <a href="mailto:info@esystemlk.com" className={link}>
            info@esystemlk.com
          </a>{" "}
          with your request. We may need to confirm who you are, and we aim to reply within one month.
          There is normally no charge. If you are not happy with our answer, you can contact the Data
          Protection Authority of Sri Lanka.
        </p>
      </PolicySection>

      <PolicySection title="10. Children">
        <p>
          Our services are sold to people aged 18 and over, and we do not knowingly collect personal
          information from children. If you think a child has given us their details, please tell us and
          we will delete them.
        </p>
      </PolicySection>

      <PolicySection title="11. Changes to this policy">
        <p>
          We may update this policy when our services or the law change. The new version will be posted
          here with a new “last updated” date.
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
