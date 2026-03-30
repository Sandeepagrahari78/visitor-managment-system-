import React, { useState } from 'react';
import { UserCheck, Building2, User } from 'lucide-react';

export default function KioskHome() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    host: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.name && formData.host) {
      // Save to localStorage mimicking DB
      const visitors = JSON.parse(localStorage.getItem('vms_visitors') || '[]');
      const newVisitor = {
        id: Date.now().toString(),
        ...formData,
        checkInTime: new Date().toISOString(),
        status: 'active'
      };
      localStorage.setItem('vms_visitors', JSON.stringify([newVisitor, ...visitors]));
      setStep(2);
      
      // Auto reset after 5s
      setTimeout(() => {
        setStep(1);
        setFormData({ name: '', company: '', host: '' });
      }, 5000);
    }
  };

  return (
    <div className="kiosk-wrapper animate-fade-in">
      {step === 1 ? (
        <div className="kiosk-card glass-panel flex-col align-center">
          <div className="kiosk-header">
            <h1>Welcome to HQ</h1>
            <p>Please check in to notify your host</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input required type="text" name="name" className="form-control" placeholder="Jane Doe" value={formData.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Company (Optional)</label>
              <input type="text" name="company" className="form-control" placeholder="Acme Inc." value={formData.company} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Host's Name</label>
              <input required type="text" name="host" className="form-control" placeholder="John Smith" value={formData.host} onChange={handleChange} />
            </div>
            <button type="submit" className="btn btn-primary" style={{marginTop: '1rem'}}>
              <UserCheck size={20} /> Complete Check-In
            </button>
          </form>
        </div>
      ) : (
        <div className="kiosk-card glass-panel" style={{textAlign: 'center'}}>
          <div className="success-icon-wrap">
            <UserCheck size={80} color="var(--success)" />
          </div>
          <div className="kiosk-header">
            <h1>You're All Set!</h1>
            <p>We've notified {formData.host} that you have arrived.</p>
          </div>
          <p style={{color: 'var(--text-muted)'}}>Please take a seat.<br/>This screen will automatically reset.</p>
        </div>
      )}
    </div>
  );
}
