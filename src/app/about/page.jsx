'use client';
import { motion } from 'framer-motion';
import { RiMentalHealthLine, RiTeamLine, RiHandHeartLine } from 'react-icons/ri';

export default function AboutUs() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-gray-600 mb-8 text-center"
          >
            About Truetalk
          </motion.h1>

          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="space-y-12"
          >
            {/* Your Mental Health Partner Section */}
            <motion.section
              variants={fadeInUp}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-blue-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <RiMentalHealthLine className="w-12 h-12 text-blue-600" />
                <h2 className="text-2xl md:text-3xl font-semibold  bg-clip-text">
                  Your Mental Health Partner
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Truetalk, we believe that mental well-being is just as important as physical health.
                In today’s fast-paced world, stress, anxiety, and emotional challenges can feel
                overwhelming—but you don’t have to face them alone.
              </p>
            </motion.section>

            {/* What We Offer Section */}
            <motion.section
              variants={fadeInUp}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-blue-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <RiTeamLine className="w-12 h-12 text-blue-600" />
                <h2 className="text-2xl md:text-3xl font-semibold">
                  What We Offer
                </h2>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Our services are designed to offer accessible, professional, and
                confidential support, tailored to your needs.
              </p>

              <div className="space-y-10">
                <motion.div
                  variants={fadeInUp}
                  className="pl-4 border-l-4 border-blue-200"
                >
                  <h3 className="text-xl font-bold mb-4">
                    1. Professional Counseling Sessions
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Our trained professionals provide one-on-one counseling to help you navigate life’s
                    challenges, including stress, anxiety, relationship issues, career struggles, and personal
                    growth.
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <strong>Confidentiality</strong> – Your privacy is our priority
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <strong>Affordability</strong> – Quality support at reasonable prices
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <strong>Convenience</strong> – Flexible online sessions
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  variants={fadeInUp}
                  className="pl-4 border-l-4 border-blue-200"
                >
                  <h3 className="text-xl font-bold mb-4">
                    2. A Safe and Supportive Space
                  </h3>
                  <p className="text-gray-600">
                    Built on trust and empathy, we provide a judgment-free environment for expert
                    guidance or a listening ear on your journey to better mental health.
                  </p>
                </motion.div>
              </div>
            </motion.section>

            {/* Our Mission Section */}
            <motion.section
              variants={fadeInUp}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-blue-100 text-center"
            >
              <div className="flex items-center gap-4 mb-6 justify-center">
                <RiHandHeartLine className="w-12 h-12 text-blue-600" />
                <h2 className="text-2xl md:text-3xl font-semibold">
                  Our Mission
                </h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Breaking the stigma around mental health by making emotional support accessible
                to everyone. Whether you need expert guidance or a space to express yourself,
                Truetalk is here for you.
              </p>
              <p className="text-lg text-blue-600 font-medium">
                Start your journey to a healthier mind today
              </p>
            </motion.section>
          </motion.div>
        </div>
      </main>
    </div>
  );
}