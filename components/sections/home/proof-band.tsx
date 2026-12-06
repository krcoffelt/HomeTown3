import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils/cn";

const stats = [
  { value: 139, prefix: "", suffix: "", decimals: 0, label: "Form leads in one month — up from zero", client: "Wrapped Up Moving" },
  { value: 12.7, prefix: "", suffix: "×", decimals: 1, label: "Blended return on Google & Meta ad spend", client: "Wrapped Up Moving" },
  { value: 65, prefix: "+", suffix: "%", decimals: 0, label: "More quote requests in the first month", client: "Noble Hardwoods" },
  { value: 11.2, prefix: "", suffix: "%", decimals: 1, label: "Mobile reservation conversion, from 2.7%", client: "Plate KC" }
];

export function ProofBand() {
  return (
    <section aria-labelledby="proof-heading" className="bg-background pt-24 md:pt-32">
      <div className="site-container">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="eyebrow md:col-span-4">Proof, not promises</p>
          <Reveal className="md:col-span-8">
            <h2 id="proof-heading" className="max-w-3xl text-3xl font-medium leading-[1.08] tracking-[-0.04em] md:text-[2.75rem]">
              We measure marketing by the calls, forms, and <em className="serif-accent text-[1.12em]">booked jobs</em> it creates.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Here&apos;s what that looked like for a few Kansas City clients.
            </p>
          </Reveal>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-border bg-border md:mt-14 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <li
              key={stat.label}
              className={cn(
                "flex min-w-0 flex-col px-3.5 py-5 sm:p-7 xl:p-8",
                index === 0 ? "bg-accent text-accent-foreground" : "bg-card text-foreground"
              )}
            >
              <p className={cn("mono-label", index !== 0 && "text-muted-foreground")}>{stat.client}</p>
              <p className="mt-5 whitespace-nowrap font-display text-[clamp(2.25rem,6.2vw,5.75rem)] font-semibold leading-none tracking-[-0.065em] sm:mt-8">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
              </p>
              <p className={cn("mt-3 max-w-[16rem] text-sm leading-snug sm:mt-4 sm:text-base", index !== 0 && "text-muted-foreground")}>
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 border-y border-foreground/12 py-7 md:mt-24 md:py-9" aria-label="Clients">
        <Marquee speed={45} gapClassName="gap-10 md:gap-14">
          {projects.map((project, index) => (
            <span key={project.slug} className="flex items-center gap-10 whitespace-nowrap md:gap-14">
              <span
                className={
                  index % 2
                    ? "font-serif text-4xl italic tracking-[-0.02em] md:text-6xl"
                    : "font-display text-4xl font-semibold tracking-[-0.05em] md:text-6xl"
                }
              >
                {project.clientName}
              </span>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
