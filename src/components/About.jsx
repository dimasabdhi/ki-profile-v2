import { motion } from 'framer-motion';
import { HiOfficeBuilding, HiUsers, HiTrendingUp, HiGlobe } from 'react-icons/hi';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const StatCounter = ({ end, duration, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const stats = [
    { icon: HiOfficeBuilding, value: 2, suffix: '', label: 'Manufacturing Plants' },
    { icon: HiUsers, value: 3000, suffix: '+', label: 'Skilled Employees' },
    { icon: HiTrendingUp, value: 29, suffix: '+', label: 'Years of Excellence' },
    { icon: HiGlobe, value: 1995, suffix: '', label: 'Established' },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-sky-600">Kiyokuni Indonesia</span>
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A proud affiliate of Kiyokuni Industry Co., Ltd. Japan, we are a leading manufacturer 
            specializing in precision metal pressing, tooling, and assembly solutions for global industries.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <stat.icon className="text-5xl text-sky-500 mx-auto mb-4" />
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                <StatCounter end={stat.value} duration={2000} suffix={stat.suffix} />
              </h3>
              <p className="text-gray-600 text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Company Info */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Legacy</h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Established on <strong>September 12, 1995</strong>, PT. Kiyokuni Indonesia began 
                commercial operations in May 1996, bringing Japanese precision manufacturing 
                excellence to Indonesia.
              </p>
              <p>
                With state-of-the-art facilities in <strong>EJIP Cikarang</strong> and 
                <strong> Suryacipta Karawang</strong>, we serve multinational corporations 
                across automotive, electronics, and office automation sectors.
              </p>
              <p>
                Our commitment to quality, innovation, and customer satisfaction has made us 
                a trusted partner in the Indonesian manufacturing landscape.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-sky-500 to-sky-700 p-8 rounded-2xl text-white shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-6">Vision & Mission</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                  Vision
                </h4>
                <p className="ml-5 text-sky-50">
                  To be the leading metal pressing and assembly solution provider in Southeast Asia, 
                  recognized for excellence and innovation.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                  Mission
                </h4>
                <p className="ml-5 text-sky-50">
                  Deliver world-class manufacturing solutions through continuous improvement, 
                  advanced technology, and skilled workforce development.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
