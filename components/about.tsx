"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useRef, useState } from "react"
import { Briefcase, GraduationCap, Award, TrendingUp, ExternalLink } from "lucide-react"

export function About() {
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

  const experience = [
    {
      icon: Briefcase,
      title: "Senior Software Engineer",
      company: "Indolj Pvt. Ltd.",
      period: "Jul 2025 - Present",
      description:
        "Own end-to-end architecture, code reviews, PHPUnit testing and production reliability of a multi-branch restaurant POS and ERP SaaS. Lead daily planning and delivery for a 7-member development team.",
      achievements: [
        "Spearheaded card payment terminal (Keenu) integration via REST APIs, with transaction logging, error handling and failure analysis",
        "Architected the reporting suite (sales analysis, branch comparison, category matrix, item tracking, counter closing) using Redis caching and Laravel queues",
        "Engineered MySQL stock reconciliation between sales and finished-goods inventory across all branches",
        "Eliminated race conditions in digital menu order punching and drove platform-wide security hardening",
        "Manage Linux servers with Docker, Nginx, AWS EC2 and VMs, and ship releases through CI/CD pipelines on GitHub Actions",
        "Implemented production monitoring with Grafana and Loki, using centralised logs to trace and resolve payment and order failures",
        "Use AI coding agents (Claude Code, GitHub Copilot) for code generation, refactoring, debugging and log analysis",
      ],
    },
    {
      icon: Briefcase,
      title: "Software Engineer",
      company: "Indolj Pvt. Ltd.",
      period: "Feb 2024 - Jul 2025",
      description:
        "Delivered core modules of a multi-branch restaurant POS SaaS, from offline ordering and real-time kitchen operations to ERP and accounting integrations.",
      achievements: [
        "Engineered JWT-based API authentication enabling multiple third-party vendors to transmit orders securely with automatic vendor identification",
        "Architected an Offline POS supporting order punching without internet connectivity and automatic sync on reconnection",
        "Integrated Microsoft Dynamics for automated day-end ledger posting, managing debit and credit entries",
        "Integrated QuickBooks with the POS to post sales invoices and journal entries automatically, configurable per transaction or as an end-of-day batch",
        "Built a Kitchen Display System (KDS) streamlining real-time kitchen operations and order fulfilment",
        "Deployed Firebase real-time order tracking, significantly reducing operational delays",
        "Designed a Queue and Table Management System optimised for fine-dining restaurant workflows",
        "Engineered a Split Bill system across multiple payment methods, adopted by 200+ merchants",
        "Launched Pre-Ordering with instant notifications, plus Loyalty Points and Rider Delivery modules in the core POS",
        "Architected a dynamic sales dashboard with charts, sales summaries, branch tables and food-costing formulas",
      ],
    },
    {
      icon: Briefcase,
      title: "Web Developer",
      company: "Orio Technologies Pvt. Ltd., Karachi",
      period: "Jun 2021 - Feb 2024",
      description:
        "Built Laravel applications for banking, insurance and e-learning clients, with secure portals, middleware and third-party API integrations.",
      achievements: [
        "Built a secure policy management portal for HBL (Habib Bank Limited) enabling customers to view, approve and cancel insurance policies",
        "Architected a Laravel middleware bridge retrieving data from external servers, running user verification and posting validated data via REST APIs",
        "Automated Oracle DB policy data retrieval and re-insurance processing for the JGI Re-Insurance admin panel",
        "Optimised MySQL queries and applied strategic indexing, improving application performance by 40%",
        "Designed and exposed RESTful APIs for third-party integrations and data exchange",
        "Integrated the Stripe payment gateway into URS Learn (e-learning platform) with PCI-compliant practices",
        "Created a real-time admin-to-manager communication module using PHP, jQuery and MySQL",
      ],
    },
  ]

  const education = [
    {
      degree: "BS Computer Science (In Progress)",
      institution: "Virtual University of Pakistan",
      period: "Mar 2024 - Present",
    },
    {
      degree: "Bachelor of Commerce",
      institution: "University of Sindh, Hyderabad",
      period: "2019 - 2021",
    },
  ]

  const certifications: { title: string; href?: string }[] = [
    {
      title: "Strategic Planning in the AI Age - HP Life Global, 2026",
      href: "https://www.life-global.org/certificate/e225131e-1544-48b2-9e2b-41c7bd49e422",
    },
    { title: "Appreciation Letter from Indolj management" },
    { title: "Laravel API Development Mastery - Udemy" },
    { title: "PHP Laravel: Build Amazing Restaurant Management System - Udemy" },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-24 px-4 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge variant="outline" className="mb-4">
            About Me
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Engineering Experience</h2>
          <div className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed space-y-4">
            <p>
              Senior Software Engineer with 5+ years architecting and scaling mission-critical PHP and Laravel
              platforms across restaurant-tech SaaS and banking, from multi-branch POS ecosystems used by 200+ merchants
              to a secure policy portal for HBL customers.
            </p>
            <p>
              I bring end-to-end ownership, from system design and API architecture to performance engineering, payment
              gateway integrations and production reliability. I lead a 7-member development team and actively use
              AI-assisted engineering.
            </p>
          </div>
        </div>

        <div className="space-y-6 mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-6 h-6 text-primary" />
            <h3 className="text-2xl font-bold">Professional Experience</h3>
          </div>

          <div className="space-y-8">
            {experience.map((job, index) => (
              <Card
                key={index}
                className={`p-8 border-l-4 border-l-primary transition-all duration-700 hover:shadow-lg ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-xl font-bold mb-1">{job.title}</h4>
                    <p className="text-lg text-primary font-semibold">{job.company}</p>
                  </div>
                  <Badge variant="secondary" className="w-fit">
                    {job.period}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{job.description}</p>
                <div className="space-y-2">
                  {job.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-1">✓</span>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <h4 className="font-bold text-lg mb-2">{edu.degree}</h4>
                  <p className="text-muted-foreground">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mt-1">{edu.period}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">Certifications & Recognition</h3>
            </div>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <Card key={cert.title} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="leading-relaxed">{cert.title}</p>
                      {cert.href && (
                        <a
                          href={cert.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          View credential
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
