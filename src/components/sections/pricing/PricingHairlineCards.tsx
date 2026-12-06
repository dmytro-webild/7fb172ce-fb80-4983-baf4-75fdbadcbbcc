import { Check } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = { title: string; price: string; unit?: string; description?: string; features?: string[] };

type PricingHairlineCardsProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: Plan[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

const DEFAULT_ITEMS: Plan[] = [
  { title: "Starter", price: "€900", unit: "per month", description: "For small teams with one process to hand over.", features: ["One workflow built and run", "Up to 2,000 runs a month", "Core app connections", "Weekly run report", "Email support"] },
  { title: "Growth", price: "€2,400", unit: "per month", description: "For teams with work spread across many tools.", features: ["Up to five workflows", "Unlimited runs", "Custom app connections", "Approvals and branching", "A named engineer"] },
  { title: "Scale", price: "€5,800", unit: "per month", description: "For companies running operations on automation.", features: ["Everything in Growth", "New workflows every month", "Shared team workspace", "Role based access", "Same day support"] },
];

const PricingHairlineCards = ({
  tag = "Pricing",
  title = "Start small,",
  titleMuted = "grow when ready.",
  description,
  items = DEFAULT_ITEMS,
  primaryButton = { text: "Book a call", href: "#contact" },
  className,
}: PricingHairlineCardsProps) => (
  <section aria-label={tag || "Pricing"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col items-center text-center">
        {tag && (
          <div className="flex items-center gap-2">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent">{tag}</p>
          </div>
        )}
        <TwoToneSweepTitle title={title} muted={titleMuted} className="mt-3 text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium" />
        {description && <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
      </div>
      <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 gap-4 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
        {items.map((plan, i) => (
          <AppearOnScroll key={plan.title + i} variant="fade" delay={i * 0.08} className="h-full">
            <div className="kit-card flex h-full flex-col gap-4 p-6 lg:p-8">
              <h3 className="text-[length:var(--text-h3)] font-medium">{plan.title}</h3>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <p className="whitespace-nowrap text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] font-medium">{plan.price}</p>
                {plan.unit && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground">{plan.unit}</p>}
              </div>
              {plan.description && <p className="text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{plan.description}</p>}
              <a href={primaryButton.href} className="btn-secondary mt-2 inline-flex h-11 w-full items-center justify-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
                {primaryButton.text}
              </a>
              {plan.features && plan.features.length > 0 && (
                <>
                  <div aria-hidden="true" className="my-2 h-px w-full bg-foreground/10" />
                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.5} />
                        <p className="text-[length:var(--text-body)] text-muted-foreground">{feature}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </AppearOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default PricingHairlineCards;
