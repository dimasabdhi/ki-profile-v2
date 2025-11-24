import { motion } from 'framer-motion';
import { HiCheckCircle, HiLightningBolt, HiShieldCheck, HiGlobe } from 'react-icons/hi';

const WhyUs = () => {
  const reasons = [
    {
      icon: HiShieldCheck,
      title: 'Japanese Quality Standards',
      description: 'As an affiliate of Kiyokuni Industry Co., Ltd. Japan, we maintain the highest quality standards in every process.',
    },
    {
      icon: HiCog,
      title: 'Advanced Technology',
      description: 'State-of-the-art machinery and equipment ensuring precision and efficiency in manufacturing.',
    },
    {
      icon: HiLightningBolt,
      title: 'Fast Lead Time',
      description: 'Efficient production processes and project management to meet your tight deadlines.',
    },
    {
      icon: HiGlobe,
      title: 'Trusted by Multinationals',
      description: 'Serving leading companies in automotive, electronics, and office automation industries.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-sky-600">Kiyokuni?</span>
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Your trusted partner for precision manufacturing solutions
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full transform hover:-translate-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <reason.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Import HiCog yang kurang
import { HiCog } from 'react-icons/hi';

export default WhyUs;