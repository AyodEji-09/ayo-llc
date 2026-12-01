import Link from "next/link";
import type { ReactNode } from "react";
import { POLICY_LINKS, type PolicyTocItem } from "@/config/policies";
import { cn } from "@/lib/utils";

interface PolicyLayoutProps {
  title: string;
  description?: string;
  effectiveDateLabel: string;
  activeHref: string;
  toc?: PolicyTocItem[];
  children: ReactNode;
}

export function PolicyLayout({
  title,
  effectiveDateLabel,
  activeHref,
  children,
}: PolicyLayoutProps) {
  return (
    <div className="bg-white">
      <article className="mx-auto max-w-3xl px-4 py-12 text-[#1a1c1c] sm:px-6 sm:py-16">
        <nav
          aria-label="Policy documents"
          className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm"
        >
          {POLICY_LINKS.map((item) => {
            const isActive = item.href === activeHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "transition-colors",
                  isActive
                    ? "font-semibold text-[#040815] underline underline-offset-4"
                    : "text-[#596780] hover:text-[#040815] hover:underline hover:underline-offset-4",
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <header className="mb-10">
          <h1 className="text-2xl font-bold tracking-tight text-[#040815] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#596780]">{effectiveDateLabel}</p>
        </header>

        <div className="space-y-8 text-base leading-relaxed">{children}</div>
      </article>
    </div>
  );
}

export function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="space-y-3">
      <h2 className="text-lg font-bold text-[#040815] sm:text-xl">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function PolicySubSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div id={id} className="space-y-2 pt-2">
      <h3 className="text-base font-semibold text-[#040815]">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

export function PolicyList({
  items,
  ordered = false,
}: {
  items: ReactNode[];
  ordered?: boolean;
}) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={cn(
        "space-y-1.5 pl-6 text-[#1a1c1c]",
        ordered ? "list-decimal" : "list-disc",
      )}
    >
      {items.map((item, idx) => (
        <li key={idx} className="leading-relaxed">
          {item}
        </li>
      ))}
    </Tag>
  );
}

export function SimplyPutCallout({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-2 pt-1">
      <p className="text-sm font-bold tracking-wide text-[#040815] uppercase">
        More Simply Put:
      </p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

export function PolicyNotice({
  label = "Important",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <p className="text-sm leading-relaxed text-[#1a1c1c]">
      <strong className="font-semibold text-[#040815]">{label}: </strong>
      {children}
    </p>
  );
}
