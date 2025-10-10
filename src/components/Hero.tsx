import { useState, useEffect } from 'react';
import { TrendingUp, Phone, MessageCircle, GraduationCap, Award, Users } from 'lucide-react';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = ['Mutual Fund Partner', 'Investment Advisor', 'Wealth Builder', 'Financial Guide'];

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
      </div>

      <div className="relative max-w-7xl mx-auto text-center animate-fade-in">
        <div className="mb-8 flex justify-center">
          <div className="bg-white p-6 rounded-2xl inline-block">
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

         <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="backdrop-blur-xl bg-blue-50/80 rounded-xl p-4 border border-blue-100 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <GraduationCap className="w-8 h-8 text-blue-600 mb-2" />
                <div className="text-sm font-semibold text-gray-900">IIT Graduate</div>
                <div className="text-xs text-gray-600">Excellence in Analysis</div>
              </div>
              <div className="backdrop-blur-xl bg-teal-50/80 rounded-xl p-4 border border-teal-100 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <Award className="w-8 h-8 text-teal-600 mb-2" />
                <div className="text-sm font-semibold text-gray-900">ARN: 328084</div>
                <div className="text-xs text-gray-600">AMFI Registered</div>
              </div>
              <div className="backdrop-blur-xl bg-purple-50/80 rounded-xl p-4 border border-purple-100 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
                <Users className="w-8 h-8 text-purple-600 mb-2" />
                <div className="text-sm font-semibold text-gray-900">AssetPlus</div>
                <div className="text-xs text-gray-600">Partner Platform</div>
              </div>
            </div>
          </div>
     
      </div>
    </section>
  );
}
