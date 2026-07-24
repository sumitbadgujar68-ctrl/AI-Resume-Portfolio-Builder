import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          Powered by Local AI Engine
        </div>
        
        <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
          Build a Winning Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-400">in Minutes</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Create ATS-friendly resumes and stunning portfolios instantly. Our built-in AI enhances your writing perfectly, completely free and 100% private.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/builder" 
            className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-primary-500/30"
          >
            Start Building
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            to="/portfolio" 
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 rounded-xl font-medium text-lg flex items-center justify-center gap-2 transition-all"
          >
            View Demo Portfolio
          </Link>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full text-left"
      >
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Instant AI Polish</h3>
          <p className="text-gray-600">Transform weak bullet points into impactful, action-driven achievements with a single click.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">ATS-Optimized</h3>
          <p className="text-gray-600">Clean layouts and keyword optimization designed to get you past automated screening systems.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
            <LayoutTemplate className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">One-Click Portfolio</h3>
          <p className="text-gray-600">Automatically generate a beautiful interactive web portfolio using your resume data.</p>
        </div>
      </motion.div>
    </div>
  );
}

export default Home;