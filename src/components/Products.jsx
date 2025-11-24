import { motion } from 'framer-motion';
import { HiCube, HiLightningBolt, HiCog, HiBeaker } from 'react-icons/hi';

const Products = () => {
  const products = [
    {
      category: 'Stamping Parts',
      icon: HiCog,
      color: 'from-sky-500 to-blue-600',
      items: ['Bracket', 'Clamp', 'Cover', 'Frame', 'Housing', 'Plate', 'Shield', 'Terminal'],
    },
    {
      category: 'Welding Parts',
      icon: HiLightningBolt,
      color: 'from-blue-600 to-indigo-600',
      items: ['Assembly', 'Pipe', 'Rod', 'Shaft', 'Structure', 'Support', 'Frame Welding'],
    },
    {
      category: 'Dies & Tooling',
      icon: HiCube,
      color: 'from-indigo-600 to-purple-600',
      items: ['Progressive Dies', 'Transfer Dies', 'Single Dies', 'Jigs & Fixtures', 'Molds', 'Gauges', 'Checking Fixtures'],
    },
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-sky-600">Products & Services</span>
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive manufacturing solutions from precision parts to complete assemblies
          </p>
        </motion.div>

        {/* Products Grid - UBAH JADI 3 KOLOM */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full transform hover:-translate-y-2">
                {/* Icon Header */}
                <div className={`bg-gradient-to-br ${product.color} p-6 text-white relative overflow-hidden`}>
                  <div className="absolute -right-6 -top-6 opacity-20">
                    <product.icon className="text-8xl transform rotate-12" />
                  </div>
                  <product.icon className="text-5xl mb-3 relative z-10" />
                  <h3 className="text-xl font-bold relative z-10">{product.category}</h3>
                </div>

                {/* Items List */}
                <div className="p-6">
                  <ul className="space-y-2">
                    {product.items.map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <span className="w-2 h-2 bg-sky-500 rounded-full mr-3 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Need Custom Manufacturing Solutions?
          </h3>
          <p className="text-sky-50 mb-6 max-w-2xl mx-auto">
            Our experienced team can develop tailored solutions to meet your specific requirements
          </p>
          <button className="bg-white text-sky-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl">
            Request a Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
};





// const Products = () => {
//   const products = [
//     {
//       category: 'Stamping Parts',
//       icon: HiCog,
//       color: 'from-sky-500 to-blue-600',
//       items: ['Bracket', 'Clamp', 'Cover', 'Frame', 'Housing', 'Plate', 'Shield'],
//     },
//     {
//       category: 'Welding Parts',
//       icon: HiLightningBolt,
//       color: 'from-blue-600 to-indigo-600',
//       items: ['Assembly', 'Pipe', 'Rod', 'Shaft', 'Structure', 'Support'],
//     },
//     {
//       category: 'Resin Parts',
//       icon: HiBeaker,
//       color: 'from-indigo-600 to-purple-600',
//       items: ['Box', 'Case', 'Connector', 'Holder', 'Knob', 'Switch'],
//     },
//     {
//       category: 'Dies & Tooling',
//       icon: HiCube,
//       color: 'from-purple-600 to-pink-600',
//       items: ['Progressive Dies', 'Transfer Dies', 'Single Dies', 'Jigs & Fixtures', 'Molds', 'Gauges'],
//     },
//   ];

//   return (
//     <section id="products" className="py-20 bg-gradient-to-b from-white to-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Our <span className="text-sky-600">Products & Services</span>
//           </h2>
//           <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Comprehensive manufacturing solutions from precision parts to complete assemblies
//           </p>
//         </motion.div>

//         {/* Products Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {products.map((product, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1 }}
//               className="group"
//             >
//               <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full transform hover:-translate-y-2">
//                 {/* Icon Header */}
//                 <div className={`bg-gradient-to-br ${product.color} p-6 text-white relative overflow-hidden`}>
//                   <div className="absolute -right-6 -top-6 opacity-20">
//                     <product.icon className="text-8xl transform rotate-12" />
//                   </div>
//                   <product.icon className="text-5xl mb-3 relative z-10" />
//                   <h3 className="text-xl font-bold relative z-10">{product.category}</h3>
//                 </div>

//                 {/* Items List */}
//                 <div className="p-6">
//                   <ul className="space-y-2">
//                     {product.items.map((item, idx) => (
//                       <li key={idx} className="flex items-center text-gray-700">
//                         <span className="w-2 h-2 bg-sky-500 rounded-full mr-3"></span>
//                         {item}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* CTA Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-16 text-center bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-8 md:p-12 text-white"
//         >
//           <h3 className="text-2xl md:text-3xl font-bold mb-4">
//             Need Custom Manufacturing Solutions?
//           </h3>
//           <p className="text-sky-50 mb-6 max-w-2xl mx-auto">
//             Our experienced team can develop tailored solutions to meet your specific requirements
//           </p>
//           <button className="bg-white text-sky-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl">
//             Request a Quote
//           </button>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

export default Products;
