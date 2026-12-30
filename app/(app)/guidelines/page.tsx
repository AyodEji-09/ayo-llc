import { pageMetadata } from "@/lib/site";
import {
  PolicyLayout,
  PolicyList,
  PolicySection,
  PolicySubSection,
} from "@/components/policies/policy-layout";

export const metadata = pageMetadata({
  title: "Guidelines",
  description:
    "Acceptable use standards, content safety, child protection, security, and anti-spam guidelines for AYO LLC.",
  path: "/guidelines",
});

export default function GuidelinesPage() {
  return (
    <PolicyLayout
      title="Guidelines"
      effectiveDateLabel="Last Updated: April 30, 2026"
      activeHref="/guidelines"
    >
      <PolicySection id="mission" title="Mission">
        <p>
          At AYO LLC, our mission is to provide creative, innovative, and
          high-quality digital and media solutions that empower individuals,
          brands, and organizations to bring their ideas to life and achieve
          their goals. We are committed to delivering services that inspire
          creativity, enhance brand presence, and drive meaningful engagement.
          While we strive to support a wide range of creative expressions, not
          all content aligns with our values and standards.
        </p>
        <p>
          To maintain professionalism and integrity across our services, we have
          established internal guidelines that outline what is acceptable when
          working with AYO LLC. These guidelines serve as our acceptable use
          standards and help ensure that all projects we undertake are ethical,
          lawful, and respectful.
        </p>
        <p>
          If you believe that any content, request, or activity does not meet
          these standards, we encourage you to bring it to our attention. We
          take feedback seriously and review all concerns carefully, taking
          appropriate action where necessary.
        </p>
        <p>
          We continuously refine our standards and practices based on feedback,
          industry developments, and expert insights to ensure that we uphold
          the highest level of quality and responsibility in all that we do.
        </p>
      </PolicySection>

      <PolicySection id="content-safety" title="Content Safety">
        <p>
          At AYO LLC, we are committed to maintaining a safe, professional, and
          respectful environment across all our services and platforms. We do
          not support or engage in the creation, promotion, or distribution of
          content that is harmful, misleading, unlawful, or unethical.
        </p>
        <p>
          Content or requests that are antagonistic, explicit, false or
          misleading, abusive, hateful, violent, or otherwise inappropriate are
          strictly prohibited. Where such content is identified, we reserve the
          right to refuse service, remove the content, or terminate ongoing
          engagements depending on the severity of the issue.
        </p>
        <p>
          Our standards apply to all clients, users, and types of content,
          including text, images, videos, designs, and any digitally generated
          or AI-assisted materials. We also do not work with individuals,
          groups, or organizations involved in harmful, illegal, or unethical
          activities.
        </p>
        <p>
          In certain cases, we may consider behaviour or actions outside our
          direct services if they are relevant to maintaining the integrity,
          safety, and reputation of our business.
        </p>
        <p>
          AYO LLC is committed to providing clear expectations and transparent
          guidelines to ensure all parties understand what is acceptable. If you
          have concerns about content, requests, or activities related to our
          services, we encourage you to contact us so that we can review the
          matter and take appropriate action.
        </p>
      </PolicySection>

      <PolicySection
        id="adult-content"
        title="Adult Content and Nudity Policy"
      >
        <p>
          At AYO LLC, we maintain strict standards regarding the type of content
          we create, manage, or support. We do not permit the creation,
          promotion, or distribution of sexually explicit, suggestive, or
          inappropriate content across any of our services.
        </p>
        <p>This includes, but is not limited to:</p>
        <PolicyList
          items={[
            "Sexually explicit or pornographic material",
            "Sexually suggestive content or descriptions",
            "Display of intimate body parts, including nudity",
            "Promotion of erotic practices or adult-oriented activities",
            "Content related to commercial sexual services (such as escorting, sexual chat services, or similar activities)",
            "Requests involving tools, techniques, or services used to create explicit or nude content",
            "Any form of non-consensual intimate content, including image-based abuse, hidden recordings, or exploitation",
            "Content that promotes or facilitates coercion, manipulation, or exploitation of individuals",
          ]}
        />
        <p>
          We take violations of this policy seriously. Any request, project, or
          material that falls within these categories will be declined, removed,
          or may result in the termination of services.
        </p>
        <p>
          AYO LLC is committed to ethical practices, respect for individuals,
          and compliance with applicable laws. We actively discourage any form
          of harmful or exploitative content and encourage responsible use of
          our services.
        </p>
        <p>
          If you encounter or are asked to engage in content that violates this
          policy, we encourage you to report it to us immediately so that
          appropriate action can be taken.
        </p>
      </PolicySection>

      <PolicySection
        id="prohibited-goods"
        title="Prohibited and Regulated Goods, Services, and Activities"
      >
        <p>
          At AYO LLC, we are committed to ethical business practices and do not
          support, promote, or engage in any activities, products, or services
          that may cause harm to individuals, animals, or society. We strictly
          prohibit the creation, management, or promotion of content related to
          illegal, harmful, or regulated goods and services.
        </p>

        <PolicySubSection title="Regulated and Harmful Substances and Products">
          <p>
            We do not accept or support projects involving the unauthorized
            sale, promotion, or distribution of regulated substances or
            products. This includes, but is not limited to:
          </p>
          <PolicyList
            items={[
              "Alcohol, supplements, steroids, or prescription-only drugs without proper authorization",
              "Illicit or synthetic drugs and related paraphernalia",
              "Tobacco, nicotine, and similar products",
              "Marijuana and related products where prohibited by law",
              "Promotion of excessive or irresponsible use of drugs or alcohol",
            ]}
          />
          <p>
            We also prohibit content related to the unauthorized manufacturing,
            modification, or use of regulated items, including weapons,
            controlled substances, or their components.
          </p>
        </PolicySubSection>

        <PolicySubSection title="Weapons and Dangerous Materials">
          <p>AYO LLC does not support content involving:</p>
          <PolicyList
            items={[
              "Firearms, ammunition, or weapon components",
              "Explosives or hazardous materials",
              "Chemical or biological weapons",
              "Instructions or tools for creating or modifying weapons",
            ]}
          />
        </PolicySubSection>

        <PolicySubSection title="Harmful or Deceptive Practices">
          <p>
            We do not engage in or promote deceptive, fraudulent, or
            exploitative practices. This includes:
          </p>
          <PolicyList
            items={[
              "Counterfeit documents, fake identities, or forged currency",
              "Unauthorized access to personal or financial information",
              "Buying, selling, or trading account credentials",
              "Hacking, cracking, or bypassing security systems",
              "Academic dishonesty services",
              "Tools or services designed to evade detection or violate privacy.",
              "Fraudulent financial schemes, including “get-rich-quick” offers.",
              "Unauthorized gambling or lottery-related activities.",
            ]}
          />
        </PolicySubSection>

        <PolicySubSection title="Dangerous Activities">
          <p>
            We do not create or promote content that encourages unsafe behavior,
            including:
          </p>
          <PolicyList
            items={[
              "Harmful pranks, stunts, or challenges",
              "Activities that may cause physical harm or emotional distress",
              "Content that encourages risky behaviour, especially involving minors",
            ]}
          />
        </PolicySubSection>

        <PolicySubSection title="Animal Welfare and Protection">
          <p>
            AYO LLC does not support or promote content that exploits or harms
            animals. Prohibited content includes:
          </p>
          <PolicyList
            items={[
              "Sale or trade of endangered or protected wildlife",
              "Animal cruelty or exploitation",
              "Trade in animal parts or products derived from protected species",
              "Harmful or irresponsible animal tourism",
              "Organized animal fighting or abuse",
            ]}
          />
        </PolicySubSection>

        <PolicySubSection title="Enforcement">
          <p>
            AYO LLC reserves the right to refuse, terminate, or take action
            against any project, request, or content that violates this policy.
            We are committed to maintaining a safe, lawful, and ethical standard
            across all our services.
          </p>
        </PolicySubSection>
      </PolicySection>

      <PolicySection id="child-safety" title="Child Safety and Protection">
        <p>
          At AYO LLC, we maintain a strict zero-tolerance policy toward any form
          of child exploitation, abuse, or endangerment. We are fully committed
          to protecting minors and ensuring that our services are never used in
          ways that could harm or exploit them.
        </p>
        <p>
          We strictly prohibit any content, request, or activity that involves
          or promotes:
        </p>
        <PolicyList
          items={[
            "Child sexual abuse material or any form of exploitation of minors",
            "Sexualized content involving minors, including suggestive imagery, language, or contexts",
            "Any form of inappropriate interaction with minors, including grooming, solicitation, or coercion",
            "Requests to create, edit, or distribute content that depicts minors in inappropriate or exploitative ways",
            "Nudity or partial exposure involving minors, including suggestive or inappropriate presentation",
            "Any misuse of content involving minors that may imply or encourage exploitation",
          ]}
        />
        <p>
          We also prohibit any attempt to use our services to initiate
          inappropriate contact with minors or facilitate harmful interactions.
        </p>
        <p>
          AYO LLC is committed to ensuring that all services are used
          responsibly and ethically. Any violation of this policy will result in
          immediate refusal or termination of services and may be reported to
          the appropriate authorities where required by law.
        </p>
      </PolicySection>

      <PolicySection
        id="private-information"
        title="Protection of Private and Sensitive Information"
      >
        <p>
          We are equally committed to protecting personal and sensitive
          information. AYO LLC does not allow the creation, sharing, or
          promotion of content that exposes private or confidential information
          without proper authorization.
        </p>
        <p>This includes, but is not limited to:</p>
        <PolicyList
          items={[
            "Government-issued identification details (such as national ID numbers, passports, or similar documents).",
            "Personal contact information, including home addresses, email addresses, and phone numbers.",
            "Health or medical records and sensitive personal data",
            "Account login credentials, including usernames, passwords, or security information.",
            "Financial information such as bank account details or card numbers",
            "Images or personal information of individuals shared without their consent.",
            "Any other confidential or personally identifiable information",
          ]}
        />
        <p>
          We take privacy seriously and will not engage in any activity that
          violates an individual&rsquo;s right to confidentiality or data
          protection.
        </p>
      </PolicySection>

      <PolicySection
        id="site-security"
        title="Site Security and Access Policy"
      >
        <p>
          At AYO LLC, we prioritize the security, integrity, and proper use of
          our systems, platforms, and services. All users, clients, and partners
          are expected to interact with our services responsibly and in
          compliance with this policy.
        </p>
        <p>You agree not to:</p>
        <PolicyList
          items={[
            "Access, interfere with, or misuse our systems, servers, or networks",
            "Attempt to bypass, disable, or compromise any security measures",
            "Use unauthorized methods to access, extract, modify, or monitor our systems or data",
            "Reverse engineer, decompile, or attempt to derive source code from our software or platforms",
            "Disrupt our services through harmful actions such as introducing malware, viruses, or excessive traffic",
            "Collect, store, or process personal data without proper authorization",
            "Share your account credentials or allow unauthorized access to your account",
            "Buy, sell, or transfer access to accounts, usernames, or service privileges without permission",
          ]}
        />
        <p>
          We reserve the right to suspend or terminate access where any activity
          threatens the safety, reliability, or lawful use of our systems.
        </p>
      </PolicySection>

      <PolicySection
        id="prohibited-spam"
        title="Prohibited Spam Activities"
      >
        <p>Users and clients must not:</p>
        <PolicyList
          items={[
            "Use unauthorized automation tools or services to perform actions on their behalf",
            "Create fake, duplicate, or bulk accounts for deceptive or abusive purposes",
            "Produce repetitive, misleading, or low-value content solely for financial gain",
            "Engage in deceptive marketing practices that mislead or harm users",
            "Share or link to unsafe, fraudulent, or low-quality websites",
            "Post irrelevant or repetitive comments or content",
            "Manipulate engagement metrics through artificial means",
            "Use keyword stuffing, misleading redirects, or other tactics to artificially boost visibility",
            "Attempt to bypass or evade spam detection or enforcement systems",
          ]}
        />
        <p className="text-sm font-medium text-[#596780]">
          Last updated: April 30th 2026
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
