import { ListChecks, SquareKanban, CalendarCheck, LineChart, UserPlus, type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type UseCase = { icon?: LucideIcon; title: string; description?: string; imageSrc: string; imageAlt?: string; href?: string };

export type GalleryGlassScrollProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: UseCase[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: UseCase[] = [
  {
    icon: ListChecks,
    title: "Clear ownership",
    description: "Every task has an owner and a status, so nothing falls between people.",
    imageSrc: "https://images.pexels.com/photos/18999381/pexels-photo-18999381.jpeg?auto=compress&w=1200",
    imageAlt: "Team standing around a table in a bright office",
  },
  {
    icon: SquareKanban,
    title: "One shared board",
    description: "See what is waiting, what is moving and what is finished at a glance.",
    imageSrc: "https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&w=1200",
    imageAlt: "Person working at a desk with several screens",
  },
  {
    icon: CalendarCheck,
    title: "Steady progress",
    description: "Each step is logged with a time, so anyone can see where things stand.",
    imageSrc: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&w=1200",
    imageAlt: "Desk with two monitors in a dark room",
  },
  {
    icon: LineChart,
    title: "Weekly overview",
    description: "The numbers that matter arrive on their own, no spreadsheet.",
    imageSrc: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&w=1200",
    imageAlt: "Code projected across a person in a dark room",
  },
  {
    icon: UserPlus,
    title: "Easy onboarding",
    description: "Accounts, access and first-week tasks ready before day one.",
    imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/templates/web-agency-2/team-2.webp",
    imageAlt: "Woman working on a laptop at a garden table",
  },
];

const GalleryGlassScroll = ({
  tag = "Use cases",
  title = "One system.",
  titleMuted = "Every team it touches.",
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryGlassScrollProps) => {
  const liquidItems: LiquidGlassItem[] = items.map((item) => ({
    image: item.imageSrc,
    title: item.title,
    subtitle: item.description,
    alt: item.imageAlt ?? item.title,
    icon: item.icon,
    href: item.href,
  }));

  return (
    <section data-scene aria-label={ariaLabel ?? tag ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background overflow-x-clip", className)}>
      <div className="mx-auto w-[var(--container)] flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center text-center gap-3">
          {tag && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-mono text-accent">{tag}</p>
            </div>
          )}
          <TwoToneSweepTitle
            title={title}
            muted={titleMuted}
            className="text-[length:var(--text-h1)] font-medium leading-[1.08] tracking-[var(--heading-tracking)]"
          />
          {description && (
            <p className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>
          )}
        </div>

        <AppearOnScroll variant="fade" delay={0.1}>
          <LiquidGlassCarousel items={liquidItems} />
        </AppearOnScroll>
      </div>
    </section>
  );
};

export default GalleryGlassScroll;
