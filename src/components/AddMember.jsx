
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Calendar, Mail, Phone, User, Award } from 'lucide-react';
import './AddMember.css';

export default function AddMember({ onBack }) {
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    email: '',
    plan_type: '', 
    price: 0,
    start_date: new Date().toISOString().split('T')[0],
  });

  const [calculatedEndDate, setCalculatedEndDate] = useState('');

  const plans = [
    { name: 'Monthly', price: 2500, months: 1 },
    { name: 'Quarterly', price: 7000, months: 3 },
    { name: 'Semi-Annual', price: 13500, months: 6 },
    { name: 'Yearly', price: 26000, months: 12 }
  ];

  useEffect(() => {
    if (formData.plan_type && formData.start_date) {
      const selectedPlan = plans.find(p => p.name === formData.plan_type);
      const start = new Date(formData.start_date);
      const end = new Date(start);
      end.setMonth(start.getMonth() + selectedPlan.months);
      setCalculatedEndDate(end.toISOString().split('T')[0]);
    }
  }, [formData.plan_type, formData.start_date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.plan_type) return alert("Please select a membership plan!");

    const { error } = await supabase.from('members').insert([{
      ...formData,
      end_date: calculatedEndDate,
      status: 'pending'
    }]);

    if (!error) {
      onBack();
    } else {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="add-member-view">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="add-card">
        <header className="form-header">
          <h2 className="text-gradient-lime">Register New Member</h2>
          <p>Create a premium membership profile in the system.</p>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="input-grid">
            <div className="field-group">
              <label><User size={14} color="#9eff00"/> Full Name *</label>
              <input type="text" required placeholder="e.g. Tedyee" 
                onChange={e => setFormData({...formData, full_name: e.target.value})} />
            </div>
            <div className="field-group">
              <label><Phone size={14} color="#9eff00"/> Phone Number *</label>
              <input type="text" required placeholder="09..." 
                onChange={e => setFormData({...formData, phone_number: e.target.value})} />
            </div>
            <div className="field-group full-width">
              <label><Mail size={14} color="#9eff00"/> Email Address (Optional)</label>
              <input type="email" placeholder="example@gym.com" 
                onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
          </div>

          <h3 className="section-title"><Award size={14} /> Select Membership Plan</h3>
          <div className="plan-grid-selection">
            {plans.map(p => (
              <div key={p.name} 
                className={`plan-item ${formData.plan_type === p.name ? 'active' : ''}`}
                onClick={() => setFormData({...formData, plan_type: p.name, price: p.price})}>
                <span className="plan-n">{p.name}</span>
                <span className="plan-p">{p.price.toLocaleString()} ETB</span>
              </div>
            ))}
          </div>

          <div className="input-grid">
            <div className="field-group">
              <label><Calendar size={14} color="#9eff00"/> Starting Date</label>
              <input type="date" className="date-input" value={formData.start_date}
                onChange={e => setFormData({...formData, start_date: e.target.value})} />
            </div>
            <div className="field-group">
              <label><Calendar size={14} color="#9eff00"/> Expiration Date</label>
              <div className="date-display-box">
                {calculatedEndDate || "Select a plan..."}
              </div>
            </div>
          </div>

          <button type="submit" className="confirm-btn">
            Confirm & Save Member
          </button>
        </form>
      </div>
    </div>
  );
}
