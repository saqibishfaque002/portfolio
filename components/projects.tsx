"use client"

import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Database, Zap, DollarSign, ShoppingCart, ShieldCheck, Landmark, BarChart3, FileText, Calculator } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function Projects() {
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

  const projects = [
    {
      icon: ShoppingCart,
      slug: "offline-pos-system",
      title: "Offline POS with Real-time Online Sync",
      description:
        "Architected an offline-first Laravel POS that keeps order punching running without internet and syncs to the cloud in real time once connectivity returns, keeping businesses operational.",
      features: ["Order punching without internet", "Real-time sync when back online", "Local database caching"],
      tags: ["Laravel", "MySQL", "Offline-First", "POS", "Sync"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: ShieldCheck,
      slug: "multivendor-api-platform",
      title: "JWT-Secured Multivendor API Platform",
      description:
        "Designed and secured a REST API platform that lets multiple third-party vendors submit orders into the POS, with JWT authentication and automatic vendor identification.",
      features: ["JWT authentication", "Automatic vendor identification", "Multivendor order management", "REST API design"],
      tags: ["Laravel", "REST APIs", "JWT", "API Security"],
      color: "from-green-500 to-teal-500",
    },
    {
      icon: Database,
      slug: "microsoft-dynamics-integration",
      title: "Microsoft Dynamics Ledger Integration",
      description:
        "Automated day-end financial reporting by posting daily transaction ledgers to Microsoft Dynamics, with accurate credit and debit entries.",
      features: ["Automated day-end posting", "Credit & debit management", "Transaction reconciliation"],
      tags: ["Microsoft Dynamics", "Laravel", "ERP", "Financial Systems"],
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      slug: "realtime-order-tracking-kds",
      title: "Real-time Order Tracking & Kitchen Display System",
      description:
        "Delivered Firebase-powered real-time order tracking and a Kitchen Display System (KDS) that keeps front-of-house and kitchen in sync on every order.",
      features: ["Real-time order tracking", "Kitchen Display System (KDS)", "Live status updates", "Multi-device sync"],
      tags: ["Firebase", "Real-time", "Laravel", "KDS"],
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Landmark,
      slug: "hbl-insurance-policy-portal",
      title: "HBL Insurance Policy Portal",
      description:
        "Delivered a secure Laravel portal for HBL (Habib Bank Limited) customers to view, approve or cancel their insurance policies.",
      features: ["Secure customer access", "View, approve & cancel policies", "REST API integrations"],
      tags: ["Laravel", "MySQL", "Banking", "Security"],
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: DollarSign,
      slug: "split-bill-pre-ordering-loyalty",
      title: "Split Bill, Pre-Ordering & Loyalty Points",
      description:
        "Engineered a Split Bill system across multiple payment methods, adopted by 200+ merchants, alongside Pre-Ordering, Loyalty Points and Rider Delivery modules in the core POS.",
      features: [
        "Split Bill across multiple payment methods",
        "Adopted by 200+ merchants",
        "Pre-orders with instant notifications",
        "Loyalty Points & Rider Delivery modules",
      ],
      tags: ["Laravel", "POS", "Payments", "F&B"],
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: BarChart3,
      slug: "inventory-stock-reconciliation",
      title: "Multi-branch Inventory & Stock Reconciliation",
      description:
        "Architected the reporting suite and MySQL stock reconciliation between sales and finished-goods inventory across all branches, using Redis caching and Laravel queues.",
      features: [
        "Stock reconciliation across branches",
        "Sales analysis & branch comparison",
        "Category matrix, item tracking & counter closing",
        "Redis caching & Laravel queues",
      ],
      tags: ["MySQL", "Redis", "Laravel Queues", "Reporting"],
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Calculator,
      slug: "finance-ledger-system",
      title: "Finance Ledger System",
      description:
        "Unified ledger for purchases, stock adjustments, refunds and order punching, feeding day-end accounting.",
      features: ["Purchases & stock adjustments", "Refunds & order punching", "Day-end accounting feed"],
      tags: ["Laravel", "MySQL", "Accounting", "ERP"],
      color: "from-emerald-500 to-green-600",
    },
    {
      icon: FileText,
      slug: "jgi-reinsurance-admin-panel",
      title: "JGI Re-Insurance Admin Panel",
      description:
        "Oracle DB integrated portal automating policy retrieval, re-insurance processing and reporting.",
      features: ["Oracle DB integration", "Automated policy retrieval", "Re-insurance processing & reporting"],
      tags: ["Laravel", "Oracle DB", "Insurance", "Automation"],
      color: "from-red-500 to-pink-500",
    },
  ]

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-4 bg-muted/50">
      <div className="container mx-auto max-w-7xl">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge variant="outline" className="mb-4">
            Portfolio
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">What I&apos;ve Built</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Production PHP & Laravel systems I&apos;ve architected and delivered across POS, SaaS, payment
            integrations and banking.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <article key={project.slug} id={project.slug} className="scroll-mt-24">
              <Card
                className={`h-full overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`h-32 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)]" />
                  <project.icon aria-hidden="true" className="w-16 h-16 text-white relative z-10" />
                </div>

                <CardHeader>
                  <h3 className="leading-none font-semibold text-xl group-hover:text-primary transition-colors">{project.title}</h3>
                  <CardDescription className="leading-relaxed">{project.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Features list */}
                  <div className="space-y-1.5">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
