import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Wallet, CreditCard, ArrowUpRight, ArrowDownRight, Calendar, Filter } from 'lucide-react';
import { motion } from 'framer-motion';


const mockTransactions = [
  { id: 1, date: '2026-04-01', month: 'April', category: 'Salary', revenue: 5500, expense: 0 },
  { id: 2, date: '2026-04-03', month: 'April', category: 'Groceries', revenue: 0, expense: 450 },
  { id: 3, date: '2026-04-05', month: 'April', category: 'Freelance', revenue: 1200, expense: 0 },
  { id: 4, date: '2026-04-07', month: 'April', category: 'Rent', revenue: 0, expense: 1500 },
  { id: 5, date: '2026-04-10', month: 'April', category: 'Utilities', revenue: 0, expense: 320 },
  { id: 6, date: '2026-04-12', month: 'April', category: 'Consulting', revenue: 800, expense: 0 },
  { id: 7, date: '2026-04-15', month: 'April', category: 'Entertainment', revenue: 0, expense: 200 },
  { id: 8, date: '2026-04-18', month: 'April', category: 'Transport', revenue: 0, expense: 180 },
  { id: 9, date: '2026-04-20', month: 'April', category: 'Shopping', revenue: 0, expense: 550 },
];

const monthlyData = [
  { month: 'Jan', revenue: 6500, expense: 4200 },
  { month: 'Feb', revenue: 7200, expense: 3800 },
  { month: 'Mar', revenue: 6800, expense: 4500 },
  { month: 'Apr', revenue: 7500, expense: 3200 },
];

const categoryData = [
  { name: 'Groceries', value: 450, color: '#2D3E50' },
  { name: 'Rent', value: 1500, color: '#4a5f7f' },
  { name: 'Utilities', value: 320, color: '#6b8cae' },
  { name: 'Entertainment', value: 200, color: '#8faad0' },
  { name: 'Transport', value: 180, color: '#baba88' },
  { name: 'Shopping', value: 550, color: '#9ca3af' },
];

export function Dashboard() {
  const totalRevenue = mockTransactions.reduce((sum, t) => sum + t.revenue, 0);
  const totalExpense = mockTransactions.reduce((sum, t) => sum + t.expense, 0);
  const balance = totalRevenue - totalExpense;
  const balanceChange = ((balance / totalRevenue) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header with Title and Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#2D3E50] mb-1">Financial Analysis</h2>
          <p className="text-gray-500">Real-time overview of your business cashflow</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm text-gray-700">
            <Calendar className="w-4 h-4" /> Last 30 Days
          </button>
          <button className="flex items-center gap-2 bg-[#2D3E50] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity shadow-sm">
             Generate Report
          </button>
        </div>
      </div>

      {/* Summary Cards with better branding */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#2D3E50] rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-white/5 rounded-full" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-bold bg-[#baba88] text-[#2D3E50] px-2 py-1 rounded-md">PROFITABLE</span>
            </div>
            <h3 className="text-white/70 text-sm font-medium">Total Net Balance</h3>
            <div className="flex items-baseline gap-2">
                <p className="text-3xl text-white font-bold">${balance.toLocaleString()}</p>
                <span className="text-xs text-[#baba88] font-bold">+{balanceChange}%</span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Monthly Income</h3>
          <p className="text-3xl font-bold text-[#2D3E50]">${totalRevenue.toLocaleString()}</p>
          <div className="mt-2 flex items-center text-xs text-green-600 font-bold">
            <TrendingUp className="w-3 h-3 mr-1" /> +12.5% since last month
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <ArrowDownRight className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Monthly Expenses</h3>
          <p className="text-3xl font-bold text-[#2D3E50]">${totalExpense.toLocaleString()}</p>
          <div className="mt-2 flex items-center text-xs text-red-600 font-bold">
            <TrendingDown className="w-3 h-3 mr-1" /> -8.3% since last month
          </div>
        </motion.div>
      </div>

      {/* Main Charts - More space and cleaner axes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-[#2D3E50]">Cash Flow Performance</h3>
            <div className="flex gap-4">
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#baba88]"/> <span className="text-xs text-gray-500">Income</span></div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-gray-400"/> <span className="text-xs text-gray-500">Expense</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#baba88" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#baba88" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
              />
              <Area type="monotone" dataKey="revenue" stroke="#baba88" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              <Area type="monotone" dataKey="expense" stroke="#9ca3af" strokeWidth={2} fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-[#2D3E50] mb-6">Expense Structure</h3>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius={70}
                outerRadius={90}
                paddingAngle={8}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {categoryData.slice(0, 3).map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}} />
                        <span className="text-gray-600">{item.name}</span>
                    </div>
                    <span className="font-bold text-[#2D3E50]">${item.value}</span>
                </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modern List-Style Transactions Table */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#2D3E50]">Transaction Log</h3>
          <button className="text-[#6b8cae] text-sm font-bold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider py-4 px-6">Date</th>
                <th className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider py-4 px-6">Source/Category</th>
                <th className="text-right text-xs font-bold text-gray-400 uppercase tracking-wider py-4 px-6">Status</th>
                <th className="text-right text-xs font-bold text-gray-400 uppercase tracking-wider py-4 px-6">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockTransactions.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="py-4 px-6 text-sm text-gray-500 font-medium">{t.date}</td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-bold text-[#2D3E50]">{t.category}</div>
                    <div className="text-xs text-gray-400">Transaction ID: #{t.id}024</div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${t.revenue > 0 ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                        {t.revenue > 0 ? 'Received' : 'Completed'}
                    </span>
                  </td>
                  <td className={`py-4 px-6 text-right font-bold text-sm ${t.revenue > 0 ? 'text-[#baba88]' : 'text-[#2D3E50]'}`}>
                    {t.revenue > 0 ? `+$${t.revenue}` : `-$${t.expense}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}