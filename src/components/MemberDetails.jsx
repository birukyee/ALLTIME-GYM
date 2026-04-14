
// import React from 'react';
// import { supabase } from '../lib/supabase';
// import { 
//   ArrowLeft, Phone, Mail, Award, Calendar, 
//   CheckCircle, XCircle, Trash2, Clock, User, Hash 
// } from 'lucide-react';
// import './MemberDetails.css';

// export default function MemberDetails({ member, onBack }) {
  
//   const handleUpdateStatus = async (newStatus) => {
//     if (newStatus === 'paid') {
//       const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//       const now = new Date();
//       const currentMonth = monthNames[now.getMonth()];

//       // 1. Record the Payment for the Dashboard Graph
//       const { error: payError } = await supabase.from('payments').insert([{
//         member_id: member.id,
//         amount: Number(member.price),
//         month_label: currentMonth
//       }]);

//       if (payError) return alert("Graph Error: " + payError.message);

//       // 2. Logic for "Catch-up" Payments
//       const planMapping = { 'Monthly': 1, 'Quarterly': 3, 'Semi-Annual': 6, 'Yearly': 12 };
//       const monthsToAdd = planMapping[member.plan_type] || 1;
      
//       let startDate;
//       let existingEndDate = member.end_date ? new Date(member.end_date) : null;

//       // FIX: If they have an existing end_date, we continue from there (even if it was months ago)
//       // This ensures they pay for the "missing" months first.
//       if (existingEndDate) {
//         startDate = existingEndDate;
//       } else {
//         // If it's a brand new member with no dates, start from registration date or today
//         startDate = member.created_at ? new Date(member.created_at) : new Date();
//       }

//       const newEndDate = new Date(startDate);
//       newEndDate.setMonth(startDate.getMonth() + monthsToAdd);

//       // 3. Determine Status: Are they still behind?
//       // If the new end_date is still before "Today", they stay 'expired' or 'pending'
//       // effectively requiring another "Approve" click to get to the current month.
//       const finalStatus = newEndDate > now ? 'paid' : 'expired';

//       const updatedTotalPaid = (Number(member.total_paid) || 0) + Number(member.price);

//       const { error: updateError } = await supabase.from('members').update({
//         status: finalStatus,
//         total_paid: updatedTotalPaid,
//         start_date: startDate.toISOString().split('T')[0],
//         end_date: newEndDate.toISOString().split('T')[0]
//       }).eq('id', member.id);

//       if (!updateError) {
//         const msg = finalStatus === 'paid' 
//           ? "Member is now fully PAID." 
//           : "Payment added, but member is still EXPIRED (needs more payments to catch up).";
//         alert(msg);
//         onBack();
//       }

//     } else {
//       // DEDUCTION LOGIC (If set to unpaid)
//       const { data: lastPayment } = await supabase
//         .from('payments')
//         .select('*')
//         .eq('member_id', member.id)
//         .order('created_at', { ascending: false })
//         .limit(1)
//         .single();

//       if (lastPayment) {
//         await supabase.from('payments').delete().eq('id', lastPayment.id);
//         const deductedTotal = Math.max(0, (Number(member.total_paid) || 0) - Number(lastPayment.amount));
        
//         // When deducting, we move the end_date back by the plan amount
//         const planMapping = { 'Monthly': 1, 'Quarterly': 3, 'Semi-Annual': 6, 'Yearly': 12 };
//         const monthsToSub = planMapping[member.plan_type] || 1;
//         const currentEnd = new Date(member.end_date);
//         currentEnd.setMonth(currentEnd.getMonth() - monthsToSub);

//         await supabase.from('members').update({
//           status: 'pending',
//           total_paid: deductedTotal,
//           end_date: currentEnd.toISOString().split('T')[0]
//         }).eq('id', member.id);
//       }
//       onBack();
//     }
//   };

//   const registrationDate = member.created_at ? new Date(member.created_at).toLocaleDateString() : "N/A";

