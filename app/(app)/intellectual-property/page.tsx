import { pageMetadata } from "@/lib/site";
import { CopyrightReportForm } from "@/components/policies/copyright-report-form";
import {
  PolicyLayout,
  PolicyList,
  PolicyNotice,
  PolicySection,
  PolicySubSection,
} from "@/components/policies/policy-layout";

export const metadata = pageMetadata({
  title: "Intellectual Property",
  description:
    "AYO LLC Copyright Policy, Copyright Infringement Report Form, Counter-Notices, and Trademark Policy.",
  path: "/intellectual-property",
});

export default function IntellectualPropertyPage() {
  return (
    <PolicyLayout
      title="Intellectual Property"
      effectiveDateLabel="Effective Date: April 30, 2026"
      activeHref="/intellectual-property"
    >
      <PolicySection id="copyright" title="Copyright">
        <p>
          At AYO LLC, we respect and uphold the intellectual property rights of
          others. We expect all clients, users, and partners to do the same when
          using our services.
        </p>
        <p>
          All content created, submitted, or managed through AYO LLC must comply
          with applicable copyright laws. Users must ensure that they have the
          legal right, permission, or license to use any content they provide,
          including text, images, videos, graphics, and other materials.
        </p>

        <PolicySubSection title="Reporting Copyright Infringement">
          <p>
            If you are a copyright owner, or authorized to act on behalf of one,
            and believe that content handled or published through AYO LLC
            infringes your copyright, you may submit a report to us.
          </p>
        </PolicySubSection>
      </PolicySection>

      <PolicySection id="copyright-form" title="Copyright Infringement Form">
        <CopyrightReportForm />
      </PolicySection>

      <PolicySection
        id="alternative-notice"
        title="Alternative Copyright Infringement Notice Submission"
      >
        <p>
          If you prefer not to use our Copyright Infringement Form, you may
          submit a report by providing the required information outlined below
          to our designated copyright contact{" "}
          <a
            href="mailto:info@ayo-llc.com"
            className="font-medium text-[#5f3add] underline underline-offset-4 hover:text-[#7857f8]"
          >
            info@ayo-llc.com
          </a>
          .
        </p>
        <p>Please include the following details in your notice:</p>

        <PolicySubSection title="Required Information">
          <p>
            <strong className="font-semibold text-[#040815]">
              Identification of the Copyrighted Work:
            </strong>{" "}
            Provide a clear description of the original work you believe has
            been infringed.
          </p>
          <p>
            <strong className="font-semibold text-[#040815]">
              Identification of the Infringing Material:
            </strong>{" "}
            Clearly identify the content you believe infringes your rights,
            including sufficient details to help us locate it (such as URLs,
            file references, or project descriptions).
          </p>
          <p>
            <strong className="font-semibold text-[#040815]">
              Your Contact Information:
            </strong>{" "}
            Include your:
          </p>
          <PolicyList
            items={["Mailing address", "Phone number", "Email address"]}
          />
        </PolicySubSection>

        <PolicySubSection title="Required Statements">
          <p>Please include the following statements in your notice:</p>
          <blockquote className="pl-4 text-sm leading-relaxed text-[#1a1c1c] italic">
            &ldquo;I hereby state that I have a good faith belief that the
            disputed use of the copyrighted material, or reference or link to
            such material, is not authorized by the copyright owner, its agent,
            or the law (for example, as fair use).&rdquo;
          </blockquote>
          <blockquote className="pl-4 text-sm leading-relaxed text-[#1a1c1c] italic">
            &ldquo;I hereby state that the information in this notice is
            accurate and, under penalty of perjury, that I am the owner, or
            authorized to act on behalf of the owner, of the copyright or of an
            exclusive right under the copyright that is allegedly
            infringed.&rdquo;
          </blockquote>
        </PolicySubSection>

        <PolicySubSection title="Signature">
          <p>
            Provide your full legal name and your electronic or physical
            signature (typing your full name is acceptable as an electronic
            signature).
          </p>
          <PolicyNotice label="Note">
            There are potential legal and financial consequences for fraudulent
            or bad faith copyright infringement reports. Before submitting a
            copyright report, make sure you have a good faith belief that the
            content reported is infringing, including a consideration of fair
            use, and that you understand the repercussions of submitting a false
            report.
          </PolicyNotice>
        </PolicySubSection>
      </PolicySection>

      <PolicySection
        id="counter-notices"
        title="Copyright Complaints & Counter-Notices"
      >
        <p>
          If your content is removed due to a copyright infringement report, it
          means a valid complaint was submitted by a copyright owner.
        </p>

        <PolicySubSection title="What This Means">
          <PolicyList
            items={[
              "Your content has been removed based on a verified claim",
              "Repeated violations may lead to restrictions or termination of your account or services",
            ]}
          />
        </PolicySubSection>

        <PolicySubSection title="Counter Notification">
          <p>
            If you believe your content was removed in error, you may submit a
            counter notification.
          </p>
          <PolicyList
            items={[
              "We will review your request",
              "If valid, we may restore the content",
              "Your details may be shared with the complainant",
              "Restoration may take up to 14 business days if no legal action is taken",
            ]}
          />
          <PolicyNotice label="Important">
            Submitting false or misleading counter-notices may result in legal
            consequences.
          </PolicyNotice>
        </PolicySubSection>

        <PolicySubSection title="Repeat Infringement">
          <p>
            AYO LLC may suspend or terminate services for users who repeatedly
            violate copyright policies.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Appeals">
          <p>
            If you cannot submit a counter notification but believe the action
            was unfair, you may submit an appeal for review.
          </p>
        </PolicySubSection>
      </PolicySection>

      <PolicySection id="trademarks" title="Trademarks">
        <PolicySubSection title="Trademark Policy">
          <p>
            At AYO LLC, we respect the trademark rights of others and expect all
            clients and users to do the same. We do not allow content that
            misleads others or infringes on another party&rsquo;s trademark
            rights.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Enforcement">
          <p>
            We may take action on any content that violates trademark rights,
            including:
          </p>
          <PolicyList
            items={[
              "Removing or restricting access to infringing content",
              "Suspending or terminating services for repeated violations",
              "Taking appropriate action on misuse of brand names, logos, or identifiers",
            ]}
          />
        </PolicySubSection>

        <PolicySubSection title="Reporting Trademark Infringement">
          <p>
            If you believe your trademark is being used improperly, you may
            submit a trademark infringement report through our official contact
            channels. We will review all valid reports and take appropriate
            action.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Contesting a Report">
          <p>
            If your content has been removed due to a trademark complaint and
            you believe this was done in error, you may contest the decision by
            contacting us and providing relevant details for review.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Repeat Violations">
          <p>
            AYO LLC reserves the right to suspend or terminate services for users
            who repeatedly infringe trademark rights or violate intellectual
            property policies.
          </p>
        </PolicySubSection>
      </PolicySection>

      <PolicySection
        id="trademark-report"
        title="Trademark Infringement Report"
      >
        <p>
          At AYO LLC, we respect trademark rights and expect all users and
          clients to do the same. If you believe your trademark has been used
          without authorization, you may report it using our official reporting
          process below.
        </p>
        <p>
          You may submit a trademark infringement report through our online
          form, or by sending the required information to our designated contact
          email{" "}
          <a
            href="mailto:info@ayo-llc.com"
            className="font-medium text-[#5f3add] underline underline-offset-4 hover:text-[#7857f8]"
          >
            info@ayo-llc.com
          </a>
          .
        </p>
        <p>
          If you choose to email your report instead of using the form, please
          include the following:
        </p>
        <PolicyList
          items={[
            "Your full legal name and your electronic or physical signature (typing your full name is acceptable)",
            "Identification of the trademark(s) you believe are being infringed (e.g., registration number or proof of common law rights)",
            "Identification of the infringing content, including exact URLs or clear references (such as account, page, or project links)",
            "Explanation of the infringement, including why you believe your trademark rights are being violated",
            <>
              Your contact details, including:
              <PolicyList
                items={["Mailing address", "Phone number", "Email address"]}
              />
            </>,
          ]}
        />
      </PolicySection>

      <PolicySection
        id="trademark-appeal"
        title="Appeal of Trademark Removal"
      >
        <p>
          If your content has been removed due to a trademark complaint and you
          believe this was done in error, you may submit an appeal by
          contacting us.
        </p>
        <p>Your appeal should include:</p>
        <PolicyList
          items={[
            "A clear explanation of why you believe your use of the trademark is lawful and non-infringing",
            "Confirmation that you understand your appeal may be shared with the reporting party",
            "Your full name, address, and phone number",
            "A statement confirming that the information provided is accurate",
          ]}
        />

        <PolicySubSection title="Enforcement">
          <p>
            AYO LLC may take action on any content that violates trademark rights,
            including removal, restriction, or termination of services. Repeated
            violations may result in permanent suspension of access to our
            services.
          </p>
        </PolicySubSection>
      </PolicySection>
    </PolicyLayout>
  );
}
