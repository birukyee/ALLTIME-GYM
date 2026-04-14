import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Calendar, Mail, Phone, User } from 'lucide-react';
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
    if (!formData.plan_type) return alert("Please select a plan!");

    const { error } = await supabase.from('members').insert([{
      ...formData,
      end_date: calculatedEndDate,
      status: 'pending'
    }]);

    if (!error) onBack();
    else alert(error.message);
  };

  return (
    <div className="add-member-view">
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Members
      </button>

      <div className="add-card">
        <header className="form-header">
          <h2 className="text-gradient-lime text-4xl mb-2">Register New Member</h2>
          <p>Fill in the details to create a new gym membership.</p>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="input-grid">
            <div className="field-group">
              <label><User size={14}/> Full Name *</label>
              <input type="text" required placeholder="Tedyee" 
                onChange={e => setFormData({...formData, full_name: e.target.value})} />
            </div>
            <div className="field-group">
              <label><Phone size={14}/> Phone Number *</label>
              <input type="text" required placeholder="09..." 
                onChange={e => setFormData({...formData, phone_number: e.target.value})} />
            </div>
            <div className="field-group full-width">
              <label><Mail size={14}/> Email (Optional)</label>
              <input type="email" placeholder="Tedyee@gmail.com" 
                onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
          </div>

          <h3 className="section-title">Select Membership Plan *</h3>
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
              <label><Calendar size={14}/> Starting Date</label>
              <input type="date" className="date-input" value={formData.start_date}
                onChange={e => setFormData({...formData, start_date: e.target.value})} />
            </div>
            <div className="field-group">
              <label><Calendar size={14}/> Expiration Date</label>
              <div className="date-display-box">
                {calculatedEndDate || "Select a plan..."}
              </div>
            </div>
          </div>

          <button type="submit" className="confirm-btn">Confirm & Save Member</button>
        </form>
      </div>
    </div>
  );
}
// import React, { useState, useMemo } from 'react';
// import { supabase } from '../lib/supabase';
// import { ArrowLeft } from 'lucide-react';
// import './AddMember.css';

// export default function AddMember({ onBack }) {
//   const [formData, setFormData] = useState({
//     full_name: '',
//     phone_number: '',
//     email: '', // Optional
//     plan_type: 'Monthly',
//     price: 2500,
//     start_date: new Date().toISOString().split('T')[0]
//   });

//   const plans = [
//     { name: 'Monthly', price: 2500, months: 1 },
//     { name: 'Quarterly', price: 7000, months: 3 },
//     { name: 'Semi-Annual', price: 13500, months: 6 },
//     { name: 'Yearly', price: 26000, months: 12 }
//   ];

//   // Calculate End Date dynamically
//   const endDate = useMemo(() => {
//     const start = new Date(formData.start_date);
//     const plan = plans.find(p => p.name === formData.plan_type);
//     start.setMonth(start.getMonth() + plan.months);
//     return start.toISOString().split('T')[0];
//   }, [formData.start_date, formData.plan_type]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { error } = await supabase.from('members').insert([{
//       ...formData,
//       end_date: endDate,
//       status: 'pending' 
//     }]);
//     if (!error) onBack();
//     else alert(error.message);
//   };

//   return (
//     <div className="add-member-container">
//       <button className="back-link" onClick={onBack}><ArrowLeft size={18} /> Back</button>
//       <div className="add-form-card">
//         <h2>Add New Member</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-grid">
//             <div className="input-group">
//               <label>Full Name *</label>
//               <input type="text" required onChange={e => setFormData({...formData, full_name: e.target.value})} />
//             </div>
//             <div className="input-group">
//               <label>Phone Number *</label>
//               <input type="text" required onChange={e => setFormData({...formData, phone_number: e.target.value})} />
//             </div>
//             <div className="input-group full-width">
//               <label>Email (Optional)</label>
//               <input type="email" onChange={e => setFormData({...formData, email: e.target.value})} />
//             </div>
//           </div>

//           <label className="label-title">Select Plan</label>
//           <div className="plan-selector">
//             {plans.map(p => (
//               <div key={p.name} 
//                 className={`p-card ${formData.plan_type === p.name ? 'active' : ''}`}
//                 onClick={() => setFormData({...formData, plan_type: p.name, price: p.price})}>
//                 <span className="p-title">{p.name}</span>
//                 <span className="p-amt">{p.price} ETB</span>
//               </div>
//             ))}
//           </div>

//           <div className="form-grid">
//             <div className="input-group">
//               <label>Start Date</label>
//               <input type="date" value={formData.start_date} onChange={e => setFormData({...formData, start_date: e.target.value})} />
//             </div>
//             <div className="input-group">
//               <label>Membership End Date</label>
//               <input type="text" disabled value={endDate} className="disabled-input" />
//             </div>
//           </div>

//           <button type="submit" className="btn-submit">Register Member</button>
//         </form>
//       </div>
//     </div>
//   );
// }