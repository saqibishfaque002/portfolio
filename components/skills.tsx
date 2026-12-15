"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useRef, useState } from "react"
import { Server, Cloud, Wrench, Database, Sparkles, FlaskConical, Layout, Store } from "lucide-react"

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      icon: Server,
      title: "Backend & Architecture",
      skills: ["PHP", "Laravel", "REST APIs", "Microservices", "Queues & Jobs", "JWT", "MVC", "System Design"],
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: Cloud,
      title: "DevOps & Monitoring",
      skills: ["Linux (Ubuntu)", "Docker", "Nginx", "AWS EC2", "VMs", "CI/CD (GitHub Actions)", "Grafana", "Loki"],
      color: "text-purple-600 dark:text-purple-400",
    },
    {
      icon: Sparkles,
      title: "AI & Productivity",
      skills: ["Claude Code", "ChatGPT", "GitHub Copilot", "Cursor", "Prompt Engineering", "AI Code Review"],
      color: "text-red-600 dark:text-red-400",
    },
    {
      icon: Database,
      title: "Database & Caching",
      skills: ["MySQL", "Query Optimisation", "Indexing", "Redis", "Oracle DB", "Firebase"],
      color: "text-green-600 dark:text-green-400",
    },
    {
      icon: Wrench,
      title: "Integrations",
      skills: ["Payment Gateways", "Stripe", "Card Terminals", "Microsoft Dynamics", "QuickBooks", "XML/SOAP"],
      color: "text-orange-600 dark:text-orange-400",
    },
    {
      icon: FlaskConical,
      title: "Testing & Tools",
      skills: ["PHPUnit", "Git", "GitHub", "Postman", "Code Review", "Agile"],
      color: "text-pink-600 dark:text-pink-400",
    },
    {
      icon: Layout,
      title: "Frontend",
      skills: ["JavaScript", "jQuery", "React.js", "Vue.js", "Bootstrap", "CodeIgniter"],
      color: "text-indigo-600 dark:text-indigo-400",
    },
    {
      icon: Store,
      title: "Domain",
      skills: ["POS Systems", "SaaS", "ERP", "Inventory Management", "Offline Sync", "Legacy System Enhancement"],
      color: "text-teal-600 dark:text-teal-400",
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge variant="outline" className="mb-4">
            Technical Skills
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">PHP, Laravel & MySQL Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            The stack and domain expertise I use to design, build and scale production systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className={`p-6 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-t-4 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ animationDelay: `${index * 100}ms`, borderTopColor: "hsl(var(--primary))" }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0`}>
                  <category.icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <h3 className="text-lg font-bold leading-tight">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs px-2 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
