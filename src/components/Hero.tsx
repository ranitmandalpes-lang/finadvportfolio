import { useState, useEffect } from 'react';
import { TrendingUp, Phone, MessageCircle } from 'lucide-react';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = ['Mutual Fund Partner', 'Investment Advisorrrrrrrrr', 'Wealth Builder', 'Financial Guide'];

  useEffect(() => {
    const currentText = texts[textIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentText.length) {
          setTypedText(currentText.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(currentText.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, textIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-100 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto text-center animate-fade-in">
        <div className="mb-8 flex justify-center">
          <div className="bg-gradient-to-br from-blue-600 to-emerald-600 p-6 rounded-2xl shadow-xl inline-block">
            <TrendingUp className="w-16 h-16 text-white" />
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Chanda Wealth and Financial
          <span className="block text-gradient mt-2 min-h-[1.2em]">
            {typedText}
            <span className="animate-pulse">|</span>
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto px-4">
          Build wealth with confidence through expert guidance and personalized investment solutions
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#contact"
            className="bg-gray-100 border-2 border-gray-300 px-8 py-4 rounded-full text-gray-700 font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-5 h-5" />
            Get Started
          </a>
          <a
            href="https://wa.me/919535836144"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 px-8 py-4 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Phone className="w-5 h-5" />
            WhatsApp Now
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
          <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-lg animate-slide-up">
            <div className="text-3xl sm:text-4xl font-bold text-emerald-600 mb-2">15+</div>
            <div className="text-gray-600 text-sm sm:text-base">Years Experience</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">5000+</div>
            <div className="text-gray-600 text-sm sm:text-base">Happy Investors</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-3xl sm:text-4xl font-bold text-emerald-600 mb-2">₹500Cr+</div>
            <div className="text-gray-600 text-sm sm:text-base">Assets Under Advisory</div>
          </div>
        </div>
      </div>
    </section>
  );
}
