import { Shield, AlertTriangle, TrendingUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t-2 border-gray-200 py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 sm:p-8 mb-8 sm:mb-12">
          <div className="flex items-start gap-4 mb-4">
            <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0" />
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">AMFI Disclaimer</h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-3">
                <strong className="text-amber-800">Mutual Fund investments are subject to market risks, read all scheme-related documents carefully.</strong>
              </p>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Past performance is not indicative of future returns. Please consider your specific investment
                requirements, risk tolerance, investment goals, time horizon, and other relevant factors before
                making any investment decisions. The value of and income from investments may vary due to fluctuations
                in market and exchange rates.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 sm:mb-12">
          <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-md">
            <Shield className="w-10 h-10 text-blue-600 mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-3">SEBI Registration</h4>
            <p className="text-gray-600 text-sm leading-relaxed mb-2">
              Registered with SEBI as Mutual Fund Distributor
            </p>
            <div className="text-xs text-gray-500 space-y-1">
              <div>ARN: 123456</div>
              <div>Valid until: December 2025</div>
              <div>EUIN: E123456789</div>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-md">
            <TrendingUp className="w-10 h-10 text-emerald-600 mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-3">AMFI Certified</h4>
            <p className="text-gray-600 text-sm leading-relaxed mb-2">
              Association of Mutual Funds in India certified professional
            </p>
            <div className="text-xs text-gray-500">
              Certificate Number: AMFI/2008/12345
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-md sm:col-span-2 lg:col-span-1">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Important Information</h4>
            <div className="text-gray-600 text-xs sm:text-sm space-y-2 leading-relaxed">
              <p>
                • This is not an official AMC website
              </p>
              <p>
                • For official information, refer to respective fund house websites
              </p>
              <p>
                • Investments through a distributor may differ from direct plans
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-200 p-6 sm:p-8 mb-8 rounded-xl shadow-md">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Regulatory Disclosures</h4>
          <div className="text-gray-600 text-xs sm:text-sm space-y-3 leading-relaxed">
            <p>
              <strong className="text-gray-800">Distributor Information:</strong> Rajesh Kumar is a SEBI registered
              Mutual Fund Distributor (ARN: 123456) and AMFI certified professional. Commission earned by distributors
              is embedded in the scheme expense ratio and is not charged separately to investors.
            </p>
            <p>
              <strong className="text-gray-800">Investment Advisory:</strong> The content on this website is for
              informational purposes only and should not be construed as investment advice. Please consult with a
              qualified financial advisor before making investment decisions.
            </p>
            <p>
              <strong className="text-gray-800">No Guaranteed Returns:</strong> Mutual Fund investments do not guarantee
              returns. The value of investments can go up or down depending on market conditions. Investors should
              carefully read the scheme information document and statement of additional information before investing.
            </p>
            <p>
              <strong className="text-gray-800">Grievance Redressal:</strong> For any complaints or grievances,
              investors can contact SEBI on toll-free helpline 1800 22 7575 or SEBI Complaint Redress System (SCORES)
              at scores.gov.in
            </p>
          </div>
        </div>

        <div className="border-t-2 border-gray-200 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-600 text-sm">
            <div className="text-center sm:text-left">
              © {new Date().getFullYear()} Rajesh Kumar - Mutual Fund Distributor. All rights reserved.
            </div>
            <div className="flex gap-6 text-xs">
              <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-gray-900 transition-colors">Disclaimer</a>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-xs">
            This website is for illustration purposes. Please replace all placeholder information with actual
            registered details before use.
          </p>
        </div>
      </div>
    </footer>
  );
}
