import Image from "next/image";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="bg-background min-h-svh lg:h-svh lg:overflow-hidden">
      <div className="bg-background min-h-svh w-full lg:flex lg:h-full lg:flex-col">
        <header className="border-border bg-background shrink-0 border-b">
          <div className="mx-auto flex min-h-18 w-full items-center justify-center px-6 py-2">
            <a
              href="https://aeva.asn.au/"
              aria-label="Australian Electric Vehicle Association home"
              className="border-border bg-background focus-visible:ring-primary flex items-center gap-4 rounded-md border px-5 py-2 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
            >
              <Image
                src="/aeva-logo-inline.svg"
                alt="Australian Electric Vehicle Association"
                width={240}
                height={60}
                priority
                className="h-9 w-auto"
              />
              <span className="border-border text-foreground hidden border-l pl-4 text-sm font-semibold sm:block">
                Elections page
              </span>
            </a>
          </div>
        </header>

        <section className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:px-16 lg:py-4">
          <div className="border-border bg-secondary text-secondary-foreground relative flex min-h-56 items-center justify-center overflow-hidden rounded-md border px-6 py-8 text-center shadow-sm lg:min-h-0 lg:flex-1 lg:px-10">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-12 overflow-hidden lg:h-16"
            >
              <div className="bg-primary absolute inset-0 [clip-path:polygon(0_0,56%_0,42%_100%,0_55%)]" />
              <div className="bg-accent absolute inset-0 [clip-path:polygon(42%_0,100%_0,100%_45%,61%_100%)]" />
              <div className="bg-secondary-foreground absolute inset-0 opacity-65 [clip-path:polygon(0_0,39%_0,62%_100%,23%_48%)]" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.18em] uppercase">
                AEVA elections
              </p>
              <h1 className="mt-3 text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-tight">
                Information and voting summary
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-[clamp(0.9375rem,1.6vw,1.0625rem)] leading-relaxed">
                Review current election information, then sign in below with
                your email and secure one-time code. No password is required.
              </p>
            </div>
          </div>

          <div className="border-border bg-background mx-auto mt-5 w-full max-w-md rounded-md border px-[clamp(1.25rem,4vw,2rem)] py-[clamp(1.5rem,4vw,2rem)] shadow-md lg:mt-4 lg:shrink-0">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
