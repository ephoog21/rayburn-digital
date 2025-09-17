'use client';

import { motion } from 'framer-motion';
import { Calendar, FileText, Truck, Settings } from 'lucide-react';
import Link from 'next/link';

interface ServiceCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
}

const services: ServiceCard[] = [
  {
    icon: Calendar,
    title: 'Scheduling Automation',
    description: 'Streamline your calendar management, appointment booking, and staff scheduling with intelligent automation that saves time and reduces conflicts.',
    href: '/services/scheduling'
  },
  {
    icon: FileText,
    title: 'Form & Application Processing',
    description: 'Transform your digital forms with automated validation, smart data entry, and seamless processing workflows that eliminate manual errors.',
    href: '/services/forms'
  },
  {
    icon: Truck,
    title: 'Supply Chain Automation',
    description: 'Optimize your ordering processes, inventory management, and supplier relationships with automated workflows that keep your business running smoothly.',
    href: '/services/supply-chain'
  },
  {
    icon: Settings,
    title: 'Custom Workflow Solutions',
    description: 'Get tailored automation solutions designed specifically for your unique business needs, processes, and industry requirements.',
    href: '/services/custom-workflows'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5
    }
  }
};

const iconVariants = {
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      stiffness: 300,
      damping: 20
    }
  }
};

export default function Services() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Our Automation Solutions
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Streamline your business operations with our comprehensive automation services,
            designed to save time, reduce errors, and boost productivity.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-700 h-full flex flex-col">
                {/* Icon */}
                <motion.div
                  className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors duration-300"
                  variants={iconVariants}
                  whileHover="hover"
                >
                  <service.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </motion.div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <h3 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 flex-1">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200 group/link"
                  >
                    Learn More
                    <motion.svg
                      className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </motion.svg>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Don&apos;t see exactly what you need? We create custom automation solutions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Get Custom Solution
          </Link>
        </motion.div>
      </div>
    </section>
  );
}