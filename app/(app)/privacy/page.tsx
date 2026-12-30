import { pageMetadata } from "@/lib/site";
import {
  PolicyLayout,
  PolicyList,
  PolicySection,
  PolicySubSection,
} from "@/components/policies/policy-layout";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Law Disclosure, Notice at Collection, and full Privacy Policy for AYO LLC.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      effectiveDateLabel="Effective Date: April 30, 2026"
      activeHref="/privacy"
    >
      <PolicySection
        id="notice-at-collection"
        title="Privacy Law Disclosure & Notice at Collection"
      >
        <p>
          This Privacy Notice applies to all users of AYO LLC&rsquo;s services
          worldwide. Depending on your location, your personal data may be
          subject to different data protection laws and regulations. We are
          committed to handling your information in compliance with all
          applicable privacy and data protection laws in your country or region.
        </p>
        <p>
          Where specific laws apply to you (such as data protection regulations
          in your jurisdiction), you may have additional rights regarding your
          personal data, including the right to access, correct, delete, or
          restrict the use of your information.
        </p>
      </PolicySection>

      <PolicySection id="summary-of-changes" title="Summary of Changes">
        <p>
          We are committed to transparency in how we collect, use, and protect
          your personal data, as well as making your rights and choices easy to
          understand.
        </p>
        <p>In this update, we have:</p>
        <PolicyList
          items={[
            "Provided additional details on how we develop and improve our services, including the use of generative artificial intelligence technologies",
            "Clarified how long we retain your personal information",
            "Updated our approach to international data transfers to ensure appropriate safeguards are in place",
            "For users outside the European Economic Area (EEA), Switzerland, and the United Kingdom, we have also outlined how data may be shared with trusted partners to support relevant advertising across other websites and applications.",
          ]}
        />
        <p>
          We encourage you to review this summary alongside our full Privacy
          Policy for more detailed information.
        </p>
      </PolicySection>

      <PolicySection
        id="information-we-collect"
        title="We Collect Information in a Few Different Ways"
      >
        <p>
          At AYO LLC, we collect information in a number of ways to provide,
          improve, and personalize our services. The type of information we
          collect depends on how you interact with us, including when you use our
          website, request our services, or communicate with us.
        </p>

        <PolicySubSection title="Information You Provide to Us">
          <p>
            We collect information that you voluntarily provide when you engage
            with our services or give us permission to obtain it.
          </p>
          <p>
            When you contact us, request a service, or work with us on a
            project, we may collect personal details such as your name, email
            address, phone number, business information, and any other details
            relevant to your request or project. This may also include
            preferences, project specifications, and any additional information
            you choose to share.
          </p>
          <p>
            We also collect content that you provide to us in the course of
            delivering our services. This includes materials such as text,
            images, videos, documents, design assets, or any other content
            submitted for projects like website design, social media management,
            book publishing, illustration, animation, or video production.
          </p>
          <p>
            If you communicate with us for inquiries, support, or feedback, we
            will collect and retain records of those communications, including
            the content of messages and any attachments provided.
          </p>
          <p>
            Where applicable, if you grant us access to third-party platforms
            (such as social media accounts or website dashboards) to perform
            services on your behalf, we may process information from those
            platforms strictly for the purpose of delivering our services.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Information We Collect Automatically">
          <p>
            When you visit our website or interact with our digital platforms,
            certain technical information is collected automatically to help us
            understand how our services are used and to improve user experience.
            This may include information about the device you use, such as your
            device type, operating system, browser type, network provider, and
            device settings. We may also collect log data, including your
            Internet Protocol (IP) address, pages visited, date and time of
            access, and how you navigate through our website.
          </p>
          <p>
            We use cookies and similar technologies to enhance your experience.
            These technologies help us remember your preferences, understand user
            behaviour, and improve our website functionality. For more details,
            please refer to our Cookie Policy.
          </p>
          <p>
            We may also collect usage data, such as how you interact with our
            website, the services you view, and actions you take. This helps us
            understand user preferences and improve our offerings. Additionally,
            we may use your IP address or similar data to estimate your general
            location. This information is used for analytics, security, and
            service optimization purposes.
          </p>
        </PolicySubSection>
      </PolicySection>

      <PolicySection
        id="how-we-use-information"
        title="How We Use the Information We Collect"
      >
        <p>
          At AYO LLC, we use the information we collect to deliver high-quality
          services, improve user experience, and operate our business
          effectively. Our goal is to ensure that our services are relevant,
          efficient, and tailored to meet your needs.
        </p>
        <p>
          We use your information to identify you when you engage with our
          services and to manage our working relationship with you. This
          includes using your details to process requests, deliver projects, and
          provide ongoing support.
        </p>
        <p>
          Your information helps us understand your preferences, project
          requirements, and business goals so we can offer customized solutions
          across our services, including social media management, website
          design, graphic design, publishing, and media production.
        </p>
        <p>
          We also use your information to respond to inquiries, provide customer
          support, and communicate updates related to your projects or our
          services.
        </p>
        <p>
          We may use your contact information to send you important updates
          regarding your projects, service-related notifications, or
          administrative messages. Where applicable, we may also send
          promotional communications about our services, offers, or new
          features. You have the option to opt out of promotional communications
          at any time by following the unsubscribe instructions or contacting us
          directly.
        </p>
        <p>
          We use collected data to analyze how users interact with our website
          and services. This helps us improve functionality, enhance user
          experience, and develop new features or service offerings. For
          example, we may review usage patterns, feedback, and technical data to
          better understand what works well and what needs improvement.
        </p>
        <p>
          We may also create aggregated or anonymized data that cannot be used
          to identify individuals. This information is used strictly for
          research, analysis, and business improvement purposes.
        </p>
        <p>
          We use your information to maintain the safety and integrity of our
          services. This includes monitoring for suspicious or unauthorized
          activity, preventing fraud, and enforcing our Terms of Service. Where
          necessary, we may review communications or data to ensure compliance
          with our policies and applicable laws. We may also use your
          information to respond to legal obligations, resolve disputes, or
          protect our legal rights.
        </p>
        <p>
          In delivering our services, particularly social media management,
          website management, and digital marketing, we may use your information
          to interact with third-party platforms on your behalf. This is done
          strictly within the scope of the services you have requested and
          authorized.
        </p>
        <p>
          We may use your information to promote our services and improve our
          marketing efforts. This may include displaying relevant advertisements,
          measuring campaign performance, and understanding user engagement.
          Where required by law, we will obtain your consent before using your
          data for targeted advertising or marketing purposes. You may opt out
          of such uses at any time.
        </p>
        <p>
          We may use cookies and similar technologies to understand user
          behaviour on our website, remember your preferences, and improve your
          experience. Where required, your consent will be obtained before these
          technologies are used.
        </p>
      </PolicySection>

      <PolicySection id="legal-use" title="Legal Use of Information">
        <p>
          AYO LLC may preserve, use, and disclose personal information where
          necessary to seek legal advice or to protect its rights, interests,
          and operations in the context of litigation, disputes, or other legal
          proceedings. This includes situations where it is necessary to
          investigate, prevent, or take action regarding potential or actual
          violations of our Terms of Service, company policies, or applicable
          laws. We may also retain and share relevant information with legal
          advisors, regulatory authorities, or law enforcement agencies where
          required or permitted by law. Such actions are taken strictly to
          ensure compliance with legal obligations, enforce our agreements, and
          safeguard the integrity and security of our business and services.
        </p>
      </PolicySection>

      <PolicySection
        id="legal-compliance"
        title="Use of Information for Legal Compliance"
      >
        <p>
          AYO LLC may use, access, store, and disclose personal information where
          necessary to comply with applicable legal and regulatory obligations.
          This ensures that our operations remain lawful, transparent, and
          aligned with industry standards.
        </p>
        <p>
          We may process personal information in response to valid legal
          requests, including court orders, subpoenas, search warrants, or other
          lawful demands issued by regulatory or governmental authorities. Where
          required, we may also share relevant information with law enforcement
          agencies, legal advisors, or other authorized bodies.
        </p>
        <p>
          In addition, we may process personal data where it is reasonably
          necessary to meet legal or regulatory requirements, resolve disputes,
          or handle complaints. This includes maintaining records of
          communications and requests submitted by users, particularly those
          relating to data protection rights. Such records may be retained for a
          reasonable period to ensure that any unresolved issues, complaints, or
          legal matters can be properly addressed.
        </p>
        <p>
          AYO LLC may also retain and use information to investigate, prevent,
          or take action against activities that violate our Terms of Service,
          company policies, or applicable laws. This includes addressing misuse
          of our services, unauthorized activities, fraud, or other actions that
          may affect the safety, security, and integrity of our business or
          users.
        </p>
        <p>
          Furthermore, we may process personal information to comply with
          obligations related to corporate governance, taxation, consumer
          protection, and other legal frameworks applicable to our operations.
        </p>
        <p>
          The types of information used for these purposes may include any of
          the categories of data we collect as outlined in this Privacy Policy,
          excluding any data we do not collect or process based on regional
          restrictions.
        </p>
      </PolicySection>

      <PolicySection id="your-rights" title="Your Rights and Choices">
        <p>
          At AYO LLC, we respect your privacy and are committed to giving you
          control over your personal information. Depending on your location,
          including regions such as the European Economic Area (EEA), United
          Kingdom (UK), Switzerland, the United States, or other jurisdictions,
          you may have specific rights under applicable data protection laws.
        </p>
        <p>
          You may exercise your rights at any time by contacting us through the
          official channels provided on our website.
        </p>

        <PolicySubSection title="Access to Your Information">
          <p>
            You have the right to request access to the personal information we
            hold about you. Upon request, we can provide a copy of your data in
            a structured and commonly used format, where applicable.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Correction of Information">
          <p>
            If any of the personal information we hold about you is inaccurate
            or incomplete, you have the right to request that it be corrected or
            updated. You may also contact us directly to make necessary changes
            to your information.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Deletion of Your Information">
          <p>
            You have the right to request the deletion of your personal data,
            subject to certain legal or contractual obligations that may require
            us to retain specific information. Upon receiving a valid request,
            we will take reasonable steps to delete your data where applicable.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Opt-Out of Marketing and Advertising">
          <p>
            You may choose to opt out of receiving promotional communications or
            marketing messages from us at any time. While you may still receive
            essential service-related communications, you will not receive
            marketing messages once you opt out. Where applicable, you may also
            request that your information is not used for personalized or
            targeted advertising purposes.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Withdrawal of Consent">
          <p>
            Where we rely on your consent to process personal data, you have the
            right to withdraw that consent at any time. This will not affect the
            lawfulness of any processing carried out before your consent was
            withdrawn.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Additional Rights">
          <p>Depending on your location, you may also have the right to:</p>
          <PolicyList
            items={[
              "Restrict or object to certain types of data processing.",
              "Request the transfer of your data to another service provider (data portability).",
              "Lodge a complaint with a relevant data protection authority.",
            ]}
          />
        </PolicySubSection>
      </PolicySection>

      <PolicySection
        id="sharing-information"
        title="How and When We Share Information"
      >
        <p>
          At AYO LLC, we value your privacy and only share your personal
          information where necessary to deliver our services, comply with legal
          obligations, or support our business operations. We do not sell your
          personal data indiscriminately, and any sharing of information is done
          responsibly and in accordance with applicable laws.
        </p>

        <PolicySubSection title="Public Information">
          <p>
            Any content you choose to make public such as testimonials, project
            showcases, or content published as part of your services for social
            media posts, websites, or portfolios may be visible to others. By
            approving or requesting such publications, you acknowledge that this
            information may be publicly accessible.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Sharing at Your Direction">
          <p>
            We may share your information with third-party services when you
            instruct or authorize us to do so. For example, when managing your
            social media accounts, publishing content on your behalf, or
            integrating your website with external platforms, certain
            information may be shared as required to deliver the service.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Service Providers and Vendors">
          <p>
            We may share your information with trusted third-party vendors and
            service providers who assist us in delivering our services. These
            may include hosting providers, analytics tools, payment processors,
            marketing platforms, or technical support services.
          </p>
          <p>
            These third parties are authorized to process your information only
            on our behalf and in accordance with our instructions and this
            Privacy Policy.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Advertising and Marketing Partners">
          <p>
            Where applicable, we may work with advertising and marketing
            partners to promote our services and measure campaign performance.
            This may involve sharing limited information, such as device
            identifiers or interaction data, to help improve advertising
            effectiveness.
          </p>
          <p>
            We do not share personal information for advertising purposes
            without appropriate legal basis, and you may opt out of such uses
            where required by law.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Legal and Regulatory Requirements">
          <p>
            We may disclose your information to law enforcement agencies,
            government authorities, or other third parties when required to do
            so by law or when we believe such disclosure is necessary to:
          </p>
          <PolicyList
            items={[
              "Comply with legal obligations or valid legal requests",
              "Enforce our Terms of Service and policies",
              "Protect the rights, property, or safety of AYO LLC, our clients, or the public",
              "Detect, prevent, or address fraud, security, or technical issues",
            ]}
          />
          <p>
            In emergency situations, we may also share information where
            necessary to prevent serious harm.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Business Transfers">
          <p>
            In the event of a business transaction such as a merger,
            acquisition, restructuring, or sale of assets, your information may
            be shared with relevant parties involved in the process. In such
            cases, we will ensure that your information remains protected and is
            handled in accordance with this Privacy Policy.
          </p>
        </PolicySubSection>
      </PolicySection>

      <PolicySection
        id="international-transfers"
        title="Transferring Your Information"
      >
        <p>
          AYO LLC operates as a global service provider. As such, your personal
          information may be transferred to, stored in, or processed in
          countries outside your country of residence where we or our service
          providers operate.
        </p>
        <p>
          By using our services, you acknowledge and consent to the transfer of
          your information across international borders for the purposes
          outlined in this Privacy Policy. These purposes include service
          delivery, communication, data storage, analytics, and business
          operations.
        </p>
        <p>
          Please note that data protection laws in some of these countries may
          differ from those in your home country and may not offer the same
          level of protection. However, AYO LLC takes appropriate steps to
          ensure that your personal information remains protected and is handled
          securely, in accordance with this Privacy Policy and applicable data
          protection laws.
        </p>
      </PolicySection>

      <PolicySection id="data-retention" title="Data Retention">
        <p>
          AYO LLC retains your personal information only for as long as it is
          necessary to fulfill the purposes for which it was collected,
          including providing our services, managing client relationships, and
          operating our business effectively.
        </p>
        <p>
          We may also retain certain information for a longer period where
          required to comply with legal, regulatory, tax, or accounting
          obligations, or where it is necessary to resolve disputes, enforce our
          agreements, or protect our legal rights.
        </p>
        <p>
          When your personal information is no longer needed for these purposes,
          we will take appropriate steps to either securely delete it or
          anonymize it so that it can no longer be used to identify you.
        </p>
      </PolicySection>

      <PolicySection id="childrens-privacy" title="Children’s Privacy">
        <p>
          AYO LLC does not knowingly collect or process personal information from
          children under the age of 13. Our services are not directed to
          individuals below this age, and such individuals are not permitted to
          use our services. If you are located in a country or region with a
          higher minimum age for consent to data processing, you may only use
          our services if you meet the required age under the applicable laws of
          your jurisdiction, or if you have obtained valid consent from a parent
          or legal guardian.
        </p>
        <p>
          If we become aware that we have collected personal information from a
          child without appropriate authorization, we will take steps to delete
          such information as soon as reasonably practicable. Parents or
          guardians who believe that a child has provided personal information
          to AYO LLC without their consent are encouraged to contact us so that
          appropriate action can be taken.
        </p>
      </PolicySection>

      <PolicySection id="policy-changes" title="Changes to This Privacy Policy">
        <p>
          AYO LLC may update or modify this Privacy Policy from time to time to
          reflect changes in our services, legal requirements, or business
          practices.
        </p>
        <p>
          When we make changes, we will post the updated version on this page and
          revise the effective date where necessary. Your continued use of our
          services after any changes have been made indicates your acceptance of
          the updated Privacy Policy.
        </p>
        <p>
          Where the changes are significant, we may provide additional notice,
          such as through email or other appropriate communication channels, to
          ensure you are informed.
        </p>
        <p className="text-sm font-medium text-[#596780]">
          Effective date: April 30, 2026
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
