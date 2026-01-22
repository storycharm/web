import styles from '../../pages/Order.module.css';

const THEMES = ['Adventure', 'Fairy Tale', 'Superhero', 'Animals', 'Space', 'Educational', 'Custom'];

export default function Step3Story({ data, update, next, back }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.theme) {
      alert("Please select a story theme!");
      return;
    }
    next();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-center mb-4">Step 3: The Adventure</h2>
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Choose a Story Theme *</label>
        <select 
          name="theme" 
          className={styles.select}
          value={data.theme} 
          onChange={(e) => update({ theme: e.target.value })}
        >
          <option value="">Select a Theme...</option>
          {THEMES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {data.theme === 'Custom' && (
        <div className={styles.formGroup}>
          <label className={styles.label}>Describe Your Custom Theme</label>
          <textarea 
            className={styles.textarea}
            value={data.customTheme}
            onChange={(e) => update({ customTheme: e.target.value })}
            placeholder="Describe the world or setting you want..."
          />
        </div>
      )}

      <div className={styles.formGroup}>
        <label className={styles.label}>Moral or Lesson (Optional)</label>
        <input 
          type="text" 
          className={styles.input}
          value={data.moral} 
          onChange={(e) => update({ moral: e.target.value })}
          placeholder="e.g. The importance of sharing, bravery, kindness..."
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Specific Character Requests</label>
        <textarea 
          className={styles.textarea}
          rows="2"
          value={data.characterRequests} 
          onChange={(e) => update({ characterRequests: e.target.value })}
          placeholder="e.g. A wise old owl named Hoot, a dragon that loves cupcakes..."
        />
      </div>

       <div className={styles.formGroup}>
        <label className={styles.label}>Friends, Family, or Pets to Include</label>
        <textarea 
          className={styles.textarea}
          rows="2"
          value={data.companions} 
          onChange={(e) => update({ companions: e.target.value })}
          placeholder="e.g. Best friend 'Max', Dog 'Buddy', Mom and Dad..."
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Special Birthday Message (Dedication)</label>
        <textarea 
          className={styles.textarea}
          rows="2"
          value={data.birthdayMessage} 
          onChange={(e) => update({ birthdayMessage: e.target.value })}
          placeholder="To our little superhero on your 5th birthday! Love, Mom & Dad."
        />
      </div>

      <div className="flex-center" style={{ gap: '20px', alignItems: 'flex-start' }}>
        <div className={styles.formGroup} style={{ flex: 1 }}>
          <label className={styles.label}>Illustration Style Preference</label>
          <select 
            className={styles.select}
            value={data.illustrationStyle} 
            onChange={(e) => update({ illustrationStyle: e.target.value })}
          >
            <option value="">No Preference</option>
            <option value="Watercolor">Watercolor</option>
            <option value="Cartoon">Cartoon / Vector</option>
            <option value="Realistic">Realistic</option>
            <option value="Whimsical">Whimsical / Magic</option>
             <option value="Sketch">Pencil Sketch</option>
          </select>
        </div>

        <div className={styles.formGroup} style={{ flex: 1 }}>
          <label className={styles.label}>Content to Avoid</label>
           <input 
            type="text" 
            className={styles.input}
            value={data.avoidContent} 
            onChange={(e) => update({ avoidContent: e.target.value })}
            placeholder="e.g. Spiders, the dark, clowns..."
          />
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button type="button" className="btn btn-secondary" onClick={back}>Back</button>
        <button type="submit" className="btn btn-primary">Next Step</button>
      </div>
    </form>
  );
}
