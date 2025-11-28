import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-blue-500/20 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">A</span>
              </div>
              <span className="text-lg font-bold text-foreground">Autobotwa</span>
            </div>
            <p className="text-foreground/60 text-sm">Automating business processes for over 50K users worldwide.</p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Integrations
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Security
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-blue-400 transition">
                  Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-foreground/60 text-sm">© 2025 Autobotwa. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-foreground/60 hover:text-foreground transition">
              Twitter
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-foreground transition">
              LinkedIn
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-foreground transition">
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
