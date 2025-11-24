import { motion } from 'framer-motion';
import { HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi';

const Locations = () => {
  const locations = [
    {
      name: 'Plant 1 - EJIP Cikarang',
      address: 'EJIP Industrial Park Plot 3K, Jl. Citanduy 1',
      city: 'Cikarang Selatan, Bekasi 17550',
      phone: '(021) 8970721 / 8970722 / 8970723',
      fax: '(021) 8970803',
      type: 'Head Office',
      gradient: 'from-sky-500 to-blue-600',
    },
    {
      name: 'Plant 2 - Karawang',
      address: 'Suryacipta City of Industry, Jl. Surya Madya Kav. I-15D',
      city: 'Karawang 41361',
      phone: '(0267) 440063 / 440064',
      fax: '(0267) 440062',
      type: 'PT Kiyokuni Technologies',
      gradient: 'from-blue-600 to-indigo-600',
    },
  ];

  return (
    <section id="locations" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-sky-600">Locations</span>
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Two strategic manufacturing facilities serving Indonesia and beyond
          </p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {locations.map((location, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Header */}
                <div className={`bg-gradient-to-r ${location.gradient} p-6 text-white`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm mb-3">
                        {location.type}
                      </span>
                      <h3 className="text-2xl font-bold mb-2">{location.name}</h3>
                    </div>
                    <HiLocationMarker className="text-4xl opacity-80" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-gray-700 font-medium">{location.address}</p>
                    <p className="text-gray-600">{location.city}</p>
                  </div>

                  <div className="pt-4 border-t border-gray-200 space-y-3">
                    <div className="flex items-start">
                      <HiPhone className="text-sky-500 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="text-gray-700 font-medium">{location.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <HiMail className="text-sky-500 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Fax</p>
                        <p className="text-gray-700 font-medium">{location.fax}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">Our Journey</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1995</div>
              <div className="text-sky-50">Company Established</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1996</div>
              <div className="text-sky-50">Commercial Operations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">2024</div>
              <div className="text-sky-50">29+ Years Excellence</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Locations;