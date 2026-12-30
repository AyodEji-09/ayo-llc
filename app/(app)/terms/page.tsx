import { pageMetadata } from "@/lib/site";
import {
  PolicyLayout,
  PolicyList,
  PolicySection,
  PolicySubSection,
  SimplyPutCallout,
} from "@/components/policies/policy-layout";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service governing access to and use of creative, digital, and media services provided by AYO LLC.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms of Service"
      effectiveDateLabel="Effective Date: April 30, 2026"
      activeHref="/terms"
    >
      <PolicySection id="introduction" title="1. Introduction">
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern your access to
          and use of all services provided by AYO LLC (&ldquo;we,&rdquo;
          &ldquo;us,&rdquo; or &ldquo;our&rdquo;), including but not limited to:
        </p>
        <PolicyList
          items={[
            "Social media management",
            "Website design and management",
            "Graphic design",
            "Book publishing and related services",
            "Illustration and animation",
            "Video production and media services",
          ]}
        />
        <p>
          By accessing or using our services, you agree to be bound by these
          Terms. If you do not agree, you must not use our services.
        </p>
        <SimplyPutCallout>
          <p>
            Every company has its terms. These are ours. They include these
            Terms of Service and other policies listed above.
          </p>
        </SimplyPutCallout>
      </PolicySection>

      <PolicySection id="our-services" title="2. Our Services">
        <p>
          AYO LLC provides creative, digital, and media-related services
          tailored to individuals, brands, and organizations.
        </p>
        <p>We reserve the right to:</p>
        <PolicyList
          items={[
            "Modify or discontinue any service at any time",
            "Update service features without prior notice",
            "Refuse service where necessary (e.g., violation of policies, unethical requests)",
          ]}
        />
        <SimplyPutCallout>
          <p>
            Subject to your compliance with these Terms and our policies, we
            hereby grant you a limited, non-exclusive, non-transferable,
            non-sublicensable and revocable license to access and use the
            Service as contemplated under these Terms and our policies.
          </p>
          <p>
            You may not permit AYO LLC to be used by or for the benefit of
            unauthorized third parties. Nothing in these Terms grants you any
            right to transfer or assign your rights to access or use AYO LLC.
            All rights not expressly granted to you are reserved by us and our
            licensors.
          </p>
          <p>
            You may not modify or create derivative works based on the Service,
            reverse engineer the Service, or copy any features or functions of
            the Service.
          </p>
        </SimplyPutCallout>
      </PolicySection>

      <PolicySection id="eligibility" title="3. Eligibility">
        <p>You may only use our services if:</p>
        <PolicyList
          items={[
            "You are at least 18 years old (or have legal guardian consent)",
            "You provide accurate and complete information",
            "You comply with all applicable laws and regulations",
          ]}
        />
      </PolicySection>

      <PolicySection
        id="client-responsibilities"
        title="4. Client Responsibilities"
      >
        <p>By working with AYO LLC, you agree to:</p>
        <PolicyList
          items={[
            "Provide clear, accurate project details and requirements",
            "Submit materials (text, images, data) that you have rights to use",
            "Communicate promptly for feedback and approvals",
            "Make payments as agreed",
          ]}
        />
        <p>
          You are solely responsible for the legality, accuracy, and ownership of
          any content you provide.
        </p>
      </PolicySection>

      <PolicySection id="payments-pricing" title="5. Payments & Pricing">
        <PolicyList
          items={[
            "All services are subject to agreed pricing before project commencement",
            "A deposit may be required before work begins",
            "Payments are non-refundable once work has commenced, except otherwise agreed in writing",
            "Late payments may result in project delays or suspension",
          ]}
        />
      </PolicySection>

      <PolicySection id="intellectual-property" title="6. Intellectual Property">
        <PolicySubSection title="Client Ownership">
          <p>Upon full payment:</p>
          <PolicyList
            items={[
              "You own the final approved deliverables (designs, websites, content, etc.)",
            ]}
          />
        </PolicySubSection>
        <PolicySubSection title="AYO LLC Rights">
          <p>We reserve the right to:</p>
          <PolicyList
            items={[
              "Showcase completed work in our portfolio or marketing materials",
              "Retain ownership of drafts, concepts, and unused materials",
            ]}
          />
          <p>We do not transfer ownership until full payment is received.</p>
        </PolicySubSection>
      </PolicySection>

      <PolicySection id="user-content" title="7. User Content">
        <p>Any content you provide must:</p>
        <PolicyList
          items={[
            "Not infringe on copyrights, trademarks, or intellectual property rights",
            "Not be illegal, offensive, or misleading",
          ]}
        />
        <SimplyPutCallout>
          <p>
            We reserve the right to refuse or remove content that violates these
            Terms.
          </p>
        </SimplyPutCallout>
      </PolicySection>

      <PolicySection
        id="revisions-deliverables"
        title="8. Revisions & Deliverables"
      >
        <PolicyList
          items={[
            "Revisions are limited to the agreed number per project",
            "Additional revisions may incur extra charges",
            "Final deliverables will only be released after full payment",
          ]}
        />
      </PolicySection>

      <PolicySection id="third-party-services" title="9. Third-Party Services">
        <p>
          Some services may involve third-party tools or platforms (e.g.,
          hosting, social media platforms, publishing platforms).
        </p>
        <p>AYO LLC is not responsible for:</p>
        <PolicyList
          items={[
            "Third-party service failures",
            "Policy changes by external platforms",
            "Downtime or disruptions outside our control",
          ]}
        />
      </PolicySection>

      <PolicySection id="feedback" title="10. Feedback You Provide">
        <p>
          We value hearing from our users and Clients and are always interested
          in learning about ways we can make AYO LLC more awesome. If you choose
          to submit comments, ideas, or feedback, you agree that we have no
          obligation to keep your feedback confidential or to compensate you for
          the feedback. Do not submit any feedback that is confidential or owned
          by any third party. By accepting your submission, we don&rsquo;t waive
          any rights to use similar or related feedback previously known to us,
          or developed by our employees, or obtained from sources other than you.
        </p>
      </PolicySection>

      <PolicySection id="confidentiality" title="11. Confidentiality">
        <p>We respect your privacy and business information.</p>
        <p>Both parties agree:</p>
        <PolicyList
          items={[
            "Not to disclose confidential information shared during the project",
            "To use shared information strictly for project execution",
          ]}
        />
      </PolicySection>

      <PolicySection id="termination" title="12. Termination">
        <p>We reserve the right to suspend or terminate services if:</p>
        <PolicyList
          items={[
            "You violate these Terms",
            "Payments are not made",
            "There is abusive, unethical, or unlawful conduct",
          ]}
        />
        <p>You may also terminate a project, but:</p>
        <PolicyList
          items={[
            "Payments already made are non-refundable",
            "Work completed up to that point will be billed",
          ]}
        />
      </PolicySection>

      <PolicySection
        id="limitation-of-liability"
        title="13. Limitation of Liability"
      >
        <p>To the fullest extent permitted by law:</p>
        <p>AYO LLC shall not be liable for:</p>
        <PolicyList
          items={[
            "Indirect or consequential damages",
            "Loss of revenue, profit, or data",
            "Issues arising from third-party platforms",
          ]}
        />
        <p>
          Our total liability shall not exceed the amount paid for the specific
          service.
        </p>
      </PolicySection>

      <PolicySection id="disclaimer" title="14. Disclaimer">
        <p>
          All services are provided &ldquo;as is&rdquo; without warranties of
          any kind.
        </p>
        <p>We do not guarantee:</p>
        <PolicyList
          items={[
            "Specific business outcomes (Sales, Engagement growth)",
            "Error-free or uninterrupted service",
          ]}
        />
      </PolicySection>

      <PolicySection id="arbitration" title="15. Arbitration">
        <ol className="list-[lower-alpha] space-y-3 pl-5">
          <li>
            For any dispute you have with us, you agree to first contact us and
            try to resolve the dispute informally. To the extent permitted by
            law, neither party may initiate any legal proceeding whether in
            court, arbitration, or any other forum until the Notice of Dispute
            and Informal Dispute Resolution processes described below are
            completed.
          </li>
          <li>
            Nothing in this Section, however, will prevent either you or us from
            seeking temporary injunctive relief in court (or in arbitration) to
            preserve the status quo or to help enforce this arbitration clause
            at the outset of any dispute.
          </li>
          <li>
            A party with a dispute must first send us a Notice of Dispute, which
            must include your full name; the email used for Sign off; your
            country of residence and, if you are a U.S. resident, your state of
            residence; your counsel, if you are represented by counsel; a
            detailed description of both the dispute and the alleged harm; and
            your signature.
          </li>
          <li>
            That information should be emailed to{" "}
            <a
              href="mailto:info@ayo-llc.com"
              className="font-medium text-[#5f3add] underline underline-offset-4 hover:text-[#7857f8]"
            >
              info@ayo-llc.com
            </a>
            . The notice can only be sent on behalf of an individual party; a
            Notice of Dispute that asserts the rights of more than one party is
            ineffective.
          </li>
          <li>
            After receiving the Notice of Dispute, AYO LLC will respond within 60
            days to attempt to resolve the dispute amicably. After the 60-day
            period has elapsed, either party may initiate arbitration.
          </li>
        </ol>

        <PolicySubSection title="Arbitration">
          <p>
            If we haven&rsquo;t been able to resolve the dispute through the
            mandatory processes above, you and we each agree to resolve any
            claim, dispute, or controversy arising out of or relating to these
            Terms or the Service through binding arbitration or, for qualifying
            claims, in small claims court. The arbitrator will have authority to
            issue any remedies authorized by law.
          </p>
          <p>
            Arbitration is a more informal way to resolve our disagreements than
            a lawsuit in court. By accepting these Terms, you agree that the
            U.S. Federal Arbitration Act governs the interpretation and
            enforcement of this Section, and that you and AYO LLC are each
            waiving the right to a trial by jury or to participate in a class
            action. The arbitrator also has exclusive authority to resolve any
            dispute relating to the interpretation, applicability, or
            enforceability of this binding arbitration agreement, including any
            dispute regarding arbitrability.
          </p>
          <p>
            Any arbitration will be administered by the American Arbitration
            Association (&ldquo;AAA&rdquo;) under the applicable rules then in
            effect for the AAA. If the AAA rules conflict in any way with these
            Terms, the Terms will govern. You can find AAA&rsquo;s forms at{" "}
            <a
              href="https://www.adr.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#5f3add] underline underline-offset-4 hover:text-[#7857f8]"
            >
              www.adr.org
            </a>
            . The arbitrator shall issue a reasoned written decision explaining
            the essential findings and conclusions on which the award is based.
            A judgment on the arbitrator&rsquo;s award may be entered in any
            court of competent jurisdiction. Where the AAA&rsquo;s Consumer
            Arbitration Rules apply, if the arbitrator determines that a
            party&rsquo;s claim was frivolous or brought for an improper purpose,
            the arbitrator must assign all fees and costs associated with the
            arbitration to that party.
          </p>
          <p>
            All disputes must be brought in the party&rsquo;s individual
            capacity, and not as a member in any class or representative
            proceeding. You agree that, by entering into these Terms, you are
            waiving the right to a trial by jury or to participate in a class
            action.
          </p>
          <p>
            Nothing in these Terms shall affect any non-waivable statutory
            rights that apply to you. To the extent any dispute isn&rsquo;t
            arbitrable under applicable laws or otherwise, you agree that the
            dispute will be resolved exclusively in accordance with Section 16 of
            these Terms.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Batched Arbitration">
          <p>
            To provide a more efficient arbitration process, you and we each
            agree that if 25 or more similar arbitration demands are filed within
            a 60-day period or with the assistance of the same law firm or group
            of law firms, AAA will consolidate the arbitration demands. For each
            batch, American Arbitration Association (AAA) will administer one set
            of filing and administrative fees per side, per batch, and AAA will
            appoint one arbitrator to resolve each batch as a single
            consolidated arbitration. Arbitration demands are similar if they
            arise from similar facts and raise similar legal issues while
            seeking similar relief. Any dispute about similarity will be
            submitted to a single arbitrator, whose fees will be paid by us.
          </p>
        </PolicySubSection>

        <SimplyPutCallout>
          <p>
            You agree to notify us of any dispute and try to resolve it
            amicably. If that doesn&rsquo;t work, the dispute will be
            efficiently decided through arbitration, not in court.
          </p>
        </SimplyPutCallout>
      </PolicySection>

      <PolicySection
        id="governing-law"
        title="16. Governing Law and Jurisdiction"
      >
        <p>
          These Terms and your use of the Service shall be governed by and
          construed in accordance with the laws of the country or jurisdiction
          in which you reside, unless otherwise required by applicable law. Any
          claim, dispute, or controversy arising out of or relating to these
          Terms, AYO LLC, or the Service shall be subject to the exclusive
          jurisdiction of the competent courts in your country or jurisdiction
          of residence, except where applicable laws provide otherwise.
        </p>
        <p>
          In all other cases, these Terms and your use of the Service shall be
          governed by the laws of the State of California, without respect to
          its conflict of laws principles. For any actions not subject to
          Section 15 (Arbitration), the exclusive place of jurisdiction for any
          claim, dispute, or controversy arising from or in connection with these
          Terms or the Service is San Francisco County, California, or the
          United States District Court for the Northern District of California,
          and such disputes will be determined under California law.
        </p>
      </PolicySection>

      <PolicySection id="general-terms" title="17. General Terms">
        <PolicySubSection title="a. Notification procedures and changes to these Terms">
          <p>
            We may revise, add, or remove any or all portions of these Terms
            from time to time and the most current version will always be posted
            on our website. Unless otherwise required by law, we&rsquo;ll notify
            you of any material changes to these Terms before any update enters
            into effect. Your continued access to or use of AYO LLC website
            after such an update constitutes your binding acceptance of such
            changes. Disputes arising under these Terms will be resolved in
            accordance with the version of these Terms in place at the time the
            dispute arose. For clarity, by continuing to access our website, you
            are agreeing to be bound by the then-current version of these Terms.
          </p>
        </PolicySubSection>
        <p className="text-sm font-medium text-[#596780]">
          Effective date: April 30, 2026
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