//   return (
//     <div className="profile-view-container">
//       <button className="back-navigation" onClick={onBack}><ArrowLeft size={20} /> Back</button>
//       <div className="profile-main-card">
//         <div className="profile-sidebar">
//           <div className="avatar-large">{member.full_name.charAt(0)}</div>
//           <h2>{member.full_name}</h2>
//           <span className={`badge-large ${member.status}`}>{member.status}</span>
//           <div className="admin-actions-vertical">
//             <button className="btn-approve" onClick={() => handleUpdateStatus('paid')}>
//               <CheckCircle size={18} /> Approve Plan
//             </button>
//             <button className="btn-cancel" onClick={() => handleUpdateStatus('pending')}>
//               <XCircle size={18} /> Set Unpaid (Deduct)
//             </button>
//           </div>
//         </div>

//         <div className="profile-info-content">
//           <div className="info-section">
//             <h3><Award size={18} /> Membership Status</h3>
//             <div className="info-grid">
//               <div className="info-box">
//                 <label>Plan Type</label>
//                 <p>{member.plan_type} ({member.price} ETB)</p>
//               </div>
//               <div className="info-box highlighted">
//                 <label>Total Revenue</label>
//                 <p>{member.total_paid || 0} ETB</p>
//               </div>
//               <div className="info-box">
//                 <label>Current Coverage Ends</label>
//                 <p style={{color: new Date(member.end_date) < new Date() ? '#EF4444' : '#10B981', fontWeight: 'bold'}}>
//                   {member.end_date || "No Date"}
//                 </p>
//               </div>
              
//             </div>
//           </div>

//           <div className="info-section">
//             <h3><User size={18} /> Member Details</h3>
//             <div className="info-grid">
//               <div className="info-box"><label>Phone</label><p>{member.phone_number}</p></div>
//               <div className="info-box"><label>Registered</label><p>{registrationDate}</p></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { 
  ArrowLeft, Phone, Mail, Award, Calendar, 
  CheckCircle, XCircle, Trash2, Clock, User, Wallet, AlertTriangle 
} from 'lucide-react';
import './MemberDetails.css';

