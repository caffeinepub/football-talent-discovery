export default function HowItWorksSection() {
  const steps = [
    {
      icon: '/assets/generated/icon-search.dim_128x128.png',
      title: 'Create Your Profile',
      description: 'Players register and create detailed profiles showcasing their skills, statistics, and video highlights.',
    },
    {
      icon: '/assets/generated/icon-analytics.dim_128x128.png',
      title: 'Get Discovered',
      description: 'Professional scouts search and filter players based on position, age, nationality, and performance metrics.',
    },
    {
      icon: '/assets/generated/icon-network.dim_128x128.png',
      title: 'Connect & Succeed',
      description: 'Scouts connect with promising players, opening doors to trials, contracts, and professional opportunities.',
    },
  ];

  return (
    <section className="bg-gradient-to-b from-muted/20 to-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            How It <span className="text-pitch-green">Works</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Three simple steps to kickstart your football career
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="group relative text-center">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-pitch-green/20 blur-xl transition-all group-hover:bg-pitch-green/30" />
                  <img
                    src={step.icon}
                    alt={step.title}
                    className="relative h-24 w-24 object-contain transition-transform group-hover:scale-110"
                  />
                </div>
              </div>
              <div className="absolute left-1/2 top-12 hidden h-0.5 w-full -translate-y-1/2 bg-gradient-to-r from-pitch-green to-transparent md:block md:last:hidden" />
              <div className="mb-2 text-sm font-bold text-pitch-green">Step {index + 1}</div>
              <h3 className="mb-3 text-xl font-bold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
