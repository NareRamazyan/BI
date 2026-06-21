import { useState, useEffect, useMemo, useRef } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Wallet, CreditCard, ArrowUpRight, ArrowDownRight, Calendar, Download, Filter, Search } from 'lucide-react';
import { motion } from 'framer-motion'; 
import { apiService } from '../../services/api';
import { registerArmenianFont } from "../../../utils/armenianPdfFont";
import jsPDF from 'jspdf';

import { toPng } from 'html-to-image';

interface Transaction {
  id: number;
  transaction_date: string;
  category: string;
  amount: string | number;
  type: 'revenue' | 'expense' | 'income';
}

interface ModernDashboardProps {
  transactions: Transaction[];
}

export function ModernDashboard({ transactions: initialTransactions }: ModernDashboardProps) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions || []);
  const [isLoading, setIsLoading] = useState(!initialTransactions || initialTransactions.length === 0);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'revenue' | 'expense'>('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [timeRange, setTimeRange] = useState<'30d' | '90d' | '180d' | '365d' | 'all'>('30d');

  const kpiRef = useRef<HTMLDivElement>(null);
  const chartsRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialTransactions && initialTransactions.length > 0) {
      setTransactions(initialTransactions);
      setIsLoading(false);
    } else if (transactions.length === 0) {
      const fetchData = async () => {
        setIsLoading(true);
        try {
          const response = await apiService.getData();
          if (response.success) {
            setTransactions(response.data || []);
          } else {
            setError(response.message || 'Failed to load data');
          }
        } catch (err) {
          setError('Network error. Please try again.');
        } finally {
          setIsLoading(false);
        }
      };
      fetchData();
    }
  }, [initialTransactions]);

  const categories = useMemo(() => {
    return Array.from(new Set(transactions.map((t) => t.category))).filter(Boolean);
  }, [transactions]);

  const rangeStartDate = useMemo(() => {
    const now = new Date();
    switch (timeRange) {
      case '30d':
        return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      case '90d':
        return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      case '180d':
        return new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
      case '365d':
        return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      default:
        return null;
    }
  }, [timeRange]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        query.length === 0 ||
        transaction.category.toLowerCase().includes(query) ||
        transaction.transaction_date.toLowerCase().includes(query) ||
        String(transaction.amount).toLowerCase().includes(query);

      const matchesType =
        filterType === 'all' ||
        (filterType === 'revenue' && (transaction.type === 'revenue' || transaction.type === 'income')) ||
        (filterType === 'expense' && transaction.type === 'expense');

      const matchesCategory = filterCategory === 'all' || transaction.category === filterCategory;

      const matchesDateRange =
        !rangeStartDate ||
        new Date(transaction.transaction_date) >= rangeStartDate;

      return matchesSearch && matchesType && matchesCategory && matchesDateRange;
    });
  }, [transactions, searchQuery, filterType, filterCategory, rangeStartDate]);

  const dynamicMonthlyData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const stats = months.map(m => ({ month: m, revenue: 0, expense: 0, profit: 0 }));

    filteredTransactions.forEach(t => {
      const date = new Date(t.transaction_date);
      if (!isNaN(date.getTime())) {
        const mIdx = date.getMonth();
        const amt = Number(t.amount) || 0;
        if (t.type === 'revenue' || t.type === 'income') {
          stats[mIdx].revenue += amt;
        } else {
          stats[mIdx].expense += amt;
        }
        stats[mIdx].profit = stats[mIdx].revenue - stats[mIdx].expense;
      }
    });
    return stats.filter(s => s.revenue > 0 || s.expense > 0);
  }, [filteredTransactions]);

  const totals = useMemo(() => {
    return filteredTransactions.reduce((acc, t) => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'revenue' || t.type === 'income') acc.revenue += amt;
      else acc.expense += amt;
      return acc;
    }, { revenue: 0, expense: 0 });
  }, [filteredTransactions]);

  const totalRevenue = totals.revenue;
  const totalExpense = totals.expense;
  const profit = totalRevenue - totalExpense;
  const profitMargin = totalRevenue > 0 ? ((profit / totalRevenue) * 100).toFixed(1) : "0";

  const handleExportPDF = async () => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    let yPosition = 20;

    registerArmenianFont(pdf);
    pdf.setFont('NotoSansArmenian', 'normal');

    // Add title
    pdf.setFontSize(20);
    pdf.text('Բիզնես տվյալների վերլուծություն', 20, yPosition);
    yPosition += 15;

    // Add current filters and date info
    pdf.setFontSize(10);
    pdf.text(`Ստեղծվել է՝ ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 20, yPosition);
    yPosition += 8;
    pdf.text(`Ժամանակային շրջան: ${timeRange === 'all' ? 'Բոլոր ժամանակները' : timeRange === '30d' ? 'Վերջին 30 օրերը' : timeRange === '90d' ? 'Վերջին 3 ամիսները' : timeRange === '180d' ? 'Վերջին 6 ամիսները' : 'Վերջին տարի'}`, 20, yPosition);
    yPosition += 8;
    pdf.text(`Ֆիլտր: ${filterType === 'all' ? 'Բոլոր տեսակները' : filterType === 'revenue' ? 'Եկամուտներ' : 'Ծախսեր'} | Կատեգորիա: ${filterCategory === 'all' ? 'Բոլոր կատեգորիաները' : filterCategory}`, 20, yPosition);
    yPosition += 15;

    // Add KPIs as text
    pdf.setFontSize(14);
    pdf.text('KPI ցուցանիշներ:', 20, yPosition);
    yPosition += 10;
    pdf.setFontSize(12);
    pdf.text(`Մաքուր շահույթ: ${profit.toLocaleString()} ֏ (${profitMargin}%)`, 20, yPosition);
    yPosition += 8;
    pdf.text(`Ընդհանուր եկամուտ: ${totalRevenue.toLocaleString()} ֏`, 20, yPosition);
    yPosition += 8;
    pdf.text(`Ընդհանուր ծախսեր: ${totalExpense.toLocaleString()} ֏`, 20, yPosition);
    yPosition += 8;
    pdf.text(``, 20, yPosition);
    yPosition += 10;

    // Capture and add charts
    if (chartsRef.current) {
  try {
    pdf.setFontSize(14);
    pdf.setFont('NotoSansArmenian', 'normal');
    pdf.text('Գրաֆիկներ և վերլուծություն:', 20, yPosition);
    yPosition += 10;

    const imgData = await toPng(chartsRef.current, {
      backgroundColor: '#ffffff',
      pixelRatio: 2,
    });

    const pageWidth = 170;
const ratio = chartsRef.current.scrollHeight / chartsRef.current.scrollWidth;
const imgWidth = pageWidth;
const imgHeight = imgWidth * ratio;
    if (yPosition + imgHeight > 280) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.addImage(imgData, 'PNG', 20, yPosition, imgWidth, imgHeight);
    yPosition += imgHeight + 20;
  } catch (error) {
    console.error('Error capturing charts:', error);
  }
}
    // Add table headers
    pdf.setFontSize(10);
    pdf.text('Ամսաթիվ', 20, yPosition);
    pdf.text('Կատեգորիա', 70, yPosition);
    pdf.text('Գումար', 140, yPosition);
    pdf.text('Տեսակ', 170, yPosition);
    yPosition += 5;

    // Add a line
    pdf.line(20, yPosition, 190, yPosition);
    yPosition += 5;

    // Add transactions (show all filtered transactions, not just 10)
    filteredTransactions.forEach((transaction, index) => {
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
        // Re-add headers on new page
        pdf.setFontSize(10);
          pdf.text('Ամսաթիվ', 20, yPosition);
          pdf.text('Կատեգորիա', 70, yPosition);
          pdf.text('Գումար', 140, yPosition);
          pdf.text('Տեսակ', 170, yPosition);
        yPosition += 5;
        pdf.line(20, yPosition, 190, yPosition);
        yPosition += 5;
      }

      pdf.setFontSize(8);
      const date = new Date(transaction.transaction_date).toLocaleDateString();
      const category = transaction.category.length > 15 ? transaction.category.substring(0, 15) + '...' : transaction.category;
      const amount = `${Number(transaction.amount).toLocaleString()} ֏`;
      const type = transaction.type.toUpperCase();

      pdf.text(date, 20, yPosition);
      pdf.text(category, 70, yPosition);
      pdf.text(amount, 140, yPosition);
      pdf.text(type, 170, yPosition);
      yPosition += 4;
    });

    // Add summary at the end
    if (yPosition > 250) {
      pdf.addPage();
      yPosition = 20;
    }
    yPosition += 10;
    pdf.setFontSize(12);
    pdf.text('Ամփոփում:', 20, yPosition);
    yPosition += 8;
    pdf.setFontSize(10);
    pdf.text(`Եկամուտի գործարքներ: ${filteredTransactions.filter(t => t.type === 'revenue' || t.type === 'income').length}`, 20, yPosition);
    yPosition += 6;
    pdf.text(`Ծախսերի գործարքներ: ${filteredTransactions.filter(t => t.type === 'expense').length}`, 20, yPosition);
    yPosition += 6;
    const categories = Array.from(new Set(filteredTransactions.map(t => t.category)));
    

    // Save the PDF
    pdf.save(`business-analytics-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D3E50] mx-auto mb-4"></div>
          <p className="text-gray-600">Բեռնում է վահանակի տվյալները...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-[#2D3E50] text-white px-4 py-2 rounded-lg hover:opacity-90"
          >
            Փորձել կրկին
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-1" style={{ color: '#2D3E50' }}></h2>
          <p className="text-gray-600"></p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-3 py-2 shadow-sm">
            <Calendar className="w-4 h-4 text-gray-500" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as '30d' | '90d' | '180d' | '365d' | 'all')}
              className="bg-transparent outline-none text-gray-700"
            >
              <option value="30d">Վերջին 30 օրերը</option>
              <option value="90d">Վերջին 3 ամիսները</option>
              <option value="180d">Վերջին 6 ամիսները</option>
              <option value="365d">Վերջին 1 տարի</option>
              <option value="all">Բոլոր ժամանակները</option>
            </select>
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-3 py-2 shadow-sm">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as 'all' | 'revenue' | 'expense')}
              className="bg-transparent outline-none text-gray-700"
            >
              <option value="all">Բոլոր տեսակները</option>
              <option value="revenue">Եկամուտներ</option>
              <option value="expense">Ծախսեր</option>
            </select>
          </div>
          <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-3 py-2 shadow-sm">
            <span className="text-gray-500">Կատեգորիա</span>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-transparent outline-none text-gray-700"
            >
              <option value="all">Բոլոր կատեգորիաները</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          <button onClick={handleExportPDF} className="text-white font-bold px-3 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm hover:opacity-90 text-sm" style={{ backgroundColor: '#baba88' }}>
            <Download className="w-4 h-4" />
            Արտահանել PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div ref={kpiRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="relative rounded-xl p-6 overflow-hidden shadow-lg"
          style={{ backgroundColor: '#2D3E50' }}
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div className="flex items-center gap-1 text-white text-sm bg-white/20 px-3 py-1 rounded-full font-bold">
                <TrendingUp className="w-4 h-4" />
                <span>{profitMargin}%</span>
              </div>
            </div>
            <h3 className="text-white/80 text-sm mb-1 font-bold">Մաքուր շահույթ</h3>
            <p className="text-4xl text-white font-bold mb-2">{(profit / 10).toFixed(1)}֏</p>
            <p className="text-white/70 text-sm">Ընդհանուր կատարողականը</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="relative bg-white border border-gray-200 rounded-xl p-6 shadow-md"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6" style={{ color: '#2D3E50' }} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Ընդհանուր եկամուտ</h3>
          <p className="text-4xl font-bold mb-2" style={{ color: '#2D3E50' }}>{(totalRevenue / 10).toFixed(1)}֏</p>
          <p className="text-gray-500 text-sm">Ընդհանուր բոլոր աղբյուրներից</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="relative bg-white border border-gray-200 rounded-xl p-6 shadow-md"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
              <ArrowDownRight className="w-6 h-6 text-gray-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Ընդհանուր ծախսեր</h3>
          <p className="text-4xl font-bold mb-2" style={{ color: '#2D3E50' }}>{(totalExpense / 10).toFixed(1)}֏</p>
          <p className="text-gray-500 text-sm">Ընդհանուր ծախսեր</p>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-gray-200 rounded-xl p-6 shadow-md"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-semibold mb-1" style={{ color: '#2D3E50' }}>Եկամուտներ vs Ծախսերի միտում</h3>
              <p className="text-gray-600 text-sm">Ամսական արդյունավետություն</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={dynamicMonthlyData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#baba88" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#baba88" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6b7280" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6b7280" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', color: '#2D3E50' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#baba88" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" name="Եկամուտ" />
              <Area type="monotone" dataKey="expense" stroke="#6b7280" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" name="Ծախսեր" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white border border-gray-200 rounded-xl p-6 shadow-md"
        >
          <h3 className="text-xl font-semibold mb-1" style={{ color: '#2D3E50' }}>Շաբաթվա եկամուտների ամփոփում</h3>
          <p className="text-gray-600 text-sm mb-6">Ամսվա ելք</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dynamicMonthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', color: '#2D3E50' }}
                cursor={{ fill: 'rgba(45, 62, 80, 0.1)' }}
              />
              <Bar dataKey="revenue" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2D3E50" />
                  <stop offset="100%" stopColor="#4a5f7f" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Transactions Table */}
      <motion.div
        ref={tableRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white border border-gray-200 rounded-xl p-6 shadow-md"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold mb-1" style={{ color: '#2D3E50' }}>Վերջին բիզնես գործարքներ</h3>
            <p className="text-gray-600 text-sm" style={{ color: '#baba88' }}>Վերջին ֆինանսական գործողություններ</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Փնտրել գործարքները..."
              className="bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 transition-all"
              style={{ color: '#2D3E50' }}
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-left">
                <th className="text-gray-600 font-semibold p-4">Ամսաթիվ</th>
                <th className="text-gray-600 font-semibold p-4">Կատեգորիա</th>
                <th className="text-right text-gray-600 font-semibold p-4">Գումար</th>
                <th className="text-right text-gray-600 font-semibold p-4">Տեսակ</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.slice(0, 10).map((transaction, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.05 }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 text-gray-600">{transaction.transaction_date}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium" style={{ color: '#2D3E50' }}>
                      {transaction.category}
                    </span>
                  </td>
                  <td className="p-4 text-right font-semibold" style={{ color: '#2D3E50' }}>
                    ${Number(transaction.amount).toLocaleString()}
                  </td>
                  <td className={`p-4 text-right font-bold ${transaction.type === 'revenue' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.type.toUpperCase()}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}