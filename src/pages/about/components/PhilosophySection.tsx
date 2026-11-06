import React from 'react';
import Icon from '../../../components/AppIcon';

const PhilosophySection = () => {
  const philosophyPrinciples = [
    {
      icon: "Target",
      title: "Business Impact First",
      description: "Every line of code should serve a business purpose. I focus on solutions that drive revenue, reduce costs, or improve user experience—not just technical elegance for its own sake."
    },
    {
      icon: "Shield",
      title: "Reliability Over Novelty",
      description: "Proven technologies and battle-tested patterns trump the latest trends. Your users don't care about your tech stack—they care that your product works flawlessly every time."
    },
    {
      icon: "Zap",
      title: "Speed Meets Quality",
      description: "Fast delivery doesn't mean cutting corners. Through efficient workflows and smart architecture decisions, I deliver production-ready solutions quickly without sacrificing quality."
    },
    {
      icon: "Users",
      title: "Clear Communication",
      description: "Technical jargon has its place—but not in client conversations. I translate complex technical concepts into business language that stakeholders can understand and act upon."
    },
    {
      icon: "TrendingUp",
      title: "Scalability by Design",
      description: "Today's solution should support tomorrow's growth. I architect systems that scale gracefully, avoiding the costly rewrites that plague many fast-growing companies."
    },
    {
      icon: "Heart",
      title: "Long-term Partnership",
      description: "I'm not just building a project—I'm building a relationship. My success is measured by your continued success, not just project completion."
    }
  ];

  return (
    <section aria-labelledby="philosophy-heading" className="relative bg-background py-14 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-14">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <Icon name="Lightbulb" size={16} className="text-primary" />
            <span className="text-xs font-semibold tracking-wide text-primary sm:text-sm">Core Values</span>
          </div>
          <h2 id="philosophy-heading" className="mb-4 text-3xl font-bold font-heading leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            My Development Philosophy
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
            These principles guide every project I take on, every decision I make, and every line of code I write. They're not just words—they're commitments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:auto-rows-fr sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {philosophyPrinciples.map((principle, index) => (
            <article
              key={principle.title}
              aria-labelledby={`philosophy-principle-${index}`}
              className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-xl sm:p-7 lg:p-8"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
              <div className="mb-6 flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20 sm:h-14 sm:w-14">
                  <Icon name={principle.icon} size={25} className="text-primary" />
                </div>
                <span aria-hidden="true" className="text-xs font-semibold tracking-widest text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 id={`philosophy-principle-${index}`} className="mb-3 min-w-0 break-words text-xl font-bold font-heading leading-7 tracking-tight text-foreground sm:min-h-[3.5rem]">
                {principle.title}
              </h3>
              <p className="min-w-0 flex-1 break-words text-sm leading-7 text-muted-foreground sm:text-base">
                {principle.description}
              </p>
              <div aria-hidden="true" className="mt-6 h-1 w-10 rounded-full bg-primary/30 transition-colors duration-300 group-hover:bg-primary/70" />
            </article>
          ))}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-accent/10 p-6 sm:mt-10 sm:p-8 lg:mt-12 lg:p-10">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:gap-6 lg:gap-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground sm:h-14 sm:w-14">
              <Icon name="Quote" size={26} />
            </div>
            <div className="min-w-0 flex-1">
              <blockquote className="mb-3 text-lg font-semibold leading-relaxed tracking-tight text-foreground sm:text-xl lg:text-2xl">
                "I don't just love to code—I love to solve problems that matter."
              </blockquote>
              <p className="max-w-4xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                This isn't about technical perfection for its own sake. It's about creating solutions that make a real difference in people's lives and businesses' bottom lines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;