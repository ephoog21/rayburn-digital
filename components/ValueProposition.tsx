"use client"

import { motion } from "framer-motion"
import { Clock, Shield, DollarSign, TrendingUp, ArrowRight, CheckCircle } from "lucide-react"
import { useEffect, useState } from "react"

interface Benefit {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  stats: string
  details: string[]
  color: string
  gradient: string
}

const benefits: Benefit[] = [
  {
    icon: Clock,
    title: "Time Savings",
    description: "Automate repetitive tasks and reclaim 40+ hours per week for strategic work that drives growth.",
    stats: "40+ hours saved weekly",
    details: [
      "Automated data entry and processing",
      "Streamlined approval workflows",
      "Smart scheduling and notifications",
      "Bulk operations and batch processing"
    ],
    color: "text-blue-600 dark:text-blue-400",
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    icon: Shield,
    title: "Error Reduction",
    description: "Eliminate human errors with precision automation that ensures 99.9% accuracy in all processes.",
    stats: "95% reduction in errors",
    details: [
      "Automated validation and verification",
      "Consistent quality control",
      "Real-time error detection",
      "Compliance monitoring"
    ],
    color: "text-green-600 dark:text-green-400",
    gradient: "from-green-500/20 to-emerald-500/20"
  },
  {
    icon: DollarSign,
    title: "Cost Efficiency",
    description: "Reduce operational costs by up to 60% while increasing output and maintaining quality standards.",
    stats: "60% cost reduction",
    details: [
      "Lower labor costs for routine tasks",
      "Reduced training and onboarding",
      "Minimized operational overhead",
      "Faster time-to-market"
    ],
    color: "text-purple-600 dark:text-purple-400",
    gradient: "from-purple-500/20 to-pink-500/20"
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    description: "Scale your operations seamlessly without proportional increases in costs or complexity.",
    stats: "300% growth capacity",
    details: [
      "Handle increased workload automatically",
      "Elastic resource allocation",
      "Global 24/7 operations",
      "Future-proof architecture"
    ],
    color: "text-indigo-600 dark:text-indigo-400",
    gradient: "from-indigo-500/20 to-blue-500/20"
  }
]

export default function ValueProposition() {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById("value-proposition")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6
      }
    }
  }

  const hoverVariants = {
    hover: {
      y: -5,
      scale: 1.02,
      transition: {
        duration: 0.3
      }
    }
  }

  return (
    <section
      id="value-proposition"
      className="relative py-24 bg-white dark:bg-slate-900 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50/50 via-transparent to-blue-50/50 dark:from-slate-800/50 dark:to-slate-900/50" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Proven Results</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Rayburn Digital
            </span>
          </h2>

          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Our intelligent automation solutions deliver measurable results across four key areas
            that matter most to your business success.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                className="group relative"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.div
                  className={`relative bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 overflow-hidden`}
                  variants={hoverVariants}
                >
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} mb-6`}
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className={`w-8 h-8 ${benefit.color}`} />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                      {benefit.title}
                    </h3>

                    {/* Stats */}
                    <div className={`text-2xl font-bold ${benefit.color} mb-4`}>
                      {benefit.stats}
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                      {benefit.description}
                    </p>

                    {/* Details list */}
                    <ul className="space-y-2 mb-6">
                      {benefit.details.map((detail, detailIndex) => (
                        <motion.li
                          key={detailIndex}
                          className="flex items-start space-x-2 text-sm text-slate-500 dark:text-slate-400"
                          initial={{ opacity: 0, x: -10 }}
                          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                          transition={{ delay: 0.5 + (index * 0.1) + (detailIndex * 0.05) }}
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Learn more link */}
                    <motion.div
                      className={`flex items-center space-x-2 ${benefit.color} font-medium cursor-pointer group-hover:underline`}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="text-sm">Learn more</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl" />
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-tr from-slate-100/20 dark:from-slate-700/20 to-transparent rounded-full blur-3xl" />
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Ready to transform your business with intelligent automation?
          </p>
          <motion.button
            className="group bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Get Started Today</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}