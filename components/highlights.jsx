const highlights = [
  {
    title: "Trusted by Industry Leaders",
    items: ["TechCorp", "InnovateCo", "FutureSystems", "CloudFirst"],
    stat: "98% faster workflows",
  },
  {
    title: "Customer Success Stories",
    items: [
      "Reduced manual work by 80%",
      "Increased team productivity",
      "Cut operational costs in half",
      "Improved error detection",
    ],
    stat: "300% ROI average",
  },
]

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="py-20 sm:py-32 bg-gradient-to-b from-background to-blue-950/5 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {highlights.map((section, index) => (
            <div key={index} className="space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">{section.title}</h2>
                <p className="text-lg font-semibold text-blue-400">{section.stat}</p>
              </div>
              <div className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center gap-4 p-4 rounded-lg bg-blue-950/20 border border-blue-500/10 hover:border-blue-500/30 transition-colors"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                    <p className="text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {[
            { label: "Global Users", value: "50K+" },
            { label: "Automations Run", value: "1B+" },
            { label: "Uptime", value: "99.9%" },
            { label: "Team Response", value: "< 1h" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-lg bg-blue-950/20 border border-blue-500/10">
              <p className="text-2xl sm:text-3xl font-bold text-blue-400">{stat.value}</p>
              <p className="text-foreground/70 text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
