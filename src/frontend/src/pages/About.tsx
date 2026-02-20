import FAQSection from '../components/about/FAQSection';

export default function About() {
  return (
    <div className="flex flex-col">
      <section className="relative bg-gradient-to-br from-pitch-green to-pitch-dark py-20 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              About OWOOLAB IWE BALL
            </h1>
            <p className="text-lg leading-relaxed text-white/90 md:text-xl">
              Connecting football talent with opportunities worldwide
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl bg-card p-8 shadow-lg">
                <h2 className="mb-4 text-2xl font-bold text-pitch-green">Our Mission</h2>
                <p className="leading-relaxed text-muted-foreground">
                  To democratize football talent discovery by providing a platform where players from all backgrounds can showcase their skills and connect with scouts and clubs worldwide. We believe every talented player deserves a chance to be discovered.
                </p>
              </div>
              <div className="rounded-2xl bg-card p-8 shadow-lg">
                <h2 className="mb-4 text-2xl font-bold text-pitch-green">Our Vision</h2>
                <p className="leading-relaxed text-muted-foreground">
                  To become the world's leading football talent discovery platform, bridging the gap between undiscovered talent and professional opportunities. We envision a future where geography is no barrier to football success.
                </p>
              </div>
            </div>

            <div className="mb-16 rounded-2xl bg-gradient-to-br from-pitch-green/10 to-pitch-dark/10 p-8 md:p-12">
              <h2 className="mb-6 text-3xl font-bold">How It Works</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pitch-green text-lg font-bold text-white">
                    1
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">Players Register</h3>
                    <p className="text-muted-foreground">
                      Players create detailed profiles showcasing their skills, statistics, and video highlights.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pitch-green text-lg font-bold text-white">
                    2
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">Scouts Discover</h3>
                    <p className="text-muted-foreground">
                      Professional scouts search and filter players based on position, age, nationality, and performance metrics.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pitch-green text-lg font-bold text-white">
                    3
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">Connections Made</h3>
                    <p className="text-muted-foreground">
                      Scouts connect with promising players, opening doors to trials, contracts, and professional opportunities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </div>
  );
}
