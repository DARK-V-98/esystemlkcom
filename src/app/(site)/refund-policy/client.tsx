"use client";

import { PolicyLayout, PolicySection, PolicyList } from "@/components/home/PolicyLayout";

export default function RefundPolicyPage() {
  return (
    <PolicyLayout title="Refund & Cancellation Policy" lastUpdated="December 28, 2026">
      <PolicySection title="1. What this policy covers">
        <p>
          This policy explains how to cancel an order and when you can get a refund for websites,
          software, web and mobile apps, games, design, hosting, maintenance and software licences
          bought from ESYSTEMLK. Our work is digital, so there are no physical goods to return. Please
          read it before you pay.
        </p>
      </PolicySection>

      <PolicySection title="2. Cancelling a project">
        <PolicyList
          items={[
            <>
              <strong>Before work starts:</strong> you get a full refund of your advance payment, less
              only third-party items already bought for you with your approval, such as a domain name.
            </>,
            <>
              <strong>After work starts:</strong> we work out the value of the work completed up to the
              day you cancel, based on the milestones in your quotation. We refund anything you paid
              above that amount and give you the completed work you have paid for.
            </>,
            <>
              <strong>After you approve a milestone or the final delivery:</strong> payments for that
              approved work are not refundable. Faults are still fixed, as explained in section 4.
            </>,
            <>
              <strong>If we have to cancel:</strong> we refund all payments for work we have not
              delivered.
            </>,
          ]}
        />
      </PolicySection>

      <PolicySection title="3. Revisions">
        <p>
          Design mockups are revised until you approve them, before development begins. Later rounds of
          changes follow the number in your quotation. Please send your changes within{" "}
          <strong>7 days</strong> of receiving each delivery. New features outside the agreed scope are
          quoted separately.
        </p>
      </PolicySection>

      <PolicySection title="4. If something does not work">
        <p>
          If delivered work has a fault or does not do what was agreed, tell us and we will fix it free
          of charge. If we cannot fix a confirmed fault within a reasonable time, you can have a refund
          for the part affected, or a full refund if the fault makes the whole delivery unusable. Please
          ask for this type of refund within <strong>30 days</strong> of delivery. Free fixes under your
          maintenance cover continue after that.
        </p>
      </PolicySection>

      <PolicySection title="5. Software licences">
        <PolicyList
          items={[
            "If your licence key has not been activated, you can cancel within 7 days of buying it for a full refund.",
            "Once a key is activated, it is not refundable unless the software has a fault we cannot fix.",
            "If you were charged twice or did not receive your key, we will send the key or refund the payment.",
          ]}
        />
      </PolicySection>

      <PolicySection title="6. Hosting, maintenance and other monthly services">
        <p>
          You can cancel a monthly or yearly service at any time by email. It stays active until the end
          of the period you have paid for, and we will not bill you again. Periods already started are
          not refundable.
        </p>
      </PolicySection>

      <PolicySection title="7. What cannot be refunded">
        <PolicyList
          items={[
            "Domain name registrations and renewals",
            "Hosting, SSL certificates, app store fees and other third-party services already set up for you",
            "Software licences and other assets bought for your project",
            "Design or development work you have approved",
          ]}
        />
      </PolicySection>

      <PolicySection title="8. How to ask for a refund or cancel">
        <p>
          Email{" "}
          <a href="mailto:info@esystemlk.com" className="text-neon font-semibold">
            info@esystemlk.com
          </a>{" "}
          or call or WhatsApp +94 76 571 1396. Give us your name, your project or order number, the
          payment date and the reason. We will reply with a decision within{" "}
          <strong>3 business days</strong>.
        </p>
      </PolicySection>

      <PolicySection title="9. How and when refunds are paid">
        <PolicyList
          items={[
            <>
              Approved refunds are completed within <strong>7–14 business days</strong>. Your bank may
              need more time to show the money in your account.
            </>,
            "Card payments are refunded to the same card or account. We do not give cash refunds for card payments.",
            "Bank transfers are refunded to the account the payment came from.",
            "If an older payment can no longer be returned to the original card, we will agree another traceable method with you, such as a bank transfer.",
            "Refunds are made in Sri Lankan Rupees (LKR), unless you paid in another currency.",
          ]}
        />
      </PolicySection>

      <PolicySection title="10. Your legal rights">
        <p>
          Nothing in this policy takes away any right you have under the consumer protection laws of Sri
          Lanka.
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
