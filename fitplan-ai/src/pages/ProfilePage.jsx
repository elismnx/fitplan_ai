import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import './ProfilePage.css';

const ProfilePage = () => {
  const { setUserStats } = usePlan();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    gender: 'male',
    currentWeight: '',
    targetWeight: '',
    height: '',
    activity: 'moderately active',
    goal: 'lose weight',
    targetDate: '',
    fitnessLevel: 'beginner',
    dietaryRestrictions: [],
    workoutsPerWeek: '3',
    exercisePreferences: [],
    dietStyle: 'balanced',
    mealsPerDay: '3',
    allergies: [],
    healthConditions: [],
  });
  const [error, setError] = useState('');

  const handleCheckbox = (value) => {
    const updatedRestrictions = profile.dietaryRestrictions.includes(value)
      ? profile.dietaryRestrictions.filter((item) => item !== value)
      : [...profile.dietaryRestrictions, value];

    setProfile({ ...profile, dietaryRestrictions: updatedRestrictions });
  };

  const handleArray = (field, value) => {
    const updated = profile[field].includes(value)
      ? profile[field].filter((item) => item !== value)
      : [...profile[field], value];
    setProfile({ ...profile, [field]: updated });
  };

  const handleNext = (e) => {
    e.preventDefault();

    if (
      !profile.name ||
      !profile.age ||
      !profile.currentWeight ||
      !profile.targetWeight ||
      !profile.height ||
      !profile.targetDate
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    setError('');
    const today = new Date();
    const target = new Date(profile.targetDate);
    const weeksToGoal = Math.ceil(
      (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 7),
    );
    const weightDifference =
      Number(profile.targetWeight) - Number(profile.currentWeight);

    setUserStats({ ...profile, weeksToGoal, weightDifference });
    navigate('/home');
  };

  return (
    <div className="profile-page">
      <div className="profile-card card">
        <div className="profile-header">
          <h1>FitPlan AI</h1>
          <p>Let's build your personal profile</p>
        </div>

        <form onSubmit={handleNext}>
          <div className="section-title">👤 Personal Info</div>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="e.g. Alex Johnson"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label>Age *</label>
              <input
                type="number"
                placeholder="25"
                min="10"
                max="100"
                value={profile.age}
                onChange={(e) =>
                  setProfile({ ...profile, age: e.target.value })
                }
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Gender</label>
              <select
                value={profile.gender}
                onChange={(e) =>
                  setProfile({ ...profile, gender: e.target.value })
                }
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="form-group">
              <label>Height (cm) *</label>
              <input
                type="number"
                placeholder="175"
                min="100"
                max="250"
                value={profile.height}
                onChange={(e) =>
                  setProfile({ ...profile, height: e.target.value })
                }
              />
            </div>
          </div>

          <div className="section-title">⚖️ Starting Point & Goal</div>
          <div className="form-row">
            <div className="form-group">
              <label>Current Weight (kg) *</label>
              <input
                type="number"
                placeholder="80"
                min="30"
                max="300"
                value={profile.currentWeight}
                onChange={(e) =>
                  setProfile({ ...profile, currentWeight: e.target.value })
                }
              />
            </div>
            <div className="form-group">
              <label>Target Weight (kg) *</label>
              <input
                type="number"
                placeholder="70"
                min="30"
                max="300"
                value={profile.targetWeight}
                onChange={(e) =>
                  setProfile({ ...profile, targetWeight: e.target.value })
                }
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>My Goal</label>
              <select
                value={profile.goal}
                onChange={(e) =>
                  setProfile({ ...profile, goal: e.target.value })
                }
              >
                <option value="lose weight">Lose Weight</option>
                <option value="gain muscle">Gain Muscle</option>
                <option value="stay healthy">Stay Healthy</option>
              </select>
            </div>
            <div className="form-group">
              <label>Target Date *</label>
              <input
                type="date"
                value={profile.targetDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) =>
                  setProfile({ ...profile, targetDate: e.target.value })
                }
              />
            </div>
          </div>

          <div className="section-title">🏋️ Fitness Background</div>
          <div className="form-row">
            <div className="form-group">
              <label>Fitness Level</label>
              <select
                value={profile.fitnessLevel}
                onChange={(e) =>
                  setProfile({ ...profile, fitnessLevel: e.target.value })
                }
              >
                <option value="beginner">Beginner (never worked out)</option>
                <option value="intermediate">Intermediate (1-2 years)</option>
                <option value="advanced">Advanced (3+ years)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Workouts Per Week</label>
              <select
                value={profile.workoutsPerWeek}
                onChange={(e) =>
                  setProfile({ ...profile, workoutsPerWeek: e.target.value })
                }
              >
                <option value="2">2 days</option>
                <option value="3">3 days</option>
                <option value="4">4 days</option>
                <option value="5">5 days</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Activity Level</label>
            <select
              value={profile.activity}
              onChange={(e) =>
                setProfile({ ...profile, activity: e.target.value })
              }
            >
              <option value="sedentary">
                Sedentary (desk job, no exercise)
              </option>
              <option value="lightly active">
                Lightly Active (1-3 days/week)
              </option>
              <option value="moderately active">
                Moderately Active (3-5 days/week)
              </option>
              <option value="very active">Very Active (6-7 days/week)</option>
            </select>
          </div>

          <div className="section-title">🥗 Dietary Restrictions</div>
          <div className="checkbox-group">
            {[
              'Vegetarian',
              'Vegan',
              'Gluten-Free',
              'Dairy-Free',
              'Halal',
              'Keto',
              'No restrictions',
            ].map((item) => (
              <label key={item} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={profile.dietaryRestrictions.includes(item)}
                  onChange={() => handleCheckbox(item)}
                />
                {item}
              </label>
            ))}
          </div>

          <div className="section-title">🧘 Exercise Preferences</div>
          <p className="section-desc">
            Choose all types of exercise you enjoy or want to try
          </p>
          <div className="checkbox-group">
            {[
              { value: 'weightlifting', label: '🏋️ Weightlifting' },
              { value: 'cardio', label: '🏃 Cardio / Running' },
              { value: 'yoga', label: '🧘 Yoga' },
              { value: 'pilates', label: '🤸 Pilates' },
              { value: 'hiit', label: '⚡ HIIT' },
              { value: 'cycling', label: '🚴 Cycling' },
              { value: 'swimming', label: '🏊 Swimming' },
              { value: 'walking', label: '🚶 Walking / Hiking' },
              { value: 'calisthenics', label: '💪 Calisthenics' },
              { value: 'sports', label: '⚽ Sports' },
            ].map((item) => (
              <label
                key={item.value}
                className={`checkbox-label ${
                  profile.exercisePreferences.includes(item.value)
                    ? 'checked'
                    : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={profile.exercisePreferences.includes(item.value)}
                  onChange={() =>
                    handleArray('exercisePreferences', item.value)
                  }
                />
                {item.label}
              </label>
            ))}
          </div>

          <div className="section-title">🍽️ Diet Style & Meals</div>
          <div className="form-row">
            <div className="form-group">
              <label>Diet Style</label>
              <select
                value={profile.dietStyle}
                onChange={(e) =>
                  setProfile({ ...profile, dietStyle: e.target.value })
                }
              >
                <option value="balanced">Balanced (everything)</option>
                <option value="high-protein">High Protein</option>
                <option value="low-carb">Low Carb</option>
                <option value="mediterranean">Mediterranean</option>
                <option value="intermittent-fasting">Intermittent Fasting</option>
                <option value="plant-based">Plant Based</option>
              </select>
            </div>
            <div className="form-group">
              <label>Meals Per Day</label>
              <select
                value={profile.mealsPerDay}
                onChange={(e) =>
                  setProfile({ ...profile, mealsPerDay: e.target.value })
                }
              >
                <option value="2">2 meals (+ snacks)</option>
                <option value="3">3 meals</option>
                <option value="4">4 meals</option>
                <option value="5">5 meals (meal prep)</option>
              </select>
            </div>
          </div>

          <div className="section-title">⚠️ Allergies & Health Conditions</div>
          <p className="section-desc">
            We'll make sure your plan avoids these
          </p>
          <div className="checkbox-group">
            {['Nuts', 'Shellfish', 'Eggs', 'Soy', 'Lactose', 'None'].map(
              (item) => (
                <label
                  key={item}
                  className={`checkbox-label ${
                    profile.allergies.includes(item) ? 'checked' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={profile.allergies.includes(item)}
                    onChange={() => handleArray('allergies', item)}
                  />
                  {item}
                </label>
              ),
            )}
          </div>
          <div className="checkbox-group" style={{ marginTop: '10px' }}>
            {[
              'Diabetes',
              'Hypertension',
              'High Cholesterol',
              'Heart Condition',
              'Joint Pain',
              'None',
            ].map((item) => (
              <label
                key={item}
                className={`checkbox-label ${
                  profile.healthConditions.includes(item) ? 'checked' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={profile.healthConditions.includes(item)}
                  onChange={() => handleArray('healthConditions', item)}
                />
                {item}
              </label>
            ))}
          </div>

          {error && <div className="error-msg">{error}</div>}

          <button type="submit" className="btn-primary submit-btn">
            Build My Plan →
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
