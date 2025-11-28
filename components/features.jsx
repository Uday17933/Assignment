const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Execute workflows in milliseconds. Our optimized engine handles millions of automations daily.",
  },
  {
    icon: "⏱️",
    title: "Save 20+ Hours",
    description: "Reclaim valuable time by automating repetitive tasks. Focus on strategic work that drives growth.",
  },
  {
    icon: "🛡️",
    title: "Enterprise Security",
    description: "Bank-level encryption, compliance with SOC 2, GDPR, and ISO 27001. Your data is safe with us.",
  },
  {
    icon: "📊",
    title: "Real-Time Analytics",
    description: "Monitor automation performance with comprehensive dashboards and detailed reporting.",
  },
  {
    icon: "⚙️",
    title: "No-Code Builder",
    description: "Create complex workflows without writing a single line of code. Drag, drop, and automate.",
  },
  {
    icon: "🔗",
    title: "1000+ Integrations",
    description: "Connect to your favorite tools instantly. Pre-built integrations with popular platforms.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">Powerful Features</h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Everything you need to automate and scale your business operations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl bg-gradient-to-br from-blue-950/30 to-background border border-blue-500/20 hover:border-blue-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
