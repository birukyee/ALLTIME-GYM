import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { Plus, Eye, CheckCircle, Trash2 } from 'lucide-react';
import MemberDetails from './MemberDetails'; 
import './Members.css';

export default function Members({ onAddClick }) {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMembers = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) console.error(error);
    if (data) setMembers(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  // Handle Quick Approve from the Table
  const handleApprove = async (e, member) => {
    e.stopPropagation();
    
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonth = monthNames[new Date().getMonth()];

    // 1. Record Payment for the Graph
    const { error: payError } = await supabase.from('payments').insert([{
      member_id: member.id,
      amount: Number(member.price),
      month_label: currentMonth
    }]);

    if (payError) return alert("Graph Error: " + payError.message);

    // 2. Update Member Revenue and Status
    const newTotalPaid = (Number(member.total_paid) || 0) + Number(member.price);

    const { error: updateError } = await supabase
      .from('members')
      .update({ 
        status: 'paid',
        total_paid: newTotalPaid 
      })
      .eq('id', member.id);

    if (!updateError) {
      fetchMembers(); 
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to remove this member?")) {
      const { error } = await supabase.from('members').delete().eq('id', id);
      if (!error) fetchMembers();
    }
  };

  const getStatus = (m) => {
    const today = new Date();
    const expiry = new Date(m.end_date);
    if (m.status === 'pending') return { label: 'Unpaid', class: 'unpaid' };
    return expiry < today ? { label: 'Expired', class: 'expired' } : { label: 'Paid', class: 'paid' };
  };

  if (selectedMember) {
    return (
      <MemberDetails 
        member={selectedMember} 
        onBack={() => {
          setSelectedMember(null);
          fetchMembers(); 
        }} 
      />
    );
  }

  return (
    <div className="members-page-wrapper">
      <header className="members-header">
        <div className="header-text">
          <h1>Member Directory</h1>
          <p>{members.length} Total Members</p>
        </div>
        <button className="btn-green-add" onClick={onAddClick}>
          <Plus size={20} /> Add Member
        </button>
      </header>

      <div className="table-card">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Phone</th>
              <th>Plan</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => {
              const status = getStatus(m);
              return (
                <tr key={m.id} onClick={() => setSelectedMember(m)} className="clickable-row">
                  <td className="name-cell">{m.full_name}</td>
                  <td>{m.phone_number}</td>
                  <td><span className="plan-tag">{m.plan_type}</span></td>
                  <td>
                    <span className={`status-pill ${status.class}`}>
                      {status.label}
                    </span>
                  </td>
                  <td>
                    <div className="action-flex">
                      <button className="icon-btn eye"><Eye size={18} /></button>
                      {m.status === 'pending' && (
                        <button className="icon-btn check" onClick={(e) => handleApprove(e, m)}>
                          <CheckCircle size={18} />
                        </button>
                      )}
                      <button className="icon-btn trash" onClick={(e) => handleDelete(e, m.id)}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
// import React, { useState, useEffect, useCallback } from 'react';
// import { supabase } from '../lib/supabase';
// import { Plus, CheckCircle, Edit2, Trash2 } from 'lucide-react';
// import AddMember from './AddMember'; // Ensure this path is correct
// import './Members.css';

// export default function Members() {
//   const [members, setMembers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showAddForm, setShowAddForm] = useState(false);

//   // Use useCallback to prevent the function from being "red" or causing loops
//   const fetchMembers = useCallback(async () => {
//     setLoading(true);
//     const { data, error } = await supabase
//       .from('members')
//       .select('*')
//       .order('created_at', { ascending: false });
    
//     if (!error && data) setMembers(data);
//     setLoading(false);
//   }, []);

//   useEffect(() => {
//     fetchMembers();
//   }, [fetchMembers]); // fetchMembers is now a stable dependency

//   const handleApprove = async (id) => {
//     const { error } = await supabase
//       .from('members')
//       .update({ status: 'paid' })
//       .eq('id', id);
//     if (!error) fetchMembers();
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this member?")) {
//       const { error } = await supabase.from('members').delete().eq('id', id);
//       if (!error) fetchMembers();
//     }
//   };

//   if (showAddForm) {
//     return <AddMember onBack={() => { setShowAddForm(false); fetchMembers(); }} />;
//   }

//   return (
//     <div className="gym-members-content">
//       <header className="main-header">
//         <div>
//           <h1>Members</h1>
//           <p>Manage gym members and their payments</p>
//         </div>
//         <button className="btn-add" onClick={() => setShowAddForm(true)}>
//           <Plus size={18} /> Add Member
//         </button>
//       </header>

//       <div className="members-table-container">
//         <table className="members-table">
//           <thead>
//             <tr>
//               <th>Full Name</th>
//               <th>Phone</th>
//               <th>Plan</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {members.map((m) => (
//               <tr key={m.id}>
//                 <td className="font-bold">{m.full_name}</td>
//                 <td>{m.phone_number}</td>
//                 <td><span className="plan-badge">{m.plan_type}</span></td>
//                 <td>
//                   <span className={`status-pill ${m.status}`}>
//                     {m.status === 'pending' ? 'Unpaid' : 'Paid'}
//                   </span>
//                 </td>
//                 <td>
//                   <div className="action-group">
//                     {m.status === 'pending' && (
//                       <button onClick={() => handleApprove(m.id)} className="icon-btn approve">
//                         <CheckCircle size={18} />
//                       </button>
//                     )}
//                     <button className="icon-btn edit"><Edit2 size={18} /></button>
//                     <button onClick={() => handleDelete(m.id)} className="icon-btn delete">
//                       <Trash2 size={18} />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }