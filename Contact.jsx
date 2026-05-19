import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Youtube } from 'lucide-react';

const contactInfo = [
  { icon: <Mail size={24} className="text-gray-400" />, label: 'Email Address', value: 'youremail@example.com' },
  { icon: <Phone size={24} className="text-gray-400" />, label: 'Phone Number', value: '+1 (123) 456-7890' },
  { icon: <MapPin size={24} className="text-gray-400" />, label: 'Location', value: 'Addis Ababa, Ethiopia' },
];

const socialLinks = [
  { icon: <Github size={24} />, href: 'https://github.com/brave12-3' },
  { icon: <Youtube size={24} />, href: 'https://youtube.com' },
  { icon: <Linkedin size={24} />, href: 'https://linkedin.com' }
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const formVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.3 } },
};

const infoVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.5 } },
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-24 bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight text-white">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
            I’m always open to new opportunities, collaborations, and conversations.
          </p>
          <div className="w-24 h-1 bg-gray-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <motion.div
          ref={ref}
          variants={sectionVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="bg-gray-800/50 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-700
            grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Contact Form */}
          <motion.form
            variants={formVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col">
              <label htmlFor="name" className="text-sm font-medium mb-1 text-gray-400">Your Name</label>
              <input
                type="text"
                id="name"
                name="user_name"
                className="p-3 bg-gray-900 rounded-lg border border-gray-700
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email" className="text-sm font-medium mb-1 text-gray-400">Email Address</label>
              <input
                type="email"
                id="email"
                name="user_email"
                className="p-3 bg-gray-900 rounded-lg border border-gray-700
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="message" className="text-sm font-medium mb-1 text-gray-400">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                className="p-3 bg-gray-900 rounded-lg border border-gray-700
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold
                hover:bg-blue-700 transition-colors transform hover:scale-105"
            >
              Send Message
            </button>
          </motion.form>

          {/* Contact Information */}
          <motion.div
            variants={infoVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-8 lg:p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
            <div className="flex flex-col gap-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="bg-gray-700/50 p-3 rounded-full">{item.icon}</div>
                  <div>
                    <div className="text-sm font-medium text-gray-400">{item.label}</div>
                    <a href={item.label === 'Email Address' ? `mailto:${item.value}` : '#'} className="text-lg font-semibold text-white hover:text-blue-400 transition-colors">
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-white mt-8 mb-4">Connect with me</h3>
            <div className="flex gap-6 text-gray-400">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors transform hover:scale-110"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}