

import React from 'react';
import { supabase } from '../lib/supabase';
import { LayoutDashboard, Users, LogOut } from 'lucide-react';
import './Sidebar.css';
import gymLogo from '../assets/teddy.jpg';

export default function Sidebar({ activePage, setActivePage, userEmail }) {
  
  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Error signing out:', error.message);
  };

  return (
    <aside className="gym-sidebar">
      {/* Top Section */}
      <div className="sidebar-top-content">
        <div className="sidebar-header">
          <div className="logo-badge">
            <img src={gymLogo} alt="Gym Logo" className="logo-img" />
          </div>
          <div className="profile-details">
            <h2 className="text-gradient-lime">ALL TIME GYM</h2>
            <p className="user-email">{userEmail}</p>
          </div>
        </div>

        <nav className="nav-group">
          <button 
            className={`nav-btn ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
          >
            <LayoutDashboard size={22} /> 
            <span>Dashboard</span>
          </button>
          
          <button 
            className={`nav-btn ${activePage === 'members' ? 'active' : ''}`}
            onClick={() => setActivePage('members')}
          >
            <Users size={22} /> 
            <span>Members</span>
          </button>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="sidebar-footer">
        <button className="nav-btn signout-btn" onClick={handleSignOut}>
          <LogOut size={22} /> 
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}