
import React from 'react';
import { supabase } from '../lib/supabase';
import { LayoutDashboard, Users, LogOut, TrendingUp } from 'lucide-react';
import './Sidebar.css';
import gymLogo from '../assets/teddy.jpg';
export default function Sidebar({ activePage, setActivePage, userEmail }) {
  
  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Error signing out:', error.message);
  };

  return (
    <aside className="gym-sidebar">
      {/* Top Section: Logo and Navigation */}
      <div className="sidebar-nav-content">
        <div className="sidebar-header">
           <div className="logo-badge">
            {/* Replace 'logo.png' with your actual image path */}
            <img src={gymLogo} alt="Gym Logo" className="logo-img" />
          </div>
          <div className="profile-details">
            <h2 className="text-gradient-lime text-4xl mb-2">ALL TIME GYM PORTAL</h2>
            <p className="user-email">{userEmail}</p>
          </div>
        </div>

        <nav className="nav-group">
          <button 
            className={`nav-btn ${activePage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('dashboard')}
          >
            <LayoutDashboard size={20} /> 
            <span>Dashboards</span>
          </button>
          
          <button 
            className={`nav-btn ${activePage === 'members' ? 'active' : ''}`}
            onClick={() => setActivePage('members')}
          >
            <Users size={20} /> 
            <span>Member</span>
          </button>
        </nav>
      </div>

      {/* Bottom Section: Sign Out */}
      <div className="sidebar-footer">
        <button className="nav-btn signout-btn" onClick={handleSignOut}>
          <LogOut size={20} /> 
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}