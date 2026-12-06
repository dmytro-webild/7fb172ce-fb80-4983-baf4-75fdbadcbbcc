import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { name: string; role: string; status?: string; imageSrc: string; imageAlt?: string };

type TeamHairlineCardsProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: Member[];
  ariaLabel?: string;
  className?: string;
};

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=800`;

const DEFAULT_ITEMS: Member[] = [
  { name: "Ines Rocha", role: "Founder, automation lead", status: "Available", imageSrc: px(1065084) },
  { name: "Marco Sousa", role: "Integrations engineer", imageSrc: px(2182970) },
  { name: "Ana Silva", role: "Operations designer", imageSrc: px(38197025) },
];

const TeamHairlineCards = ({
  tag = "Team",
  title = "The people behind",
  titleMuted = "every flow.",
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: TeamHairlineCardsProps) => (
  <section aria-label={ariaLabel ?? tag ?? "Team"} className={cn("relative py-[var(--section-space)]", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col items-start">
        {tag && (
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent">{tag}</p>
          </div>
        )}
        <TwoToneSweepTitle title={title} muted={titleMuted} className="mt-4 text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium" />
        {description && <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
      </div>
      <ul className="mt-[clamp(2.5rem,4vw,4rem)] grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {items.map((item, i) => (
          <li key={`${item.name}-${i}`}>
            <AppearOnScroll variant="fade" delay={i * 0.08} className="h-full">
              <div className="kit-card flex h-full flex-col gap-5 p-3">
                <div className="kit-card aspect-[4/5] overflow-hidden rounded-[var(--radius-image)]">
                  <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" className="h-full w-full rounded-[var(--radius-image)] object-cover" />
                </div>
                <div className="mt-auto flex items-end justify-between gap-4 px-3 pb-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-[length:var(--text-h3)] font-medium leading-tight text-foreground">{item.name}</h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">{item.role}</p>
                  </div>
                  {item.status && (
                    <div className="kit-chip flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1">
                      <div className="size-1.5 rounded-full bg-accent" />
                      <p className="whitespace-nowrap text-[length:var(--text-label)]">{item.status}</p>
                    </div>
                  )}
                </div>
              </div>
            </AppearOnScroll>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default TeamHairlineCards;
