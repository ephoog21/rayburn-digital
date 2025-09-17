'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, Clock, DollarSign, Calendar, FileText, Package, TrendingUp, Users } from 'lucide-react';

const CaseStudy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const challenges = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Manual Scheduling",
      description: "Time-consuming manual scheduling leading to conflicts and inefficiencies"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Paper Forms",
      description: "Physical application forms creating administrative bottlenecks"
    },
    {
      icon: <Package className="w-6 h-6" />,
      title: "Inefficient Ordering",
      description: "Manual supply ordering resulting in waste and stockouts"
    }
  ];

  const solutions = [
    {
      icon: <Calendar className="w-6 h-6 text-green-600" />,
      title: "Automated Scheduling",
      description: "Smart scheduling system with conflict detection and optimization"
    },
    {
      icon: <FileText className="w-6 h-6 text-green-600" />,
      title: "Digital Forms",
      description: "Streamlined digital application process with instant processing"
    },
    {
      icon: <Package className="w-6 h-6 text-green-600" />,
      title: "Smart Ordering",
      description: "AI-powered supply management with predictive ordering"
    }
  ];

  const results = [
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      metric: "70%",
      label: "Time Savings",
      description: "Reduced administrative workload"
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
      metric: "0",
      label: "Scheduling Conflicts",
      description: "Eliminated double bookings"
    },
    {
      icon: <DollarSign className="w-8 h-8 text-purple-600" />,
      metric: "30%",
      label: "Cost Reduction",
      description: "Supply procurement savings"
    }
  ];

  const beforeAfterData = [
    { label: "Processing Time", before: 120, after: 15, unit: "minutes" },
    { label: "Form Completion", before: 45, after: 5, unit: "minutes" },
    { label: "Scheduling Conflicts", before: 15, after: 0, unit: "per month" },
    { label: "Supply Costs", before: 100, after: 70, unit: "% baseline" }
  ];

  return (
    <section ref={ref} className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover how we transformed a local daycare center with innovative digital solutions
          </p>
        </motion.div>

        {/* Main Case Study Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-16"
        >
          {/* Case Study Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Sunshine Daycare Center</h3>
                <p className="text-blue-100">Digital Transformation Pilot</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold">85</div>
                <div className="text-blue-100">Children Enrolled</div>
              </div>
              <div>
                <div className="text-3xl font-bold">12</div>
                <div className="text-blue-100">Staff Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold">6</div>
                <div className="text-blue-100">Months Implementation</div>
              </div>
            </div>
          </div>

          {/* Challenge, Solution, Results */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Challenges */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                    <span className="text-red-600 font-bold">!</span>
                  </div>
                  Challenges
                </h4>
                <div className="space-y-4">
                  {challenges.map((challenge, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div className="text-red-500 mt-1">{challenge.icon}</div>
                      <div>
                        <h5 className="font-semibold text-gray-900 dark:text-white">{challenge.title}</h5>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{challenge.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Solutions */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  Solutions
                </h4>
                <div className="space-y-4">
                  {solutions.map((solution, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      className="flex gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800"
                    >
                      <div className="mt-1">{solution.icon}</div>
                      <div>
                        <h5 className="font-semibold text-gray-900 dark:text-white">{solution.title}</h5>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{solution.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  Results
                </h4>
                <div className="space-y-4">
                  {results.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      className="flex gap-3 p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm"
                    >
                      <div className="mt-1">{result.icon}</div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.metric}</div>
                        <h5 className="font-semibold text-gray-700 dark:text-gray-300">{result.label}</h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{result.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16"
        >
          <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Before vs After Transformation
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {beforeAfterData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                className="text-center"
              >
                <h5 className="font-semibold text-gray-900 dark:text-white mb-4">{item.label}</h5>
                <div className="space-y-2">
                  <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
                    <div className="text-sm text-red-600 dark:text-red-400 font-medium">Before</div>
                    <div className="text-xl font-bold text-red-700 dark:text-red-300">
                      {item.before} {item.unit}
                    </div>
                  </div>
                  <div className="text-2xl">→</div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="text-sm text-green-600 dark:text-green-400 font-medium">After</div>
                    <div className="text-xl font-bold text-green-700 dark:text-green-300">
                      {item.after} {item.unit}
                    </div>
                  </div>
                </div>
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${100 - (item.after / item.before) * 100}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 1.2 + index * 0.1 }}
                  className="h-2 bg-green-500 rounded-full mt-3 mx-auto"
                />
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {Math.round(100 - (item.after / item.before) * 100)}% improvement
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Client Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-6xl font-bold text-white/30 mb-4">&quot;</div>
            <blockquote className="text-xl md:text-2xl font-medium mb-6">
              Rayburn Digital transformed our entire operation. What used to take hours now happens in minutes.
              Our staff can focus on what really matters - caring for the children - instead of drowning in paperwork.
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8" />
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">Sarah Johnson</div>
                <div className="text-blue-100">Director, Sunshine Daycare Center</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Transform Your Business?
          </h4>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Join Sunshine Daycare and other successful businesses that have revolutionized their operations with our digital solutions.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            Start Your Transformation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudy;