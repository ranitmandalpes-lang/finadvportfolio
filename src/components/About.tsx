import { Award, Shield, Users, Heart } from 'lucide-react';
import about from './about.jpg';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-gradient">Your Advisor</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Certified IIT Alumni dedicated to helping you achieve your financial goals
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="bg-gray-50 border border-gray-200 p-8 sm:p-12 rounded-2xl shadow-lg animate-slide-up">
            <div className="w-32 h-32 sm:w-48 sm:h-48 mx-auto mb-6 sm:mb-8 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center">
              <img src={about} className="w-30 h-30 sm:w-30 sm:h-30 rounded-full mx-auto object-cover" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Bikram Kumar Chanda</h3>
              <p className="text-emerald-600 mb-4 text-sm sm:text-base font-semibold">AMFI Registered Mutual Fund Distributor</p>
              <div className="bg-white border border-gray-300 inline-block px-4 py-2 text-xs sm:text-sm text-gray-600 rounded-lg">
                ARN: 328084 | Valid until: Dec 2025
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <Award className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mb-4" />
              <h4 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">Certified Expertise</h4>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                AMFI certified with over 15 years of experience in wealth management and investment advisory.
                Committed to staying updated with market trends and regulatory changes.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <Shield className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-600 mb-4" />
              <h4 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">Transparent & Ethical</h4>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Complete transparency in all dealings. No hidden charges, clear communication,
                and personalized advice tailored to your unique financial situation.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-rose-600 mb-4" />
              <h4 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">Customer-First Approach</h4>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Your financial goals are my priority. Building long-term relationships based on trust,
                regular portfolio reviews, and ongoing support throughout your investment journey.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-200 p-6 sm:p-8 lg:p-10 rounded-2xl shadow-lg">
          <h4 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">My Story</h4>
          <div className="text-gray-600 space-y-4 text-sm sm:text-base leading-relaxed">
            <p>
              With a passion for financial planning and a commitment to excellence, I started my journey
              as a mutual fund distributor in 2008. Over the years, I've helped thousands of families
              build wealth, secure their children's education, plan for retirement, and achieve financial independence.
            </p>
            <p>
              What drives me is seeing my clients reach their goals. Whether it's a young professional
              starting their first SIP or a family planning for their child's higher education, I believe
              in making investing simple, transparent, and aligned with your life goals.
            </p>
            <p>
              I stay committed to continuous learning, regularly attending industry seminars and keeping
              myself updated with market dynamics to provide you with the best possible guidance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
