'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiMessageSquare, FiPhone } from 'react-icons/fi';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';
import PageLoader from '@/components/PageLoader';
import Link from 'next/link';

export default function ContactUs() {
  const { user, userEmail } = useAuth();
  const [loading, setLoading] = useState(false)
  const [formData1, setFormData1] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData1((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)

    const formData = new FormData();

    // Append form fields
    Object.entries(formData1).forEach(([key, value]) => {
      formData.append(key, value);
    });

    // ✅ Custom email flags
    // formData.append("fromEmail", userEmail ?? formData1.email);
    formData.append("subject", "Recived a message via conetct us ");
    formData.append("Message", `
        <p><strong>Name:</strong> ${formData1.name}</p>
        <p><strong>Email:</strong> ${userEmail ?? formData1.email}</p>
        <p><strong>Phone:</strong> ${formData1.phone}</p>
        <p><strong>Message:</strong> ${formData1.message}</p>
    `);
    formData.append("sendToOfficial", "true");
    try {
      await fetch("/api/email", {
        method: "POST",
        body: formData,
      });

      setLoading(false);
      toast.success("Message sent successfully");
      setSubmitted(true);
    } catch (error) {
      toast.error("Error sending email:", error);
    }

    setFormData1({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };


  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (loading) return <PageLoader />

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
            >
              Get in Touch
            </motion.h1>
            <p className="text-lg text-gray-600">We're here to help and answer any questions</p>
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-blue-100"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-green-50 p-6 rounded-xl text-green-700 flex items-center gap-3 mb-6"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>Thank you! Your message has been sent successfully.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div variants={fadeIn}>
                  <label className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 " />
                    <input
                      type="text"
                      name="name"
                      value={formData1.name}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500  outline-none transition"
                      placeholder="John Doe"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeIn}>
                  <label className="block text-sm font-medium  mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 " />
                    <input
                      type="email"
                      name="email"
                      value={userEmail ?? formData1.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      placeholder="john@example.com"
                    />
                  </div>
                </motion.div>
                <motion.div variants={fadeIn}>
                  <label className="block text-sm font-medium  mb-2">
                    Phone
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 " />
                    <input
                      type="tel"
                      name="phone"
                      value={formData1.phone || ""}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      placeholder="Enter Your Mobile "
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeIn}>
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-3 top-4" />
                    <textarea
                      name="message"
                      rows="4"
                      value={formData1.message}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                </motion.div>

                <motion.div variants={fadeIn}>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-all transform hover:scale-[1.02]"
                  >
                    Send Message
                  </button>
                </motion.div>
              </form>
            )}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-10 pt-8 border-t border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
                📞 Other Contact Options
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <div className="bg-white shadow-md rounded-lg p-6 text-center border border-blue-100">
                  <FiMail className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">Email Us</p>
                  <Link
                    href="mailto:hemang@truetalk.co.in"
                    className="mt-1 text-blue-700 hover:underline font-medium break-words"
                  >
                    hemang@truetalk.co.in
                  </Link>
                </div>
              </div>
            </motion.div>


          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}