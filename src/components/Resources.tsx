import { BookOpen, Download, FileText, Info } from 'lucide-react';

export default function Resources() {
  const resources = [
    {
      title: 'SIP Investment Guide',
      description: 'Complete guide to Systematic Investment Plans - benefits, how to start, and best practices',
      icon: BookOpen,
      color: 'from-blue-500/20 to-blue-600/10 border-blue-400/20',
      iconColor: 'text-blue-400'
    },
    {
      title: 'ELSS Tax Benefits',
      description: 'How to save up to ₹46,800 in taxes while building wealth through equity-linked savings schemes',
      icon: FileText,
      color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-400/20',
      iconColor: 'text-emerald-400'
    },
    {
      title: 'Retirement Planning',
      description: 'Strategic guide to building a retirement corpus and ensuring financial independence',
      icon: BookOpen,
      color: 'from-purple-500/20 to-purple-600/10 border-purple-400/20',
      iconColor: 'text-purple-400'
    },
    {
      title: 'Market Insights',
      description: 'Monthly market updates, fund recommendations, and investment insights',
      icon: Info,
      color: 'from-amber-500/20 to-amber-600/10 border-amber-400/20',
      iconColor: 'text-amber-400'
    }
  ];

  const handleDownload = (title: string) => {
    alert(`Download feature for "${title}" will be available soon. Contact us to receive this guide via email or WhatsApp.`);
  };

  return (
    <section id="resources" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Learning <span className="text-gradient">Resources</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Free guides and educational materials to help you make informed investment decisions
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <resource.icon className={`w-12 h-12 sm:w-14 sm:h-14 ${resource.iconColor.replace('-400', '-600')} mb-4`} />
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">{resource.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">{resource.description}</p>
              <button
                onClick={() => handleDownload(resource.title)}
                className="bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-3 rounded-full text-white font-semibold hover:from-blue-700 hover:to-emerald-700 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 border border-gray-200 p-6 sm:p-10 rounded-2xl shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Investment FAQs</h3>
            <p className="text-gray-600 text-sm sm:text-base">Common questions answered</p>
          </div>

          <div className="space-y-4">
            <details className="bg-white border border-gray-200 p-4 sm:p-6 rounded-xl shadow-md group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                <span>What is the minimum amount to start a SIP?</span>
                <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
                You can start a SIP with as low as ₹500 per month. This makes mutual fund investing
                accessible to everyone, regardless of income level. The key is to start early and stay consistent.
              </p>
            </details>

            <details className="bg-white border border-gray-200 p-4 sm:p-6 rounded-xl shadow-md group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                <span>How is mutual fund different from bank FD?</span>
                <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
                Bank FDs offer fixed, guaranteed returns but typically lower than inflation-adjusted growth.
                Mutual funds invest in markets and offer potential for higher returns over the long term,
                though they come with market risks. Equity funds are ideal for wealth creation over 5+ years.
              </p>
            </details>

            <details className="bg-white border border-gray-200 p-4 sm:p-6 rounded-xl shadow-md group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                <span>Can I withdraw my SIP investment anytime?</span>
                <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
                Yes, except for ELSS funds (3-year lock-in), you can redeem your mutual fund investments
                anytime. However, it's recommended to stay invested for at least 5 years in equity funds
                to benefit from compounding and ride out market volatility.
              </p>
            </details>

            <details className="bg-white border border-gray-200 p-4 sm:p-6 rounded-xl shadow-md group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                <span>Are there any charges for investing through you?</span>
                <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
                As a SEBI-registered distributor, I receive commission from the fund house, not from you.
                You pay the same expense ratio whether you invest directly or through me, but you get
                personalized guidance, portfolio reviews, and ongoing support at no extra cost.
              </p>
            </details>

            <details className="bg-white border border-gray-200 p-4 sm:p-6 rounded-xl shadow-md group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                <span>How do I track my investments?</span>
                <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
                You'll receive regular account statements from the fund houses via email. Additionally,
                I provide periodic portfolio reviews and performance updates. You can also track your
                investments through your fund house's mobile app or consolidated account statement (CAS).
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
