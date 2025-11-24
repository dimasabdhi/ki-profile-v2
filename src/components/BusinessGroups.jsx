import { motion } from 'framer-motion';
import { HiCog, HiCube, HiLightningBolt, HiCheckCircle } from 'react-icons/hi';

const BusinessGroups = () => {
  const groups = [
    {
      title: 'Press Group',
      icon: HiCog,
      gradient: 'from-sky-500 to-blue-600',
      description: 'Specialized in precision metal stamping and tooling manufacturing',
      services: [
        'Metal Stamping Parts',
        'Progressive Dies Manufacturing',
        'Precision Tooling & Jigs',
        'Press Machinery Operations',
        'Quality Control & Inspection',
        'Prototyping Services',
      ],
    },
    {
      title: 'Assembly Group',
      icon: HiCube,
      gradient: 'from-blue-600 to-indigo-600',
      description: 'Expert assembly solutions for complex industrial applications',
      services: [
        'Sub-Assembly Units',
        'Complete Product Assembly',
        'Office Automation Equipment',
        'Electronic Component Assembly',
        'Testing & Validation',
        'Packaging & Logistics',
      ],
    },
  ];

  return (
    <section id="business" className="py-20 bg-gradient-to-b from-sky-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-sky-600">Business Groups</span>
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Two specialized divisions working in harmony to deliver comprehensive manufacturing solutions
          </p>
        </motion.div>

        {/* Business Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {groups.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${group.gradient} p-8 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 opacity-10">
                    <group.icon className="text-9xl transform rotate-12" />
                  </div>
                  <div className="relative z-10">
                    <group.icon className="text-5xl mb-4" />
                    <h3 className="text-3xl font-bold mb-2">{group.title}</h3>
                    <p className="text-sky-50">{group.description}</p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <HiLightningBolt className="text-sky-500 mr-2" />
                    Core Services
                  </h4>
                  <ul className="space-y-3">
                    {group.services.map((service, idx) => (
                      <li key={idx} className="flex items-start">
                        <HiCheckCircle className="text-sky-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover Effect Border */}
                <div className={`absolute inset-0 border-4 border-transparent group-hover:border-sky-400 rounded-2xl transition-all duration-300 pointer-events-none`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessGroups;
