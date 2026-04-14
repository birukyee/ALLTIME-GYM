import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Users, CheckCircle, AlertCircle, Wallet } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './Dashboard.css';

const StatCard = ({ title, value, icon: Icon, colorClass, bgColor, tooltipContent }) => (
  <div className="gym-stat-card">
    <div className="gym-stat-card-header">
      <span className="gym-stat-card-title">{title}</span>
      <div className={`gym-stat-card-icon-wrapper ${bgColor}`}><Icon size={18} className={colorClass} /></div>
    </div>
    <h2 className="gym-stat-card-value">{value}</h2>
    {tooltipContent && (
      <div className="revenue-tooltip">
        <p className="tooltip-header">Collection History</p>
        {tooltipContent.map((item, idx) => (
          <div key={idx} className="tooltip-row">
            <span>{item.name}:</span> <span className="tooltip-price">{item.revenue.toLocaleString()} ETB</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, revenue: 0 });
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [recentBreakdown, setRecentBreakdown] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const { data: members } = await supabase.from('members').select('*');
      const { data: payments } = await supabase.from('payments').select('*');
      
      if (members && payments) {
        // REVENUE CALCULATION: Sum of all records in payments table
        const totalRev = payments.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
        
        setStats({
          total: members.length,
          active: members.filter(m => m.status === 'paid').length,
          pending: members.filter(m => m.status !== 'paid').length,
          revenue: totalRev
        });

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const revenueMap = {};

        // Graph data comes from history table
        payments.forEach(p => {
          revenueMap[p.month_label] = (revenueMap[p.month_label] || 0) + Number(p.amount);
        });

        const chartData = monthNames.map(m => ({ name: m, revenue: revenueMap[m] || 0 }))
          .filter(m => m.revenue > 0 || m.name === monthNames[new Date().getMonth()]);

        setMonthlyRevenue(chartData);
        setRecentBreakdown([...chartData].reverse().slice(0, 3));
      }
    }
    fetchData();
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Gym Performance</h1>
        <p>Total Revenue & Membership Analytics</p>
      </header>

      <div className="stats-grid">
        <StatCard title="Members" value={stats.total} icon={Users} colorClass="text-black" bgColor="bg-gray-100" />
        <StatCard title="Paid" value={stats.active} icon={CheckCircle} colorClass="text-green-600" bgColor="bg-green-50" />
        <StatCard title="Unpaid" value={stats.pending} icon={AlertCircle} colorClass="text-red-600" bgColor="bg-red-50" />
        {/* THIS CARD SHOWS EVERYTHING (Approvals + Renewals) */}
        <StatCard title="Total Revenue" value={`${stats.revenue.toLocaleString()} ETB`} icon={Wallet} colorClass="text-blue-600" bgColor="bg-blue-50" tooltipContent={recentBreakdown} />
      </div>

      <div className="charts-main-grid">
        <div className="chart-card large">
          <h3>Revenue Graph (All Payments)</h3>
          <div style={{ height: '300px', marginTop: '20px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#F9FAFB'}} />
                <Bar dataKey="revenue" fill="#111" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card small">
          <h3>Member Status</h3>
          <div style={{ height: '250px', marginTop: '20px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[{ name: 'Paid', val: stats.active }, { name: 'Unpaid', val: stats.pending }]}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <Bar dataKey="val" radius={[4, 4, 0, 0]} barSize={50}>
                  <Cell fill="#10B981" />
                  <Cell fill="#EF4444" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
// import React, { useState, useEffect } from 'react';
// import { supabase } from '../lib/supabase';
// import { Users, TrendingUp, AlertCircle, CheckCircle, Wallet } from 'lucide-react';
// import { 
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
// } from 'recharts';
// import './Dashboard.css';

// // Component for the top metric boxes
// const StatCard = ({ title, value, icon: Icon, colorClass, bgColor, tooltipContent }) => (
//   <div className="gym-stat-card group">
//     <div className="gym-stat-card-header">
//       <span className="gym-stat-card-title">{title}</span>
//       <div className={`gym-stat-card-icon-wrapper ${bgColor}`}>
//         <Icon size={18} className={colorClass} />
//       </div>
//     </div>
//     <h2 className="gym-stat-card-value">{value}</h2>
    
//     {/* Tooltip appears when hovering over the Revenue card */}
//     {tooltipContent && (
//       <div className="revenue-tooltip">
//         <p className="tooltip-header">Recent Collection</p>
//         {tooltipContent.map((item, idx) => (
//           <div key={idx} className="tooltip-row">
//             <span>{item.name}:</span>
//             <span className="tooltip-price">{item.revenue.toLocaleString()} ETB</span>
//           </div>
//         ))}
//       </div>
//     )}
//   </div>
// );

// export default function Dashboard() {
//   const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, revenue: 0 });
//   const [monthlyRevenue, setMonthlyRevenue] = useState([]);
//   const [recentBreakdown, setRecentBreakdown] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       const { data, error } = await supabase.from('members').select('*');
      
//       if (data) {
//         // 1. Calculate Lifetime Revenue (Sum of all total_paid values)
//         const lifetimeRevenue = data.reduce((acc, m) => acc + (Number(m.total_paid) || 0), 0);
        
//         setStats({
//           total: data.length,
//           active: data.filter(m => m.status === 'paid').length,
//           pending: data.filter(m => m.status === 'pending' || m.status === 'expired').length,
//           revenue: lifetimeRevenue
//         });

//         // 2. Group by Month for the Graph and Hover Tooltip
//         const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//         const revenueMap = {};

//         data.forEach(member => {
//           if (member.start_date) {
//             const date = new Date(member.start_date);
//             const monthLabel = monthNames[date.getMonth()];
//             // Map the current plan price to that month
//             revenueMap[monthLabel] = (revenueMap[monthLabel] || 0) + (Number(member.price) || 0);
//           }
//         });

//         const chartData = monthNames.map(m => ({
//           name: m,
//           revenue: revenueMap[m] || 0
//         })).filter(m => m.revenue > 0 || m.name === monthNames[new Date().getMonth()]);

//         setMonthlyRevenue(chartData);
//         // Get last 3 months for the hover breakdown
//         setRecentBreakdown([...chartData].reverse().slice(0, 3));
//       }
//     }
//     fetchData();
//   }, []);

//   return (
//     <div className="dashboard-container">
//       <header className="dashboard-header">
//         <h1>Financial Performance</h1>
//         <p>Real-time revenue tracking & analytics</p>
//       </header>

//       <div className="stats-grid">
//         <StatCard 
//           title="Total Members" 
//           value={stats.total} 
//           icon={Users} 
//           colorClass="text-black" 
//           bgColor="bg-gray-100" 
//         />
//         <StatCard 
//           title="Active" 
//           value={stats.active} 
//           icon={CheckCircle} 
//           colorClass="text-green-600" 
//           bgColor="bg-green-50" 
//         />
//         <StatCard 
//           title="Unpaid" 
//           value={stats.pending} 
//           icon={AlertCircle} 
//           colorClass="text-red-600" 
//           bgColor="bg-red-50" 
//         />
        
//         {/* Total Revenue with Hover Breakdown */}
//         <StatCard 
//           title="Total Revenue" 
//           value={`${stats.revenue.toLocaleString()} ETB`} 
//           icon={Wallet} 
//           colorClass="text-blue-600" 
//           bgColor="bg-blue-50"
//           tooltipContent={recentBreakdown}
//         />
//       </div>

//       <div className="charts-main-grid">
//         <div className="chart-card large">
//           <div className="chart-header">
//             <h3>Revenue Growth (Monthly)</h3>
//             <TrendingUp size={16} className="text-green-600" />
//           </div>
//           <div style={{ height: '320px', marginTop: '20px' }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={monthlyRevenue}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
//                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
//                 <Tooltip cursor={{fill: '#F9FAFB'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px rgba(0,0,0,0.05)' }} />
//                 <Bar dataKey="revenue" fill="#111111" radius={[6, 6, 0, 0]} barSize={45} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="chart-card small">
//           <h3>Payment Status</h3>
//           <div style={{ height: '250px', marginTop: '20px' }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={[
//                 { name: 'Paid', val: stats.active }, 
//                 { name: 'Unpaid', val: stats.pending }
//               ]}>
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} />
//                 <Bar dataKey="val" radius={[4, 4, 0, 0]} barSize={50}>
//                   <Cell fill="#10B981" />
//                   <Cell fill="#EF4444" />
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//           <div className="status-legend">
//             <div className="legend-item"><span className="dot green"></span> Active Members</div>
//             <div className="legend-item"><span className="dot red"></span> Pending/Expired</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }