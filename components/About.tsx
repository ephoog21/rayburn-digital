'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Users, TrendingUp, CheckCircle, Zap } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const features = [
    {
      icon: Target,
      title: "Precision Automation",
      description: "Tailored solutions that fit your unique business processes"
    },
    {
      icon: TrendingUp,
      title: "Measurable Results",
      description: "Track ROI and efficiency gains with detailed analytics"
    },
    {
      icon: Users,
      title: "SMB Focused",
      description: "Purpose-built for small to medium businesses"
    },
    {
      icon: Zap,
      title: "Rapid Implementation",
      description: "Quick deployment with minimal disruption to operations"
    }
  ];

  const stats = [
    { number: "50+", label: "Businesses Automated" },
    { number: "30%", label: "Average Efficiency Gain" },
    { number: "24/7", label: "System Monitoring" },
    { number: "48hr", label: "Response Time" }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              About Rayburn Digital
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Empowering businesses through{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              intelligent automation
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            We transform how small and medium businesses operate by implementing smart automation
            solutions that deliver measurable results and sustainable growth.
          </motion.p>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16"
        >
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              To democratize business automation by making intelligent solutions accessible and
              affordable for small to medium businesses, enabling them to compete effectively
              in the digital economy.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <Eye className="h-8 w-8 text-purple-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              To become the premier regional provider of automation solutions, recognized for
              our commitment to delivering measurable results and exceptional service to the
              businesses that drive our local economy.
            </p>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 sm:p-12"
        >
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Proven Results
            </h3>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Our commitment to measurable outcomes drives everything we do
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-blue-100 text-sm sm:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Commitment Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Commitment
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We believe in building long-term partnerships based on trust, transparency, and results.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-center sm:justify-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span className="text-gray-700 dark:text-gray-300">Transparent pricing</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span className="text-gray-700 dark:text-gray-300">Measurable outcomes</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span className="text-gray-700 dark:text-gray-300">Ongoing support</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}