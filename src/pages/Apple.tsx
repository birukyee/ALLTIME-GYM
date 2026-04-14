import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
// import SignIn from '../components/SignIn';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';
import Members from '../components/Members';
import AddMember from '../components/AddMember'; // Import the AddMember component
import Login from './Login';
export default function Apple() {
  const [session, setSession] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isAdding, setIsAdding] = useState(false); // New state to track if we are in "Add Mode"

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Reset "isAdding" whenever we switch main tabs from the sidebar
  const handlePageChange = (page) => {
    setCurrentPage(page);
    setIsAdding(false); 
  };

  if (!session) {
    return <Login />;
  }

  return (
    <div className="gym-app-container" style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar 
        activePage={currentPage} 
        setActivePage={handlePageChange} 
        userEmail={session.user.email} 
      />

      <main style={{ flex: 1, marginLeft: '280px', backgroundColor: '#F9FAFB' }}>
        {currentPage === 'dashboard' ? (
          <Dashboard />
        ) : (
          /* Logic: If on members page, show either the List or the Add Form */
          !isAdding ? (
            <Members onAddClick={() => setIsAdding(true)} />
          ) : (
            <AddMember onBack={() => setIsAdding(false)} />
          )
        )}
      </main>
    </div>
  );
}

// import React, { useState, useEffect } from 'react';
// import { supabase } from './lib/supabase';
// import SignIn from './components/SignIn';
// import Sidebar from './components/Sidebar';
// import Dashboard from './components/Dashboard';
// import Members from './components/Members';

// export default function App() {
//   const [session, setSession] = useState(null);
//   const [currentPage, setCurrentPage] = useState('dashboard');

//   useEffect(() => {
//     // 1. Check for an existing session on load
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setSession(session);
//     });

//     // 2. Listen for login/logout events to update the UI
//     const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
//       setSession(session);
//     });

//     return () => subscription.unsubscribe();
//   }, []);

//   // Show Sign In screen if the user is not logged in
//   if (!session) {
//     return <SignIn />;
//   }

//   return (
//     <div className="gym-app-container" style={{ display: 'flex', minHeight: '100vh' }}>
//       {/* Shared Sidebar - Stays visible on all pages */}
//       <Sidebar 
//         activePage={currentPage} 
//         setActivePage={setCurrentPage} 
//         userEmail={session.user.email} 
//       />

//       {/* Dynamic Content Area */}
//       <main style={{ flex: 1, marginLeft: '280px', backgroundColor: '#F9FAFB' }}>
//         {currentPage === 'dashboard' ? (
//           <Dashboard />
//         ) : (
//           <Members />
//         )}
//       </main>
//     </div>
//   );
// }