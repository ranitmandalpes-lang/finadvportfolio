import { TrendingUp, PiggyBank, Target, Umbrella, GraduationCap, Home, Banknote, Calendar } from 'lucide-react';

export default function Services() {
  const fundTypes = [
    {
      icon: TrendingUp,
      title: 'Equity Funds',
      description: 'High growth potential for long-term wealth creation through stock market investments',
      color: 'text-blue-400'
    },
    {
      icon: Shield,
      title: 'Debt Funds',
      description: 'Stable returns with lower risk through investments in bonds and fixed-income securities',
      color: 'text-emerald-400'
    },
    {
      icon: PiggyBank,
      title: 'Hybrid Funds',
      description: 'Balanced approach combining equity and debt for moderate risk and steady growth',
      color: 'text-purple-400'
    },
    {
      icon: Calendar,
      title: 'SIP Plans',
      description: 'Start investing with as little as ₹500/month through Systematic Investment Plans',
      color: 'text-amber-400'
    },
    {
      icon: Banknote,
      title: 'Tax-Saving (ELSS)',
      description: 'Save up to ₹46,800 in taxes under Section 80C while building wealth',
      color: 'text-rose-400'
    },
    {
      icon: Umbrella,
      title: 'Retirement Funds',
      description: 'Secure your golden years with dedicated retirement-focused investment solutions',
      color: 'text-cyan-400'
    }
  ];

  const goals = [
    {
      icon: GraduationCap,
      title: "Child's Education",
      description: 'Plan for higher education expenses and secure your child\'s future',
      examples: ['College Education', 'Professional Courses', 'Study Abroad']
    },
    {
      icon: Umbrella,
      title: 'Retirement Planning',
      description: 'Build a corpus for a comfortable and financially independent retirement',
      examples: ['Pension Replacement', 'Healthcare Costs', 'Lifestyle Expenses']
    },
    {
      icon: Home,
      title: 'Wealth Creation',
      description: 'Long-term wealth accumulation for major life goals and financial freedom',
      examples: ['Home Purchase', 'Business Venture', 'Dream Vacation']
    },
    {
      icon: Target,
      title: 'Emergency Fund',
      description: 'Build a safety net for unexpected expenses and financial emergencies',
      examples: ['Medical Emergencies', 'Job Loss', 'Urgent Repairs']
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Investment <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Comprehensive mutual fund offerings tailored to your financial objectives
          </p>
        </div>

        <div className="mb-16 sm:mb-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12 text-center">Fund Types</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fundTypes.map((fund, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <fund.icon className={`w-12 h-12 sm:w-14 sm:h-14 ${fund.color.replace('-400', '-600')} mb-4`} />
                <h4 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">{fund.title}</h4>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{fund.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 sm:mb-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12 text-center">Goal-Based Investing</h3>
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {goals.map((goal, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <goal.icon className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">{goal.title}</h4>
                    <p className="text-gray-600 text-sm sm:text-base mb-4">{goal.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {goal.examples.map((example, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-600 text-xs sm:text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      {example}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-6 sm:p-10 lg:p-12 rounded-2xl shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">SIP vs Lumpsum</h3>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8 rounded-2xl border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-8 h-8 text-blue-600" />
                <h4 className="text-xl sm:text-2xl font-semibold text-gray-900">SIP (Systematic Investment Plan)</h4>
              </div>
              <p className="text-gray-700 mb-6 text-sm sm:text-base leading-relaxed">
                Invest a fixed amount regularly (monthly/quarterly). Perfect for salaried individuals
                and those who want to build wealth systematically.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Start with as low as ₹500/month</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Benefit from rupee cost averaging</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Builds investment discipline</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-blue-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Reduces market timing risk</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 sm:p-8 rounded-2xl border-2 border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <Banknote className="w-8 h-8 text-emerald-600" />
                <h4 className="text-xl sm:text-2xl font-semibold text-gray-900">Lumpsum Investment</h4>
              </div>
              <p className="text-gray-700 mb-6 text-sm sm:text-base leading-relaxed">
                Invest a large amount at once. Ideal for those with surplus funds like bonuses,
                inheritance, or maturity proceeds.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Deploy surplus funds effectively</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Potentially higher returns in rising markets</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Immediate full market exposure</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-600" />
                  </div>
                  <span className="text-gray-700 text-sm sm:text-base">Best during market corrections</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Shield(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}