export default function MemberDetails({ member, onBack }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleUpdateStatus = async (newStatus) => {
    const now = new Date();
    const planMapping = { 'Monthly': 1, 'Quarterly': 3, 'Semi-Annual': 6, 'Yearly': 12 };
    const monthsDiff = planMapping[member.plan_type] || 1;
    const registrationDate = new Date(member.created_at);

    if (newStatus === 'paid') {
      // --- 1. RATIONAL APPROVAL LOGIC ---
      const confirmPay = window.confirm(`Confirm payment of ${member.price} ETB?`);
      if (!confirmPay) return;

      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const currentMonth = monthNames[now.getMonth()];

      // Record Payment for Graph
      const { error: payError } = await supabase.from('payments').insert([{
        member_id: member.id,
        amount: Number(member.price),
        month_label: currentMonth
      }]);

      if (payError) return alert("Database Error: " + payError.message);

      // DATE LOGIC: No gaps, no extra time.
      let finalStart;
      if (!member.end_date) {
        // FIRST TIME: Start exactly on registration date
        finalStart = registrationDate;
      } else {
        // RENEWAL: Start exactly where the previous month ended
        finalStart = new Date(member.end_date);
      }

      const finalEnd = new Date(finalStart);
      finalEnd.setMonth(finalStart.getMonth() + monthsDiff);

      const finalStatus = finalEnd > now ? 'paid' : 'expired';
      const updatedTotal = (Number(member.total_paid) || 0) + Number(member.price);

      await supabase.from('members').update({
        status: finalStatus,
        total_paid: updatedTotal,
        start_date: finalStart.toISOString().split('T')[0],
        end_date: finalEnd.toISOString().split('T')[0]
      }).eq('id', member.id);

      onBack();

    } else {
      // --- 2. RATIONAL UNPAID LOGIC (ROLLBACK) ---
      const { data: lastPayment } = await supabase
        .from('payments')
        .select('*')
        .eq('member_id', member.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (lastPayment) {
        const confirmUndo = window.confirm("Undo last payment? Dates will return to previous state.");
        if (!confirmUndo) return;

        await supabase.from('payments').delete().eq('id', lastPayment.id);
        
        // Roll back dates by exactly the plan duration
        const oldEnd = new Date(member.end_date);
        const rolledBackEnd = new Date(oldEnd);
        rolledBackEnd.setMonth(oldEnd.getMonth() - monthsDiff);

        const oldStart = new Date(member.start_date);
        const rolledBackStart = new Date(oldStart);
        rolledBackStart.setMonth(oldStart.getMonth() - monthsDiff);

        const deductedTotal = Math.max(0, (Number(member.total_paid) || 0) - Number(lastPayment.amount));

        // If the rollback reaches the join date, clear everything
        const isInitialState = rolledBackEnd <= registrationDate;

        await supabase.from('members').update({
          status: isInitialState ? 'pending' : (rolledBackEnd < now ? 'expired' : 'paid'),
          total_paid: deductedTotal,
          start_date: isInitialState ? null : rolledBackStart.toISOString().split('T')[0],
          end_date: isInitialState ? null : rolledBackEnd.toISOString().split('T')[0]
        }).eq('id', member.id);
      } else {
        // If no payment exists, just reset status and don't touch dates
        await supabase.from('members').update({ status: 'pending' }).eq('id', member.id);
      }
      onBack();
    }
  };

  const confirmDelete = async () => {
    const { error } = await supabase.from('members').delete().eq('id', member.id);
    if (!error) onBack();
  };

  return (
    <div className="profile-view-container">
      <button className="back-navigation" onClick={onBack}><ArrowLeft size={20} /> Back</button>
      
      <div className="profile-main-card">
        <div className="profile-sidebar">
          <div className="avatar-large">{member.full_name.charAt(0)}</div>
          <h2>{member.full_name}</h2>
          <span className={`badge-large ${member.status}`}>{member.status}</span>
          
          <div className="admin-actions-vertical">
            <button className="btn-approve" onClick={() => handleUpdateStatus('paid')}>
              <CheckCircle size={18} /> Approve Payment
            </button>
            {/* <button className="btn-cancel" onClick={() => handleUpdateStatus('pending')}>
              <XCircle size={18} /> Set Unpaid (Rollback)
            </button> */}
            <button className="btn-delete-profile" onClick={() => setShowDeleteModal(true)}>
              <Trash2 size={18} /> Delete Member
            </button>
          </div>
        </div>

        <div className="profile-info-content">
          
          {/* 1. ACCESS SCHEDULE (Now at the top) */}
          <div className="info-section">
            <h3><Calendar size={18} /> Gym Access Schedule</h3>
            <div className="info-grid">
              <div className="info-box">
                <label>Coverage Start</label>
                <p>{member.start_date || "Not Active"}</p>
              </div>
              <div className="info-box">
                <label>Coverage Expiry</label>
                <p style={{ color: new Date(member.end_date) < new Date() ? '#EF4444' : '#10B981', fontWeight: 'bold' }}>
                  {member.end_date || "No Payment Found"}
                </p>
              </div>
            </div>
          </div>

          {/* 2. FINANCIAL SUMMARY */}
          <div className="info-section revenue-highlight">
            <h3><Wallet size={18} /> Financial Summary</h3>
            <div className="info-grid">
              <div className="info-box gold-border">
                <label>Lifetime Total Paid</label>
                <p className="total-amount">{member.total_paid || 0} ETB</p>
              </div>
              <div className="info-box">
                <label>Plan Type</label>
                <p>{member.plan_type} ({member.price} ETB)</p>
              </div>
            </div>
          </div>

          {/* 3. REGISTRATION & CONTACT */}
          <div className="info-section">
            <h3><User size={18} /> Member Identity</h3>
            <div className="info-grid">
               <div className="info-box">
                <label>Registered Date</label>
                <p>{new Date(member.created_at).toLocaleDateString()}</p>
              </div>
              <div className="info-box">
                <label>Email Address</label>
                <p>{member.email || "N/A"}</p>
              </div>
              <div className="info-box">
                <label>Phone Number</label>
                <p>{member.phone_number}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="confirmation-card">
            <div className="warning-icon"><AlertTriangle size={40} color="#EF4444" /></div>
            <h3>Delete Record?</h3>
            <p>Delete <strong>{member.full_name}</strong>? All history will be lost.</p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button className="btn-danger" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}