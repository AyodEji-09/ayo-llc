"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const WORK_TYPES = [
  "Image",
  "Video",
  "Written Content",
  "Design/Graphic",
  "Other",
] as const;

const REMOVAL_ACTIONS = ["Remove Content", "Issue Warning / Strike"] as const;

interface WorkItem {
  types: string[];
  otherType: string;
  originalLink: string;
  description: string;
}

interface InfringingItem {
  location: string;
  actions: string[];
}

const createEmptyWork = (): WorkItem => ({
  types: [],
  otherType: "",
  originalLink: "",
  description: "",
});

const createEmptyInfringingItem = (): InfringingItem => ({
  location: "",
  actions: [],
});

const inputClassName =
  "w-full rounded-md border border-[#d4d4d8] bg-white px-3 py-2 text-sm text-[#1a1c1c] placeholder:text-[#596780]/70 focus:border-[#040815] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

const labelClassName = "block text-sm font-medium text-[#1a1c1c] mb-1";

export function CopyrightReportForm() {
  const [ownerRole, setOwnerRole] = useState<"owner" | "agent">("owner");
  const [contact, setContact] = useState({
    fullLegalName: "",
    companyName: "",
    contactNumber: "",
    email: "",
    streetAddress: "",
    city: "",
    stateProvince: "",
    postalCode: "",
    country: "",
  });
  const [works, setWorks] = useState<WorkItem[]>([createEmptyWork()]);
  const [infringingItems, setInfringingItems] = useState<InfringingItem[]>([
    createEmptyInfringingItem(),
  ]);
  const [confirmations, setConfirmations] = useState({
    accurate: false,
    goodFaith: false,
    authorized: false,
  });
  const [signature, setSignature] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleWorkType = (index: number, type: string) => {
    setWorks((prev) =>
      prev.map((work, i) => {
        if (i !== index) return work;
        const exists = work.types.includes(type);
        return {
          ...work,
          types: exists
            ? work.types.filter((t) => t !== type)
            : [...work.types, type],
        };
      }),
    );
  };

  const updateWorkField = (
    index: number,
    field: "otherType" | "originalLink" | "description",
    value: string,
  ) => {
    setWorks((prev) =>
      prev.map((work, i) => (i === index ? { ...work, [field]: value } : work)),
    );
  };

  const toggleItemAction = (index: number, action: string) => {
    setInfringingItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const exists = item.actions.includes(action);
        return {
          ...item,
          actions: exists
            ? item.actions.filter((a) => a !== action)
            : [...item.actions, action],
        };
      }),
    );
  };

  const updateItemLocation = (index: number, value: string) => {
    setInfringingItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, location: value } : item,
      ),
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/copyright-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerRole,
          contact,
          works,
          infringingItems,
          confirmations,
          signature,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit report.");
      }

      toast.success(
        "Your copyright infringement report has been submitted to AYO LLC.",
      );
      setOwnerRole("owner");
      setContact({
        fullLegalName: "",
        companyName: "",
        contactNumber: "",
        email: "",
        streetAddress: "",
        city: "",
        stateProvince: "",
        postalCode: "",
        country: "",
      });
      setWorks([createEmptyWork()]);
      setInfringingItems([createEmptyInfringingItem()]);
      setConfirmations({
        accurate: false,
        goodFaith: false,
        authorized: false,
      });
      setSignature("");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pt-2">
      <div>
        <h3 className="text-base font-semibold text-[#040815]">
          Copyright Infringement Form
        </h3>
        <p className="mt-1 text-sm text-[#596780]">
          Use this form to identify content associated with AYO LLC that you
          want removed based on alleged copyright infringement.
        </p>
      </div>

      {/* Copyright Owner */}
      <fieldset className="space-y-3 border-t border-[#E2E2E9] pt-6">
        <legend className="text-base font-semibold text-[#040815]">
          Copyright Owner
        </legend>
        <div className="space-y-2.5">
          <label
            htmlFor="role-owner"
            className="flex cursor-pointer items-center gap-3 text-sm text-[#1a1c1c]"
          >
            <input
              id="role-owner"
              type="radio"
              name="ownerRole"
              value="owner"
              checked={ownerRole === "owner"}
              onChange={() => setOwnerRole("owner")}
              disabled={isSubmitting}
              className="h-4 w-4 accent-[#5f3add]"
            />
            <span>I am the copyright owner</span>
          </label>
          <label
            htmlFor="role-agent"
            className="flex cursor-pointer items-center gap-3 text-sm text-[#1a1c1c]"
          >
            <input
              id="role-agent"
              type="radio"
              name="ownerRole"
              value="agent"
              checked={ownerRole === "agent"}
              onChange={() => setOwnerRole("agent")}
              disabled={isSubmitting}
              className="h-4 w-4 accent-[#5f3add]"
            />
            <span>I am an agent acting on behalf of the copyright owner</span>
          </label>
        </div>
      </fieldset>

      {/* Contact Information */}
      <div className="space-y-4 border-t border-[#E2E2E9] pt-6">
        <div>
          <h4 className="text-base font-semibold text-[#040815]">
            Your Contact Information
          </h4>
          <p className="mt-1 text-sm text-[#596780]">
            By submitting this form, you understand that a copy of your report,
            including your full legal name and contact details, may be shared
            with the party associated with the content, account, or project in
            question.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cr-full-name" className={labelClassName}>
              Full Legal Name <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-full-name"
              type="text"
              required
              value={contact.fullLegalName}
              onChange={(e) =>
                setContact((p) => ({ ...p, fullLegalName: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cr-company" className={labelClassName}>
              Company Name (if applicable)
            </label>
            <input
              id="cr-company"
              type="text"
              value={contact.companyName}
              onChange={(e) =>
                setContact((p) => ({ ...p, companyName: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cr-phone" className={labelClassName}>
              Contact Number <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-phone"
              type="tel"
              required
              value={contact.contactNumber}
              onChange={(e) =>
                setContact((p) => ({ ...p, contactNumber: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cr-email" className={labelClassName}>
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-email"
              type="email"
              required
              value={contact.email}
              onChange={(e) =>
                setContact((p) => ({ ...p, email: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cr-street" className={labelClassName}>
              Street Address <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-street"
              type="text"
              required
              value={contact.streetAddress}
              onChange={(e) =>
                setContact((p) => ({ ...p, streetAddress: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cr-city" className={labelClassName}>
              City <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-city"
              type="text"
              required
              value={contact.city}
              onChange={(e) =>
                setContact((p) => ({ ...p, city: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cr-state" className={labelClassName}>
              State/Province <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-state"
              type="text"
              required
              value={contact.stateProvince}
              onChange={(e) =>
                setContact((p) => ({ ...p, stateProvince: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cr-postal" className={labelClassName}>
              Postal/Zip Code <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-postal"
              type="text"
              required
              value={contact.postalCode}
              onChange={(e) =>
                setContact((p) => ({ ...p, postalCode: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="cr-country" className={labelClassName}>
              Country <span className="text-red-600">*</span>
            </label>
            <input
              id="cr-country"
              type="text"
              required
              value={contact.country}
              onChange={(e) =>
                setContact((p) => ({ ...p, country: e.target.value }))
              }
              disabled={isSubmitting}
              className={inputClassName}
            />
          </div>
        </div>
      </div>

      {/* Identify Your Work */}
      <div className="space-y-4 border-t border-[#E2E2E9] pt-6">
        <div>
          <h4 className="text-base font-semibold text-[#040815]">
            Identify Your Work
          </h4>
          <p className="mt-1 text-sm text-[#596780]">
            Please describe the copyrighted work you believe has been infringed.
          </p>
          <p className="mt-2 rounded-lg border border-[#E2E2E9] bg-[#f9f9f9] p-3 text-xs leading-relaxed text-[#596780]">
            <span className="font-semibold text-[#040815]">Note:</span>{" "}
            Appearing in a photo or content does not automatically constitute
            copyright ownership. If your concern is privacy-related, please
            contact our support team instead.
          </p>
        </div>

        <div className="space-y-5">
          {works.map((work, idx) => (
            <div
              key={idx}
              className="space-y-4 border-l-2 border-[#e4e4e7] pl-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#040815]">
                  Work #{idx + 1}
                </p>
                {works.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setWorks((prev) => prev.filter((_, i) => i !== idx))
                    }
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#596780] hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>

              <div>
                <p className={labelClassName}>
                  Type of Work <span className="text-red-600">*</span>
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                  {WORK_TYPES.map((type) => {
                    const id = `work-${idx}-type-${type.replace(/\W+/g, "-")}`;
                    return (
                      <label
                        key={type}
                        htmlFor={id}
                        className="flex cursor-pointer items-center gap-2 text-sm text-[#1a1c1c]"
                      >
                        <input
                          id={id}
                          type="checkbox"
                          checked={work.types.includes(type)}
                          onChange={() => toggleWorkType(idx, type)}
                          disabled={isSubmitting}
                          className="h-4 w-4 accent-[#5f3add]"
                        />
                        <span>{type}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {work.types.includes("Other") && (
                <div>
                  <label
                    htmlFor={`work-${idx}-other`}
                    className={labelClassName}
                  >
                    Other (please specify){" "}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    id={`work-${idx}-other`}
                    type="text"
                    required
                    value={work.otherType}
                    onChange={(e) =>
                      updateWorkField(idx, "otherType", e.target.value)
                    }
                    disabled={isSubmitting}
                    className={inputClassName}
                  />
                </div>
              )}

              <div>
                <label htmlFor={`work-${idx}-link`} className={labelClassName}>
                  Link to Your Original Work (if available)
                </label>
                <input
                  id={`work-${idx}-link`}
                  type="url"
                  placeholder="https://"
                  value={work.originalLink}
                  onChange={(e) =>
                    updateWorkField(idx, "originalLink", e.target.value)
                  }
                  disabled={isSubmitting}
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor={`work-${idx}-desc`} className={labelClassName}>
                  Detailed Description of Your Work{" "}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id={`work-${idx}-desc`}
                  rows={3}
                  required
                  value={work.description}
                  onChange={(e) =>
                    updateWorkField(idx, "description", e.target.value)
                  }
                  disabled={isSubmitting}
                  className={inputClassName}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setWorks((prev) => [...prev, createEmptyWork()])}
          disabled={isSubmitting}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5f3add] hover:text-[#7857f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f3add]"
        >
          <Plus className="h-4 w-4" />
          Add another work
        </button>
      </div>

      {/* Identify the Material You Want Removed */}
      <div className="space-y-4 border-t border-[#E2E2E9] pt-6">
        <div>
          <h4 className="text-base font-semibold text-[#040815]">
            Identify the Material You Want Removed
          </h4>
          <p className="mt-1 text-sm text-[#596780]">
            Please provide full URLs or clear identification of the content you
            believe infringes your copyright.
          </p>
        </div>

        <div className="space-y-5">
          {infringingItems.map((item, idx) => (
            <div
              key={idx}
              className="space-y-4 border-l-2 border-[#e4e4e7] pl-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#040815]">
                  Item #{idx + 1}
                </p>
                {infringingItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setInfringingItems((prev) =>
                        prev.filter((_, i) => i !== idx),
                      )
                    }
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#596780] hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>

              <div>
                <label htmlFor={`item-${idx}-loc`} className={labelClassName}>
                  Link(s) or Description of Infringing Material{" "}
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id={`item-${idx}-loc`}
                  type="text"
                  required
                  placeholder="e.g., https://example.com/content/12345"
                  value={item.location}
                  onChange={(e) => updateItemLocation(idx, e.target.value)}
                  disabled={isSubmitting}
                  className={inputClassName}
                />
              </div>

              <div>
                <p className={labelClassName}>
                  What would you like us to do?{" "}
                  <span className="text-red-600">*</span>
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                  {REMOVAL_ACTIONS.map((action) => {
                    const id = `item-${idx}-action-${action.replace(/\W+/g, "-")}`;
                    return (
                      <label
                        key={action}
                        htmlFor={id}
                        className="flex cursor-pointer items-center gap-2 text-sm text-[#1a1c1c]"
                      >
                        <input
                          id={id}
                          type="checkbox"
                          checked={item.actions.includes(action)}
                          onChange={() => toggleItemAction(idx, action)}
                          disabled={isSubmitting}
                          className="h-4 w-4 accent-[#5f3add]"
                        />
                        <span>{action}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            setInfringingItems((prev) => [...prev, createEmptyInfringingItem()])
          }
          disabled={isSubmitting}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5f3add] hover:text-[#7857f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f3add]"
        >
          <Plus className="h-4 w-4" />
          Add another item
        </button>
      </div>

      {/* Confirmation & Signature */}
      <div className="space-y-4 border-t border-[#E2E2E9] pt-6">
        <h4 className="text-base font-semibold text-[#040815]">
          Confirmation &amp; Signature
        </h4>
        <p className="text-sm text-[#596780]">
          By checking the boxes below, you confirm that:
        </p>

        <div className="space-y-3">
          <label
            htmlFor="conf-accurate"
            className="flex cursor-pointer items-start gap-3 text-sm text-[#1a1c1c]"
          >
            <input
              id="conf-accurate"
              type="checkbox"
              required
              checked={confirmations.accurate}
              onChange={(e) =>
                setConfirmations((p) => ({ ...p, accurate: e.target.checked }))
              }
              disabled={isSubmitting}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#5f3add]"
            />
            <span>The information provided in this notice is accurate</span>
          </label>
          <label
            htmlFor="conf-goodfaith"
            className="flex cursor-pointer items-start gap-3 text-sm text-[#1a1c1c]"
          >
            <input
              id="conf-goodfaith"
              type="checkbox"
              required
              checked={confirmations.goodFaith}
              onChange={(e) =>
                setConfirmations((p) => ({
                  ...p,
                  goodFaith: e.target.checked,
                }))
              }
              disabled={isSubmitting}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#5f3add]"
            />
            <span>
              You have a good faith belief that the use of the material is not
              authorized by the copyright owner, its agent, or the law
            </span>
          </label>
          <label
            htmlFor="conf-authorized"
            className="flex cursor-pointer items-start gap-3 text-sm text-[#1a1c1c]"
          >
            <input
              id="conf-authorized"
              type="checkbox"
              required
              checked={confirmations.authorized}
              onChange={(e) =>
                setConfirmations((p) => ({
                  ...p,
                  authorized: e.target.checked,
                }))
              }
              disabled={isSubmitting}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#5f3add]"
            />
            <span>
              You are the copyright owner or authorized to act on behalf of the
              owner
            </span>
          </label>
        </div>

        <div className="pt-2">
          <p className="mb-1 text-sm font-semibold text-[#040815]">
            Electronic Signature
          </p>
          <p className="mb-2 text-xs text-[#596780]">
            Typing your full legal name below acts as your electronic signature:
          </p>
          <label htmlFor="cr-signature" className={labelClassName}>
            Signature (Full Legal Name) <span className="text-red-600">*</span>
          </label>
          <input
            id="cr-signature"
            type="text"
            required
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            disabled={isSubmitting}
            className={inputClassName}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-auto cursor-pointer rounded-md bg-[#040815] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1a1c1c] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Submitting Report..." : "Submit"}
      </Button>
    </form>
  );
}
