import styles from '../../pages/Order.module.css';

export default function Step1Basics({ data, update, next }) {
  const handleChange = (e) => {
    update({ [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!data.childName || !data.age) {
      alert("Please fill in the child's name and age!");
      return;
    }
    next();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-center mb-4">Step 1: The Hero</h2>
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Child's First Name *</label>
        <input 
          type="text" 
          name="childName" 
          className={styles.input}
          value={data.childName} 
          onChange={handleChange}
          placeholder="e.g. Leo"
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Nickname (Optional)</label>
        <input 
          type="text" 
          name="nickname" 
          className={styles.input}
          value={data.nickname} 
          onChange={handleChange}
          placeholder="e.g. 'Little Lion'"
        />
      </div>

      <div className="flex-center" style={{ gap: '20px' }}>
        <div className={styles.formGroup} style={{ flex: 1 }}>
          <label className={styles.label}>Age *</label>
          <input 
            type="number" 
            name="age" 
            className={styles.input}
            value={data.age} 
            onChange={handleChange}
            min="1" max="12"
          />
        </div>

        <div className={styles.formGroup} style={{ flex: 1 }}>
          <label className={styles.label}>Gender</label>
          <select 
            name="gender" 
            className={styles.select}
            value={data.gender} 
            onChange={handleChange}
          >
            <option value="">Select...</option>
            <option value="Boy">Boy</option>
            <option value="Girl">Girl</option>
            <option value="Neutral">Neutral / Prefer not to say</option>
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Birthday Date (for special message)</label>
        <input 
          type="date" 
          name="birthday" 
          className={styles.input}
          value={data.birthday} 
          onChange={handleChange}
        />
      </div>

      <div className={styles.buttonGroup} style={{ justifyContent: 'flex-end' }}>
        <button type="submit" className="btn btn-primary">Next Step</button>
      </div>
    </form>
  );
}
