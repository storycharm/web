import styles from '../../pages/Order.module.css';

const TRAITS = ['Brave', 'Curious', 'Kind', 'Funny', 'Smart', 'Energetic', 'Creative', 'Gentle'];
const COLORS = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'Teal'];

export default function Step2Details({ data, update, next, back }) {
  const toggleTrait = (trait) => {
    const current = data.traits || [];
    if (current.includes(trait)) {
      update({ traits: current.filter(t => t !== trait) });
    } else {
      if (current.length < 3) {
        update({ traits: [...current, trait] });
      } else {
        alert("You can select up to 3 traits.");
      }
    }
  };

  const toggleColor = (color) => {
    const current = data.colors || [];
    if (current.includes(color)) {
      update({ colors: current.filter(c => c !== color) });
    } else {
      update({ colors: [...current, color] });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    next();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-center mb-4">Step 2: Personality</h2>
      
      <div className={styles.formGroup}>
        <label className={styles.label}>Choose up to 3 Traits</label>
        <div className={styles.checkboxGrid}>
          {TRAITS.map(trait => (
            <div 
              key={trait} 
              className={`${styles.checkboxCard} ${data.traits.includes(trait) ? styles.selected : ''}`}
              onClick={() => toggleTrait(trait)}
            >
              {trait}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Favorite Activities / Hobbies</label>
        <textarea 
          name="activities" 
          className={styles.textarea}
          rows="2"
          value={data.activities} 
          onChange={(e) => update({ activities: e.target.value })}
          placeholder="e.g. Playing with dinosaurs, drawing, dancing..."
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Favorite Characters / Inspirations</label>
        <textarea 
          name="characterInspirations" 
          className={styles.textarea}
          rows="2"
          value={data.characterInspirations} 
          onChange={(e) => update({ characterInspirations: e.target.value })}
          placeholder="e.g. Harry Potter, Moana, Spiderman..."
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Favorite Colors</label>
        <div className={styles.checkboxGrid}>
          {COLORS.map(color => (
            <div 
              key={color} 
              className={`${styles.checkboxCard} ${data.colors.includes(color) ? styles.selected : ''}`}
              onClick={() => toggleColor(color)}
              style={{ borderLeft: `5px solid ${color.toLowerCase()}` }}
            >
              {color}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button type="button" className="btn btn-secondary" onClick={back}>Back</button>
        <button type="submit" className="btn btn-primary">Next Step</button>
      </div>
    </form>
  );
}
