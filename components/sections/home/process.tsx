import { homepageSteps } from "@/data/copy";

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="bg-background py-20 md:py-28">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">How it works</p>
          <h2 id="process-heading" className="display-md mt-5 max-w-xl lg:mt-7">
            From guesswork to a <em className="serif-accent">growth plan.</em>
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground lg:mt-7">
            Start with a free audit, focus on the biggest opportunity, and measure the actions that actually matter.
          </p>
        </div>

        <ol role="list" className="dark-panel divide-y divide-primary-foreground/15 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent)/0.24),transparent_65%)] px-5 py-2 sm:px-8 lg:col-span-7 xl:px-10">
          {homepageSteps.map((step) => (
            <li key={step.step} className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-3 py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-6 sm:py-8">
              <span aria-hidden="true" className="font-serif text-3xl italic leading-none text-[#a5b1ff] sm:text-[2.75rem]">
                {step.step}
              </span>
              <div>
                <h3 className="text-xl font-semibold leading-tight tracking-[-0.035em] sm:text-[1.75rem]">{step.title}</h3>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-primary-foreground/75 sm:text-base">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
