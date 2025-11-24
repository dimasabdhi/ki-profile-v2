import { motion } from 'framer-motion';
import { HiChevronDown, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background dengan Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        {/* Animated Blobs */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-sky-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        {/* Particles Effect */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight,
                opacity: Math.random() * 0.5 + 0.2
              }}
              animate={{ 
                y: [null, Math.random() * window.innerHeight],
                opacity: [null, 0]
              }}
              transition={{ 
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          <span className="text-white text-sm font-medium">Trusted Since 1995</span>
        </motion.div>

        {/* Main Title */}
<motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3 }}
  className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
  style={{ lineHeight: '1.2' }}
>
  <span className="block mb-2">Precision</span>
  <span className="block bg-gradient-to-r from-sky-200 via-blue-200 to-indigo-200 bg-clip-text text-transparent pb-2">
    Metal Pressing
  </span>
</motion.h1>


        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-sky-100 mb-4 font-light max-w-3xl mx-auto"
        >
          Leading manufacturer of metal stamping, tooling, and assembly solutions
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg text-sky-200 mb-10 max-w-2xl mx-auto"
        >
          Affiliate of Kiyokuni Industry Co., Ltd. Japan 🇯🇵
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link to="about" smooth={true} offset={-80} duration={500}>
            <button className="group px-8 py-4 bg-white text-sky-700 font-semibold rounded-full hover:bg-sky-50 transition-all transform hover:scale-105 shadow-2xl flex items-center space-x-2">
              <span>Explore Our Services</span>
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link to="contact" smooth={true} offset={-80} duration={500}>
            <button className="px-8 py-4 bg-transparent backdrop-blur-sm border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-sky-700 transition-all transform hover:scale-105">
              Get In Touch
            </button>
          </Link>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">29+</div>
            <div className="text-sky-200 text-sm">Years Experience</div>
          </div>
          <div className="text-center border-x border-white/20">
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">3000+</div>
            <div className="text-sky-200 text-sm">Skilled Workers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-1">2</div>
            <div className="text-sky-200 text-sm">Modern Plants</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
      >
        <Link to="about" smooth={true} offset={-80} duration={500}>
          <div className="flex flex-col items-center cursor-pointer group">
            <span className="text-white text-sm mb-2 opacity-75 group-hover:opacity-100 transition-opacity">Scroll to explore</span>
            <HiChevronDown className="text-white text-3xl opacity-75 group-hover:opacity-100 transition-opacity" />
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
