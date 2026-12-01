import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { getSendPulseToken } from "@/lib/sendpulse";
import {
  emailDetails,
  emailHeading,
  emailLink,
  emailParagraph,
  escapeHtml,
  escapeHtmlWithBreaks,
  renderEmailLayout,
} from "@/lib/email-template";

const SENDPULSE_EMAIL_URL = "https://api.sendpulse.com/smtp/emails";

interface CopyrightWorkPayload {
  types: string[];
  otherType?: string;
  originalLink?: string;
  description: string;
}

interface InfringingItemPayload {
  location: string;
  actions: string[];
}

interface CopyrightReportPayload {
  ownerRole: "owner" | "agent";
  contact: {
    fullLegalName: string;
    companyName?: string;
    contactNumber: string;
    email: string;
    streetAddress: string;
    city: string;
    stateProvince: string;
    postalCode: string;
    country: string;
  };
  works: CopyrightWorkPayload[];
  infringingItems: InfringingItemPayload[];
  confirmations: {
    accurate: boolean;
    goodFaith: boolean;
    authorized: boolean;
  };
  signature: string;
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === "string" && val.trim().length > 0;
}

function validatePayload(body: unknown): string | null {
  if (!body || typeof body !== "object") {
    return "Invalid request body";
  }

  const data = body as Partial<CopyrightReportPayload>;

  if (data.ownerRole !== "owner" && data.ownerRole !== "agent") {
    return "Please select whether you are the copyright owner or an authorized agent.";
  }

  const c = data.contact;
  if (!c || typeof c !== "object") {
    return "Contact information is required.";
  }

  if (
    !isNonEmptyString(c.fullLegalName) ||
    !isNonEmptyString(c.contactNumber) ||
    !isNonEmptyString(c.email) ||
    !isNonEmptyString(c.streetAddress) ||
    !isNonEmptyString(c.city) ||
    !isNonEmptyString(c.stateProvince) ||
    !isNonEmptyString(c.postalCode) ||
    !isNonEmptyString(c.country)
  ) {
    return "Please complete all required contact information fields.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(c.email.trim())) {
    return "Please enter a valid email address.";
  }

  if (!Array.isArray(data.works) || data.works.length === 0) {
    return "Please identify at least one copyrighted work.";
  }

  for (let i = 0; i < data.works.length; i++) {
    const w = data.works[i];
    if (!w || !Array.isArray(w.types) || w.types.length === 0) {
      return `Please select at least one work type for Work #${i + 1}.`;
    }
    if (w.types.includes("Other") && !isNonEmptyString(w.otherType)) {
      return `Please specify the "Other" work type for Work #${i + 1}.`;
    }
    if (!isNonEmptyString(w.description)) {
      return `Please provide a detailed description for Work #${i + 1}.`;
    }
  }

  if (
    !Array.isArray(data.infringingItems) ||
    data.infringingItems.length === 0
  ) {
    return "Please identify at least one infringing item.";
  }

  for (let i = 0; i < data.infringingItems.length; i++) {
    const item = data.infringingItems[i];
    if (!item || !isNonEmptyString(item.location)) {
      return `Please provide a link or description for Infringing Item #${i + 1}.`;
    }
    if (!Array.isArray(item.actions) || item.actions.length === 0) {
      return `Please select at least one requested action for Infringing Item #${i + 1}.`;
    }
  }

  if (
    !data.confirmations ||
    !data.confirmations.accurate ||
    !data.confirmations.goodFaith ||
    !data.confirmations.authorized
  ) {
    return "Please check all required confirmation boxes.";
  }

  if (!isNonEmptyString(data.signature)) {
    return "Please provide your electronic signature (full legal name).";
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validationError = validatePayload(body);

    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const report = body as CopyrightReportPayload;
    const token = await getSendPulseToken();

    if (!token) {
      return NextResponse.json(
        {
          error:
            "Email service is currently unavailable. Please email your report directly to info@ayo-llc.com.",
        },
        { status: 500 },
      );
    }

    const fromEmail =
      process.env.SENDPULSE_FROM_EMAIL || "ayollc.company@gmail.com";
    const fromName = process.env.SENDPULSE_FROM_NAME || "AYO LLC";
    const toEmail = process.env.SENDPULSE_TO_EMAIL || "info@ayo-llc.com";

    const roleLabel =
      report.ownerRole === "owner"
        ? "Copyright owner"
        : "Authorized agent acting on behalf of the copyright owner";

    const worksHtml = report.works
      .map((w, idx) => {
        const typeList = w.types
          .map((t) =>
            t === "Other" && w.otherType
              ? `Other (${escapeHtml(w.otherType)})`
              : escapeHtml(t),
          )
          .join(", ");

        return [
          emailParagraph(
            `<strong>Work #${idx + 1}</strong> — ${typeList}`,
          ),
          w.originalLink
            ? emailParagraph(
                `Original Work Link: ${escapeHtml(w.originalLink)}`,
              )
            : "",
          emailParagraph(escapeHtmlWithBreaks(w.description)),
        ]
          .filter(Boolean)
          .join("\n");
      })
      .join("\n");

    const itemsHtml = report.infringingItems
      .map(
        (item, idx) => `
          ${emailParagraph(`<strong>Infringing Item #${idx + 1}</strong>`)}
          ${emailDetails([
            {
              label: "Material",
              value: escapeHtmlWithBreaks(item.location),
            },
            {
              label: "Requested Action",
              value: item.actions.map((a) => escapeHtml(a)).join(", "),
            },
          ])}`,
      )
      .join("\n");

    const htmlContent = renderEmailLayout({
      title: "Copyright Infringement Report",
      preheader: `New copyright infringement report submitted by ${report.contact.fullLegalName}.`,
      footerNote: "Submitted via the AYO LLC Copyright Infringement Form.",
      content: [
        emailHeading("Copyright Infringement Report"),
        emailParagraph(
          `Submitted by <strong>${escapeHtml(report.contact.fullLegalName)}</strong> (${roleLabel}).`,
        ),
        emailDetails([
          { label: "Role", value: roleLabel },
          {
            label: "Full Legal Name",
            value: escapeHtml(report.contact.fullLegalName),
          },
          ...(report.contact.companyName
            ? [
                {
                  label: "Company",
                  value: escapeHtml(report.contact.companyName),
                },
              ]
            : []),
          {
            label: "Phone",
            value: escapeHtml(report.contact.contactNumber),
          },
          {
            label: "Email",
            value: emailLink(
              escapeHtml(report.contact.email),
              `mailto:${escapeHtml(report.contact.email)}`,
            ),
          },
          {
            label: "Address",
            value: `${escapeHtml(report.contact.streetAddress)}, ${escapeHtml(report.contact.city)}, ${escapeHtml(report.contact.stateProvince)} ${escapeHtml(report.contact.postalCode)}, ${escapeHtml(report.contact.country)}`,
          },
        ]),
        emailParagraph("<strong>Identified Copyrighted Works</strong>"),
        worksHtml,
        emailParagraph("<strong>Material Requested for Removal</strong>"),
        itemsHtml,
        emailDetails([
          {
            label: "Confirmations",
            value:
              "Accuracy confirmed; Good faith belief confirmed; Owner/Authorized agent confirmed.",
          },
          {
            label: "Electronic Signature",
            value: escapeHtml(report.signature),
          },
        ]),
      ].join("\n"),
    });

    const textWorks = report.works
      .map((w, idx) => {
        const types = w.types
          .map((t) => (t === "Other" && w.otherType ? `Other (${w.otherType})` : t))
          .join(", ");
        return `Work #${idx + 1}\nTypes: ${types}\nOriginal Link: ${w.originalLink || "N/A"}\nDescription: ${w.description}`;
      })
      .join("\n\n");

    const textItems = report.infringingItems
      .map(
        (item, idx) =>
          `Item #${idx + 1}\nMaterial: ${item.location}\nRequested Action: ${item.actions.join(", ")}`,
      )
      .join("\n\n");

    const textContent = `Copyright Infringement Report

Role: ${roleLabel}
Full Legal Name: ${report.contact.fullLegalName}
Company: ${report.contact.companyName || "N/A"}
Contact Number: ${report.contact.contactNumber}
Email: ${report.contact.email}
Address: ${report.contact.streetAddress}, ${report.contact.city}, ${report.contact.stateProvince} ${report.contact.postalCode}, ${report.contact.country}

--- Copyrighted Works ---
${textWorks}

--- Infringing Material ---
${textItems}

--- Confirmation & Signature ---
All three confirmation statements checked.
Electronic Signature: ${report.signature}
`;

    await axios.post(
      SENDPULSE_EMAIL_URL,
      {
        email: {
          html: Buffer.from(htmlContent).toString("base64"),
          text: textContent,
          subject: `Copyright Infringement Report — ${report.contact.fullLegalName}`,
          from: { name: fromName, email: fromEmail },
          to: [{ name: "AYO LLC", email: toEmail }],
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      },
    );

    return NextResponse.json(
      { message: "Copyright infringement report submitted successfully." },
      { status: 200 },
    );
  } catch (error) {
    console.error("Copyright report submission error:", error);
    return NextResponse.json(
      {
        error:
          "Failed to submit copyright infringement report. Please try again or email info@ayo-llc.com.",
      },
      { status: 500 },
    );
  }
}
