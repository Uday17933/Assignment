import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-blue-950/10 px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-wide">
            Workflow Automation Platform
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Automate Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Business
            </span>{" "}
            Today
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Stop wasting time on repetitive tasks. Autobotwa streamlines your
            workflows, increases productivity, and lets your team focus on what
            matters most.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8"
          >
            Start Free Trial
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 bg-transparent"
          >
            Watch Demo
          </Button>
        </div>

        <div className="pt-12 grid grid-cols-3 gap-4 sm:gap-8 text-center">
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-blue-400">10K+</p>
            <p className="text-foreground/60 text-sm mt-2">Active Users</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-blue-400">95%</p>
            <p className="text-foreground/60 text-sm mt-2">Time Saved</p>
          </div>
          <div>
            <p className="text-3xl sm:text-4xl font-bold text-blue-400">24/7</p>
            <p className="text-foreground/60 text-sm mt-2">Support</p>
          </div>
        </div>

        <div className="pt-8">
          <img
            src="./automation-dashboard-interface.jpg"
            alt="Autobotwa Dashboard"
            className="w-full rounded-2xl shadow-2xl border border-blue-500/20"
          />
        </div>
      </div>
    </section>
  );
}
