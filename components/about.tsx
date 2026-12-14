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
      company: "Indolj (a SYMITS company)",
      period: "Dec 2026 - Present",
      description:
        "Own critical modules of a multi-branch restaurant POS SaaS end to end, from system design and API architecture to deployment and production support. Coordinate daily development work across the team.",
      achievements: [
        "Integrated card payment terminals with the POS via REST APIs, with error handling, transaction logging and failure analysis to improve payment reliability",
        "Delivered real-time modules: Kitchen Display System (KDS), digital menu ordering, online order management and table management",
        "Designed sales and inventory reporting: sales analysis, branch comparison, category matrix, item tracking and counter closing",
        "Engineered complex MySQL queries to reconcile sales against finished-goods inventory across branches, protecting data integrity",
        "Resolved race conditions in order punching and delivered platform security updates",
        "Coordinate daily development tasks for the team and own production support",
      ],
    },
    {
      icon: Briefcase,
      title: "Software Engineer",
      company: "Indolj (a SYMITS company)",
      period: "Feb 2024 - Dec 2026",
      description:
        "Delivered core modules of a multi-branch restaurant POS SaaS, integrating Microsoft Dynamics, QuickBooks and third-party ordering and loyalty platforms.",
      achievements: [
        "Architected an offline-first POS with real-time cloud sync, keeping businesses operational without internet",
        "Automated day-end ledger posting to Microsoft Dynamics, including credit and debit management",
        "Integrated Firebase real-time architecture for instant order tracking",
        "Secured multivendor order intake with JWT-based API authentication and automatic vendor identification",
        "Integrated QuickBooks for real-time customer invoicing and merchant financial management",
        "Designed and delivered a Queue/Table Management System for fine dining workflows",
        "Designed an item-specific loyalty engine supporting promotional rules (e.g., buy 5 coffees, get 1 free)",
        "Delivered Split Bill and Pre-Ordering systems with real-time notifications for customers and cashiers",
        "Designed a Finance Ledger System covering purchases, stock adjustments, order processing and refunds",
      ],
    },
    {
      icon: Briefcase,
      title: "Senior Web Developer",
      company: "Orio Technologies Pvt. Ltd.",
      period: "Jun 2021 - Feb 2024",
      description:
        "Led architecture and development of Laravel applications, including real-time communication, middleware and banking-sector integrations.",
      achievements: [
        "Improved application response times by 40% through MySQL query optimisation, indexing and schema improvements",
        "Architected a Laravel middleware that pulls data from external servers, runs user verification and posts validated data to destination systems via REST APIs",
        "Delivered a secure insurance policy portal for HBL (Habib Bank Limited) customers to view, approve or cancel policies",
        "Designed REST APIs for third-party system integrations and data exchange",
        "Delivered a real-time admin-to-manager messaging system using PHP, jQuery and MySQL",
        "Established code review processes and mentored junior developers on Laravel best practices",
      ],
    },
    {
      icon: Briefcase,
      title: "Web Developer Intern",
      company: "Orio Technologies Pvt. Ltd.",
      period: "Jan 2021 - May 2021",
      description: "Five-month internship delivering production features in PHP and Laravel.",
      achievements: [
        "Delivered features for client-facing Laravel applications (MVC, routing, middleware, Eloquent ORM)",
        "Designed MySQL schemas and queries for relational data models",
      ],
    },
  ]

  const education = [
    {
      degree: "B.S Computer Science",
      institution: "Virtual University of Pakistan",
      period: "2019 - 2023",
    },
    {
      degree: "B.Com",
      institution: "University of Sindh",
      period: "Completed",
    },
  ]

  const certifications: { title: string; href?: string }[] = [
    {
      title: "Strategic Planning in the AI Age - Life Global, Dec 2026",
      href: "https://www.life-global.org/certificate/e225131e-1544-48b2-9e2b-41c7bd49e422",
    },
    { title: "Appreciation Letter from SYMITS for outstanding contributions" },
    { title: "Laravel API Development Mastery - Udemy" },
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
              Senior Software Engineer with 4+ years of experience designing and scaling production-grade PHP & Laravel
              systems for restaurants, retail and banking — from multi-branch POS platforms serving hundreds of daily
              orders to secure portals used by HBL customers nationwide.
            </p>
            <p>
              I focus on the problems that matter to the business: reliability, performance and clean architecture. I own
              features end to end, from system design and API architecture to deployment and production support, and I
              coordinate daily development work across the team.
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
