import { useState } from 'react';
import styles from '../../pages/Order.module.css';

export default function Step4Delivery({ data, update, back }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.parentName || !data.email) {
      alert("Please provide contact details.");
      return;
    }
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="text-center">
        <h2 style={{ color: 'var(--color-primary)', marginBottom: '20px' }}>Order Received!</h2>
        <p className="mb-4">Thank you, {data.parentName}!</p>
        <p>We are weaving the magic for <strong>{data.childName}'s</strong> story.</p>
        <p>You will receive a confirmation email at <strong>{data.email}</strong> shortly.</p>
        <div style={{ marginTop: '40px' }}>
             <a href="/" className="btn btn-primary">Back to Home</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-center mb-4">Step 4: Delivery</h2>
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Book Format</label>
        <div className={styles.checkboxGrid}>
          <div 
            className={`${styles.checkboxCard} ${data.format === 'digital' ? styles.selected : ''}`}
            onClick={() => update({ format: 'digital' })}
          >
            Digital (PDF)
          </div>
          <div 
            className={`${styles.checkboxCard} ${data.format === 'print' ? styles.selected : ''}`}
            onClick={() => update({ format: 'print' })}
          >
            Hardcover Print
          </div>
           <div 
            className={`${styles.checkboxCard} ${data.format === 'both' ? styles.selected : ''}`}
            onClick={() => update({ format: 'both' })}
          >
            Bundle (Both)
          </div>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Delivery Deadline</label>
        <input 
          type="date" 
          name="deadline"
          className={styles.input}
          value={data.deadline} 
          onChange={(e) => update({ deadline: e.target.value })}
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Parent/Guardian Name *</label>
        <input 
          type="text" 
          name="parentName"
          className={styles.input}
          value={data.parentName} 
          onChange={(e) => update({ parentName: e.target.value })}
          required
        />
      </div>

      <div className="flex-center" style={{ gap: '20px' }}>
        <div className={styles.formGroup} style={{ flex: 1 }}>
          <label className={styles.label}>Email Address *</label>
          <input 
            type="email" 
            name="email"
            className={styles.input}
            value={data.email} 
            onChange={(e) => update({ email: e.target.value })}
            required
          />
        </div>

        <div className={styles.formGroup} style={{ flex: 1 }}>
          <label className={styles.label}>Phone Number</label>
          <input 
            type="tel" 
            name="phone"
            className={styles.input}
            value={data.phone} 
            onChange={(e) => update({ phone: e.target.value })}
            placeholder="(555) 123-4567"
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Location (City/Country)</label>
        <input 
          type="text" 
          name="location"
          className={styles.input}
          value={data.location} 
          onChange={(e) => update({ location: e.target.value })}
          placeholder="e.g. New York, USA"
        />
      </div>

      <div className={styles.buttonGroup}>
        <button type="button" className="btn btn-secondary" onClick={back}>Back</button>
        <button type="submit" className="btn btn-primary">Complete Order</button>
      </div>
    </form>
  );
}
