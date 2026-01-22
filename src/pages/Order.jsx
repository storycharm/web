import { useState } from 'react';
import Step1Basics from '../features/order/Step1Basics';
import Step2Details from '../features/order/Step2Details';
import Step3Story from '../features/order/Step3Story';
import Step4Delivery from '../features/order/Step4Delivery';
import styles from './Order.module.css';

export default function Order() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    childName: '',
    nickname: '',
    age: '',
    gender: '',
    birthday: '',
    traits: [],
    activities: '',
    characterInspirations: '', // New: Favorite characters/inspirations
    colors: [],
    theme: '',
    customTheme: '',
    moral: '',
    characterRequests: '', // New: Specific character requests
    companions: '', // Family/friends/pets
    birthdayMessage: '', // New: Special birthday message
    illustrationStyle: '', // New: Preference
    avoidContent: '', // New: Content to avoid
    format: 'digital',
    deadline: '',
    parentName: '',
    email: '',
    phone: '', // New
    location: '', // New
    instructions: '',
  });

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Basics data={formData} update={updateFormData} next={nextStep} />;
      case 2:
        return <Step2Details data={formData} update={updateFormData} next={nextStep} back={prevStep} />;
      case 3:
        return <Step3Story data={formData} update={updateFormData} next={nextStep} back={prevStep} />;
      case 4:
        return <Step4Delivery data={formData} update={updateFormData} back={prevStep} />;
      default:
        return <Step1Basics data={formData} update={updateFormData} next={nextStep} />;
    }
  };

  return (
    <div className={styles.orderPage}>
      <div className={`container ${styles.orderContainer}`}>
        <h1 className="text-center">Create Your Story</h1>
        
        {/* Progress Bar */}
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${(currentStep / 4) * 100}%` }}
            ></div>
          </div>
          <div className={styles.stepsIndicator}>
            <span className={currentStep >= 1 ? styles.activeStep : ''}>1. Basics</span>
            <span className={currentStep >= 2 ? styles.activeStep : ''}>2. Details</span>
            <span className={currentStep >= 3 ? styles.activeStep : ''}>3. Story</span>
            <span className={currentStep >= 4 ? styles.activeStep : ''}>4. Delivery</span>
          </div>
        </div>

        <div className={styles.formCard}>
          {renderStep()}
        </div>
      </div>
    </div>
  );
}
