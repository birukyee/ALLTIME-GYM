import React from 'react';
import { User, Mail, Phone, MessageSquare, Send } from 'lucide-react'; // Optional: icon library

const GymContactForm = () => {
  const styles = {
    container: {
      backgroundColor: '#121212',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: '"Inter", sans-serif',
      color: '#FFFFFF',
    },
    headerText: {
      color: '#FFD700', // Golden
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '10px',
      textAlign: 'center' as const,
    },
    subText: {
      color: '#AAAAAA',
      maxWidth: '500px',
      textAlign: 'center' as const,
      marginBottom: '40px',
      fontSize: '14px',
      lineHeight: '1.5',
    },
    card: {
      backgroundColor: '#1E1E1E',
      width: '100%',
      maxWidth: '450px',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 0 30px rgba(255, 215, 0, 0.1)',
      border: '1px solid #333',
    },
    cardHeader: {
      background: 'linear-gradient(90deg, #D4AF37 0%, #FFD700 100%)', // Golden Gradient
      padding: '20px',
      textAlign: 'center' as const,
      color: '#000',
      fontWeight: '800',
      fontSize: '22px',
      textTransform: 'uppercase' as const,
    },
    formBody: {
      padding: '30px',
    },
    inputGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      color: '#32CD32', // Lime Green
      marginBottom: '8px',
      fontSize: '14px',
      fontWeight: '600',
    },
    inputWrapper: {
      position: 'relative' as const,
      display: 'flex',
      alignItems: 'center',
    },
    icon: {
      position: 'absolute' as const,
      left: '12px',
      color: '#32CD32',
    },
    input: {
      width: '100%',
      backgroundColor: '#121212',
      border: '1.5px solid #32CD32',
      borderRadius: '10px',
      padding: '12px 12px 12px 40px',
      color: '#FFFFFF',
      outline: 'none',
      fontSize: '14px',
    },
    textarea: {
      width: '100%',
      backgroundColor: '#121212',
      border: '1.5px solid #32CD32',
      borderRadius: '10px',
      padding: '12px 12px 12px 40px',
      color: '#FFFFFF',
      outline: 'none',
      fontSize: '14px',
      minHeight: '100px',
      resize: 'vertical' as const,
    },
    button: {
      width: '100%',
      backgroundColor: '#32CD32', // Lime
      color: '#000',
      border: 'none',
      padding: '15px',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      marginTop: '10px',
      transition: 'transform 0.2s',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.headerText}>Let's Connect</h1>
      <p style={styles.subText}>
        Have questions about managing your members, staff, or class schedules? 
        Drop us a message and we’ll help optimize your gym.
      </p>

      <div style={styles.card}>
        <div style={styles.cardHeader}>Get In Touch</div>
        
        <form style={styles.formBody} onSubmit={(e) => e.preventDefault()}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Your Name</label>
            <div style={styles.inputWrapper}>
              <User size={18} style={styles.icon} />
              <input type="text" placeholder="John Doe" style={styles.input} />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrapper}>
              <Mail size={18} style={styles.icon} />
              <input type="email" placeholder="your@email.com" style={styles.input} />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Phone Number</label>
            <div style={styles.inputWrapper}>
              <Phone size={18} style={styles.icon} />
              <input type="tel" placeholder="+1234567890" style={styles.input} />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Your Message</label>
            <div style={styles.inputWrapper}>
              <MessageSquare size={18} style={{ ...styles.icon, top: '14px' }} />
              <textarea placeholder="Tell us about your project..." style={styles.textarea} />
            </div>
          </div>

          <button 
            style={styles.button}
            onMouseOver={(e) => (e.currentTarget.style.filter = 'brightness(1.1)')}
            onMouseOut={(e) => (e.currentTarget.style.filter = 'brightness(1)')}
          >
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default GymContactForm;