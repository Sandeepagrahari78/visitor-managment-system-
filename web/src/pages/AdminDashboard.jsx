import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, LogOut, Search, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const [visitors, setVisitors] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('vms_visitors') || '[]');
    setVisitors(data);

    // Poll for new visitors from other tabs (localstorage mimic)
    const interval = setInterval(() => {
      setVisitors(JSON.parse(localStorage.getItem('vms_visitors') || '[]'));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const activeCount = visitors.filter(v => v.status === 'active').length;
  
  const handleCheckOut = (id) => {
    const updated = visitors.map(v => 
      v.id === id ? { ...v, status: 'completed', checkOutTime: new Date().toISOString() } : v
    );
    setVisitors(updated);
    localStorage.setItem('vms_visitors', JSON.stringify(updated));
  };

  const formatTime = (iso) => {
    if(!iso) return '-';
    return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }).format(new Date(iso));
  };

  return (
    <div className="admin-layout animate-fade-in">
      <div className="sidebar">
        <div className="sidebar-logo">
          <Users size={28} color="var(--accent-primary)" /> VMS Admin
        </div>
        <a href="#" className="nav-link active"><LayoutDashboard size={20} /> Dashboard</a>
        <a href="/" className="nav-link" target="_blank"><LogOut size={20} /> Open Kiosk View</a>
      </div>
      
      <div className="main-content">
        <div className="stats-grid">
          <div className="stat-card glass-panel">
            <span className="stat-title">Total Today</span>
            <span className="stat-value">{visitors.length}</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-title">Active Visitors</span>
            <span className="stat-value" style={{color: 'var(--accent-primary)'}}>{activeCount}</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-title">Average Wait</span>
            <span className="stat-value" style={{color: 'var(--text-muted)'}}>4m</span>
          </div>
        </div>

        <div className="data-table-wrapper glass-panel">
          <table className="data-table">
            <thead>
              <tr>
                <th>Visitor</th>
                <th>Company</th>
                <th>Host</th>
                <th>Time In</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visitors.length === 0 && <tr><td colSpan="6" style={{textAlign:'center', color:'var(--text-muted)'}}>No visitors recorded yet.</td></tr>}
              {visitors.map(v => (
                <tr key={v.id}>
                  <td style={{fontWeight: 500}}>{v.name}</td>
                  <td style={{color: 'var(--text-muted)'}}>{v.company || '-'}</td>
                  <td>{v.host}</td>
                  <td>{formatTime(v.checkInTime)}</td>
                  <td>
                    {v.status === 'active' ? 
                      <span className="badge active">Active</span> : 
                      <span className="badge completed">Checked Out</span>
                    }
                  </td>
                  <td>
                    {v.status === 'active' && 
                      <button onClick={() => handleCheckOut(v.id)} style={{background: 'var(--bg-glass)', color: 'white', border: '1px solid var(--border-glass)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', outline: 'none'}}>
                         Check Out
                      </button>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
