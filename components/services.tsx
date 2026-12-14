import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AppWindow, Cloud, Code2, Database, Globe, Layers, Lightbulb, Plug } from "lucide-react"

const services = [
  { icon: Code2, title: "Custom Software Development", description: "Tailored systems built around your business workflows." },
  { icon: Globe, title: "Web Development", description: "Fast, reliable PHP & Laravel web applications." },
  { icon: AppWindow, title: "Application Development", description: "End-to-end delivery from system design to production." },
  { icon: Plug, title: "API Development", description: "Secure REST APIs and third-party integrations." },
  { icon: Database, title: "Database Development", description: "MySQL schema design, optimization and reporting." },
  { icon: Layers, title: "SaaS Development", description: "Multi-branch SaaS platforms built to scale." },
  { icon: Cloud, title: "Cloud Application Development", description: "Cloud-synced applications built for uptime." },
  { icon: Lightbulb, title: "IT Consulting", description: "Architecture and technical guidance for your product." },
]

export function Services() {
  return (
    <section id="services" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Services
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">How I Can Help</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            From architecture to production support, I build software that is reliable, performant and maintainable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="p-6 gap-3 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-t-4"
              style={{ borderTopColor: "hsl(var(--primary))" }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-1">
                <service.icon aria-hidden="true" className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold leading-tight">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
