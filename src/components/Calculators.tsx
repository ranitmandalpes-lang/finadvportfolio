import { useState } from 'react';
import { Calculator, Target } from 'lucide-react';

export default function Calculators() {
  const [activeTab, setActiveTab] = useState<'sip' | 'goal'>('sip');

  const [sipAmount, setSipAmount] = useState(5000);
  const [sipYears, setSipYears] = useState(10);
  const [sipRate, setSipRate] = useState(12);

  const [goalAmount, setGoalAmount] = useState(5000000);
  const [goalYears, setGoalYears] = useState(15);
  const [goalRate, setGoalRate] = useState(12);

  const calculateSIP = () => {
    const monthlyRate = sipRate / 12 / 100;
    const months = sipYears * 12;
    const futureValue = sipAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const invested = sipAmount * months;
    const returns = futureValue - invested;
    return { futureValue, invested, returns };
  };

  const calculateGoalSIP = () => {
    const monthlyRate = goalRate / 12 / 100;
    const months = goalYears * 12;
    const monthlySIP = goalAmount * monthlyRate / ((Math.pow(1 + monthlyRate, months) - 1) * (1 + monthlyRate));
    const totalInvested = monthlySIP * months;
    return { monthlySIP, totalInvested };
  };

  const sipResults = calculateSIP();
  const goalResults = calculateGoalSIP();

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <section id="calculators" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Plan Your <span className="text-gradient">Investment</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Use our calculators to visualize your investment journey
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('sip')}
              className={`flex-1 px-6 py-4 sm:py-5 font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base ${
                activeTab === 'sip'
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Calculator className="w-5 h-5" />
              SIP Calculator
            </button>
            <button
              onClick={() => setActiveTab('goal')}
              className={`flex-1 px-6 py-4 sm:py-5 font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base ${
                activeTab === 'goal'
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Target className="w-5 h-5" />
              Goal Calculator
            </button>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            {activeTab === 'sip' ? (
              <div className="space-y-8">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-gray-700 font-medium text-sm sm:text-base">Monthly Investment</label>
                      <span className="text-blue-600 font-bold text-sm sm:text-base">{formatCurrency(sipAmount)}</span>
                    </div>
                    <input
                      type="range"
                      min="500"
                      max="100000"
                      step="500"
                      value={sipAmount}
                      onChange={(e) => setSipAmount(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-gray-700 font-medium text-sm sm:text-base">Investment Period</label>
                      <span className="text-blue-600 font-bold text-sm sm:text-base">{sipYears} years</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="40"
                      value={sipYears}
                      onChange={(e) => setSipYears(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-gray-700 font-medium text-sm sm:text-base">Expected Return (p.a.)</label>
                      <span className="text-blue-600 font-bold text-sm sm:text-base">{sipRate}%</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="30"
                      value={sipRate}
                      onChange={(e) => setSipRate(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 sm:p-8 rounded-2xl border-2 border-blue-200">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium text-sm sm:text-base">Total Invested</span>
                      <span className="text-gray-900 font-bold text-base sm:text-lg">{formatCurrency(sipResults.invested)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium text-sm sm:text-base">Expected Returns</span>
                      <span className="text-emerald-600 font-bold text-base sm:text-lg">{formatCurrency(sipResults.returns)}</span>
                    </div>
                    <div className="border-t-2 border-blue-300 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-900 font-bold text-base sm:text-lg">Future Value</span>
                        <span className="text-2xl sm:text-3xl font-bold text-blue-600">{formatCurrency(sipResults.futureValue)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-gray-700 font-medium text-sm sm:text-base">Target Amount</label>
                      <span className="text-emerald-600 font-bold text-sm sm:text-base">{formatCurrency(goalAmount)}</span>
                    </div>
                    <input
                      type="range"
                      min="100000"
                      max="50000000"
                      step="100000"
                      value={goalAmount}
                      onChange={(e) => setGoalAmount(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-gray-700 font-medium text-sm sm:text-base">Time Period</label>
                      <span className="text-emerald-600 font-bold text-sm sm:text-base">{goalYears} years</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="40"
                      value={goalYears}
                      onChange={(e) => setGoalYears(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-3">
                      <label className="text-gray-700 font-medium text-sm sm:text-base">Expected Return (p.a.)</label>
                      <span className="text-emerald-600 font-bold text-sm sm:text-base">{goalRate}%</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="30"
                      value={goalRate}
                      onChange={(e) => setGoalRate(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 sm:p-8 rounded-2xl border-2 border-emerald-200">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium text-sm sm:text-base">Goal Amount</span>
                      <span className="text-gray-900 font-bold text-base sm:text-lg">{formatCurrency(goalAmount)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium text-sm sm:text-base">Total You'll Invest</span>
                      <span className="text-blue-600 font-bold text-base sm:text-lg">{formatCurrency(goalResults.totalInvested)}</span>
                    </div>
                    <div className="border-t-2 border-emerald-300 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-900 font-bold text-base sm:text-lg">Monthly SIP Required</span>
                        <span className="text-2xl sm:text-3xl font-bold text-emerald-600">{formatCurrency(goalResults.monthlySIP)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
                  <p className="text-amber-800 text-xs sm:text-sm text-center font-medium">
                    These calculations are for illustration purposes only. Actual returns may vary based on market conditions.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
