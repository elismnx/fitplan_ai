import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import { generatePlan } from '../utils/anthropicClient';
import './HomePage.css';

export default function HomePage() {
  const { userStats, setUserStats, setPlan } = usePlan();
  const [form, setForm] = useState({
    age: userStats?.age || '',
    weight: userStats?.currentWeight || '',
    height: userStats?.height || '',
    gender: userStats?.gender || 'male',
    activity: userStats?.activity || 'moderately active',
    goal: userStats?.goal || 'lose weight',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const calculateStats = (formData) => {
    const age = parseFloat(formData.age);
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);

    // BMR Mifflin-St Jeor
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    if (formData.gender === 'male') {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    // TDEE Multiplier
    const multipliers = {
      'sedentary': 1.2,
      'lightly active': 1.375,
      'moderately active': 1.55,
      'very active': 1.725,
    };
    const tdee = bmr * (multipliers[formData.activity] || 1.2);

    // BMI
    const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1);

    // Target Calories
    let calories = tdee;
    if (formData.goal === 'lose weight') {
      calories = tdee - 400;
    } else if (formData.goal === 'gain muscle') {
      calories = tdee + 300;
    }

    return {
      ...formData,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      bmi,
      calories: Math.round(calories),
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.age || !form.weight || !form.height) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const stats = calculateStats(form);
      const fullStats = { ...userStats, ...stats };
      const result = await generatePlan(fullStats);
      setUserStats(fullStats);
      setPlan(result);
      navigate('/results');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="home-page">
      <header>
        <h1>FitPlan AI</h1>
        <p>Your personalized diet & workout plan</p>
      </header>

      <button className="btn-secondary back-btn" onClick={() => navigate('/')}>← Edit Profile</button>
      <form onSubmit={handleSubmit} className="form-card card">
        <h2>Tell us about yourself</h2>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            name="age"
            min="10"
            max="100"
            value={form.age}
            onChange={handleChange}
            placeholder="e.g. 25"
          />
        </div>

        <div className="form-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            name="weight"
            min="30"
            max="300"
            value={form.weight}
            onChange={handleChange}
            placeholder="e.g. 70"
          />
        </div>

        <div className="form-group">
          <label>Height (cm)</label>
          <input
            type="number"
            name="height"
            min="100"
            max="250"
            value={form.height}
            onChange={handleChange}
            placeholder="e.g. 175"
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label>Activity Level</label>
          <select name="activity" value={form.activity} onChange={handleChange}>
            <option value="sedentary">Sedentary</option>
            <option value="lightly active">Lightly Active</option>
            <option value="moderately active">Moderately Active</option>
            <option value="very active">Very Active</option>
          </select>
        </div>

        <div className="form-group">
          <label>Goal</label>
          <select name="goal" value={form.goal} onChange={handleChange}>
            <option value="lose weight">Lose Weight</option>
            <option value="gain muscle">Gain Muscle</option>
            <option value="stay healthy">Stay Healthy</option>
          </select>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Generating your plan...' : 'Generate My Plan →'}
        </button>
      </form>
      <button
        className="btn-secondary"
        style={{ marginTop: '1rem' }}
        onClick={() => navigate('/dashboard')}
      >
        📊 Go to Dashboard
      </button>
    </div>
  );
}
