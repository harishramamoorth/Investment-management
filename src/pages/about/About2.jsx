import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const About2 = () => {
  return (
    <div className="w-full bg-gray-50">

      {/* Banner Section */}
      <div className="w-full h-[320px] relative">
        <img
          src="https://images.unsplash.com/photo-1581093588401-22a36b6ca9bc?auto=format&fit=crop&w=1600&q=80"
          alt="Engineering Banner"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            About Us
          </motion.h1>
        </div>
      </div>

      {/* Content Wrapper */}
      <div className="max-w-5xl mx-auto px-4 py-12">

        {/* Section 1 */}
        <motion.section
          className="mb-12 bg-white p-6 md:p-8 rounded-2xl shadow-lg"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-2xl md:text-3xl font-semibold text-green-700 mb-4"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            Company Overview – Delivering Global Engineering Solutions
          </motion.h2>

          <div className="space-y-5 text-gray-700 leading-relaxed">
            <motion.div
              className="flex items-start gap-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ChevronRight className="mt-1 text-green-600" size={18} />
              <p>
                We offer end-to-end engineering design solutions in Mechanical, Electrical,
                Civil, Instrumentation, and Information Technology — aligned with global standards.
              </p>
            </motion.div>

            <motion.div
              className="flex items-start gap-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <ChevronRight className="mt-1 text-green-600" size={18} />
              <p>
                Built on strong engineering expertise, strategic partnerships, and professional
                consulting & procurement services.
              </p>
            </motion.div>

            <motion.div
              className="flex items-start gap-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ChevronRight className="mt-1 text-green-600" size={18} />
              <p>
                We deliver globally, empowering organizations in the modern knowledge revolution.
              </p>
            </motion.div>
          </div>

          {/* Side Image */}
          <motion.img
            src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=1200&q=80"
            className="w-full h-64 object-cover rounded-xl mt-6 shadow"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            alt="Engineering Team"
          />
        </motion.section>

        {/* Section 2 */}
        <motion.section
          className="bg-white p-6 md:p-8 rounded-2xl shadow-lg"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-2xl md:text-3xl font-semibold text-green-700 mb-4"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            Future Growth Strategy
          </motion.h2>

          <div className="space-y-5 text-gray-700 leading-relaxed">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <strong className="text-gray-800">Stepping into a New Era of Global Growth</strong>
            </motion.p>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              We are expanding into additional Gulf countries as part of our broader vision for sustainable international growth.
            </motion.p>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              In FY <strong>2024–25</strong>, we surpassed a turnover of <strong>₹1.5 crore</strong>, marking a major milestone driven by our team’s dedication.
            </motion.p>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              Despite geopolitical challenges, tariff risks, and global uncertainties — our focus remains on innovation, efficiency, and strategic partnerships.
            </motion.p>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              This expansion strengthens our impact, creates new value, and reinforces our commitment as a forward-thinking, adaptable organization.
            </motion.p>

            <motion.p
              className="font-medium text-gray-900"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              Join us as we step into a stronger, more resilient, and prosperous future — together.
            </motion.p>
          </div>

          {/* Below Image */}
          <motion.img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
            className="w-full h-64 object-cover rounded-xl mt-6 shadow"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            alt="Future Strategy"
          />
        </motion.section>
      </div>
    </div>
  );
};

export default About2;
