import { useState } from 'react';
import { ArrowRight, TrendingUp, Shield, Zap, BarChart3, Brain, Clock, CheckCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface LandingPageProps {
  onNavigateToLogin: () => void;
  onNavigateToRegister: () => void;
}

const features = [
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Visualize your business data with beautiful, interactive charts and dashboards.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Insights',
    description: 'Get intelligent business recommendations and predictive analytics powered by AI.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Your business data is protected with enterprise-grade encryption and security.',
  },
  {
    icon: Zap,
    title: 'Real-Time Tracking',
    description: 'Monitor your business metrics and KPIs in real-time with instant updates.',
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechCorp',
    initials: 'SJ',
    text: 'This platform transformed how we analyze our business data. The AI insights drive better decision-making!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'CFO, DataWorks Inc',
    initials: 'MC',
    text: 'Finally, a business intelligence dashboard that makes sense. Clean, intuitive, and powerful analytics.',
    rating: 5,
  },
  {
    name: 'Emma Davis',
    role: 'Director of Analytics',
    initials: 'ED',
    text: 'The visualizations help us understand our business metrics at a glance. Highly recommended!',
    rating: 5,
  },
];

const stats = [
  { value: '10K+', label: 'Companies' },
  { value: '500M+', label: 'Data Points Analyzed' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '4.9/5', label: 'Enterprise Rating' },
];

export function LandingPage({ onNavigateToLogin, onNavigateToRegister }: LandingPageProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md" style={{ backgroundColor: '#2D3E50' }}>
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold" style={{ color: '#2D3E50' }}>FinanceBI</span>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={onNavigateToLogin}
                className="px-4 py-2 rounded-lg transition-colors font-medium text-gray-600 hover:text-gray-900"
              >
                Sign In
              </button>
              <button
                onClick={onNavigateToRegister}
                className="text-white px-6 py-2 rounded-lg transition-all shadow-md hover:shadow-lg hover:opacity-90"
                style={{ backgroundColor: '#2D3E50' }}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl mb-6 leading-tight font-bold" style={{ color: '#2D3E50' }}>
                Transform Your
                <br />
                Business Data
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Make data-driven decisions with AI-powered business analytics,
                real-time insights, and beautiful visualizations that drive growth and efficiency.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onNavigateToRegister}
                  className="text-white px-8 py-4 rounded-lg transition-all shadow-md hover:shadow-lg flex items-center gap-2 text-lg font-medium hover:opacity-90"
                  style={{ backgroundColor: '#2D3E50' }}
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={onNavigateToLogin}
                  className="px-8 py-4 rounded-lg transition-all shadow-sm hover:shadow-md font-medium border-2 hover:opacity-80"
                  style={{ backgroundColor: 'white', borderColor: '#baba88', color: '#2D3E50' }}
                >
                  Watch Demo
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="bg-white border border-gray-200 rounded-2xl p-8 shadow-xl"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold" style={{ color: '#2D3E50' }}>Monthly Overview</h3>
                    <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full" style={{ color: '#2D3E50' }}>
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm font-medium">+24%</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Income</span>
                        <span className="font-semibold" style={{ color: '#2D3E50' }}>$7,500</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '75%' }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className="h-full"
                          style={{ backgroundColor: '#2D3E50' }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Expenses</span>
                        <span className="text-gray-700 font-semibold">$3,200</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '32%' }}
                          transition={{ duration: 1.5, delay: 0.7 }}
                          className="h-full bg-gray-400"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4" style={{ backgroundColor: '#2D3E50' }}>
                      <p className="text-2xl font-bold mb-1 text-white">$4,300</p>
                      <p className="text-gray-200 text-sm">Saved</p>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <p className="text-2xl font-bold mb-1" style={{ color: '#2D3E50' }}>57%</p>
                      <p className="text-gray-600 text-sm">Savings Rate</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ color: '#2D3E50' }}>{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Carousel */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#2D3E50' }}>
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features designed for modern financial management
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-md" style={{ backgroundColor: '#2D3E50' }}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: '#2D3E50' }}>{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#2D3E50' }}>
              Loved by Thousands
            </h2>
            <p className="text-xl text-gray-600">
              See what our users have to say
            </p>
          </motion.div>

          <Slider {...sliderSettings}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-4">
                <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-md">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-lg mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold shadow-md" style={{ backgroundColor: '#2D3E50' }}>
                      {testimonial.initials}
                    </div>
                    <div>
                      <h4 className="font-semibold" style={{ color: '#2D3E50' }}>{testimonial.name}</h4>
                      <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#2D3E50' }}>
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of companies making data-driven decisions
            </p>
            <button
              onClick={onNavigateToRegister}
              className="text-white px-8 py-4 rounded-lg transition-all shadow-md hover:shadow-lg text-lg inline-flex items-center gap-2 font-medium hover:opacity-90"
              style={{ backgroundColor: '#2D3E50' }}
            >
              Start Free Today
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-gray-500 text-sm mt-4">No credit card required • Free forever</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p>© 2026 BusinessBI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
