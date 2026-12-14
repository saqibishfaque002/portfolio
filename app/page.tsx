import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Services } from "@/components/services"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"

export default function Home() {
  return (
    <>
      <header>
        <Navigation />
      </header>
      <main className="min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <footer className="px-4 pb-12 bg-muted/50">
        <div className="container mx-auto max-w-6xl pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Saqib Ishfaque. All rights reserved.</p>
            <p className="flex items-center gap-2">
              <span>Built with</span>
              <span className="text-red-500">♥</span>
              <span>using Next.js & TypeScript</span>
            </p>
          </div>
        </div>
      </footer>
      <ScrollToTop />
    </>
  )
}
