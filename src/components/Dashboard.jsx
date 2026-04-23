
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Users, CheckCircle, AlertCircle, Wallet } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './Dashboard.css';

const StatCard = ({ title, value, icon: Icon, colorClass, bgColor, tooltipContent }) => (
  <div className="gym-stat-card">
    <div className="gym-stat-card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span className="gym-stat-card-title">{title}</span>
      <div className={`gym-stat-card-icon-wrapper ${bgColor}`} style={{ padding: '8px', borderRadius: '10px' }}>
        <Icon size={20} className={colorClass} />
      </div>
    </div>
    <h2 className="gym-stat-card-value">{value}</h2>
    
    {tooltipContent && (
      <div className="revenue-tooltip">
        <p style={{ fontSize: '0.7rem', color: '#9CA3AF', marginBottom: '8px', borderBottom: '1px solid #333' }}>COLLECTION HISTORY</p>
        {tooltipContent.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
            <span>{item.name}:</span> <span style={{ color: '#9eff00', fontWeight: '700' }}>{item.revenue.toLocaleString()} ETB</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, revenue: 0 });
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const { data: members } = await supabase.from('members').select('*');
      const { data: payments } = await supabase.from('payments').select('*');
      
      if (members && payments) {
        const totalRev = payments.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
        
        setStats({
          total: members.length,
          active: members.filter(m => m.status === 'paid').length,
          pending: members.filter(m => m.status !== 'paid').length,
          revenue: totalRev
        });

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const revenueMap = {};
        payments.forEach(p => {
          revenueMap[p.month_label] = (revenueMap[p.month_label] || 0) + Number(p.amount);
        });

        const chartData = monthNames.map(m => ({ name: m, revenue: revenueMap[m] || 0 }))
          .filter(m => m.revenue > 0 || m.name === monthNames[new Date().getMonth()]);

        setMonthlyRevenue(chartData);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Gym Performance</h1>
        <p>Real-time membership & financial analytics</p>
      </header>

      <div className="stats-grid">
        <StatCard title="Total Members" value={stats.total} icon={Users} colorClass="text-white" bgColor="bg-gray-800" />
        <StatCard title="Active Paid" value={stats.active} icon={CheckCircle} colorClass="text-lime" bgColor="bg-lime-glow" />
        <StatCard title="Unpaid/Expired" value={stats.pending} icon={AlertCircle} colorClass="text-red-500" bgColor="bg-red-900" />
        <StatCard 
          title="Total Revenue" 
          value={`${stats.revenue.toLocaleString()} ETB`} 
          icon={Wallet} 
          colorClass="text-lime" 
          bgColor="bg-lime-glow" 
          tooltipContent={monthlyRevenue.slice(-3).reverse()} 
        />
      </div>

      <div className="charts-main-grid">
        <div className="chart-card">
          <h3>Revenue Flow (ETB)</h3>
          <div style={{ height: '300px', marginTop: '20px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff' }} />
                <Bar dataKey="revenue" fill="#9eff00" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3>Member Distribution</h3>
          <div style={{ height: '300px', marginTop: '20px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[{ name: 'Paid', val: stats.active }, { name: 'Unpaid', val: stats.pending }]}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <Bar dataKey="val" radius={[6, 6, 0, 0]} barSize={60}>
                  <Cell fill="#9eff00" />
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