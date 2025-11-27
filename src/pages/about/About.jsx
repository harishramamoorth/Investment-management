import React from "react";
import { ChevronRight } from "lucide-react";

const About = () => {
  return (
    <div className="w-full bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          About Us
        </h1>

        {/* Company Overview */}
        <section className="mb-12 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">
            Company Overview – Delivering Global Engineering Solutions
          </h2>
          
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p className="flex items-start gap-2">
              <ChevronRight className="mt-1 text-green-600" size={18} />
              We offer end-to-end engineering design solutions in Mechanical, Electrical, Civil, Instrumentation, and Information Technology — all aligned with global standards.
            </p>

            <p className="flex items-start gap-2">
              <ChevronRight className="mt-1 text-green-600" size={18} />
              Building on a strong foundation of engineering design expertise, strategic partnerships, and professional consulting & procurement services.
            </p>

            <p className="flex items-start gap-2">
              <ChevronRight className="mt-1 text-green-600" size={18} />
              We deliver globally to give organizations a competitive edge in the modern knowledge revolution.
            </p>
          </div>
        </section>

        {/* Future Strategy */}
        <section className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">
            Future Growth Strategy
          </h2>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p className="font-medium text-gray-800">
              Stepping into a New Era of Global Growth
            </p>

            <p>
              We are pleased to announce our ambitious plans to expand into additional Gulf countries as part of our broader vision for sustainable global growth. This move reflects our commitment to strengthening our international presence and tapping into emerging opportunities.
            </p>

            <p>
              In the financial year <strong>2024–25</strong>, we achieved a significant milestone by surpassing a turnover of <strong>₹1.5 crore</strong> — a testament to our team's hard work, resilience, and the consistent trust of clients and partners.
            </p>

            <p>
              Despite global challenges — including geopolitical tensions in the Gulf and potential US tariff increases — we remain focused on innovation, operational efficiency, and strategic collaborations to achieve even higher growth in the coming financial year.
            </p>

            <p>
              Our expansion is more than market entry; it's about creating value, amplifying our impact, and reinforcing our position as a forward-thinking, adaptable organization.
            </p>

            <p className="font-medium text-gray-800">
              Join us as we take bold steps toward a stronger, more resilient, and prosperous future — together.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
