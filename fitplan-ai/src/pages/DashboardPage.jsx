import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  CartesianGrid,
} from 'recharts';
import './DashboardPage.css';

export default function DashboardPage() {
  const { userStats, setUserStats, weeklyProgress, addWeeklyEntry } = usePlan();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [newEntry, setNewEntry] = useState({
    week: '',
    weight: '',
    energy: '3',
    notes: '',
  });
  const [editMode, setEditMode] = useState(false);
  const [editedStats, setEditedStats] = useState(userStats || {});

  if (!userStats) {
    return (
      <div className="dashboard-page">
        <p>No profile found</p>
        <button className="btn-primary" onClick={() => navigate('/')}>
          Create Profile
        </button>
      </div>
    );
  }

  const handleLogWeight = (e) => {
    e.preventDefault();
    if (!newEntry.week || !newEntry.weight) return;
    addWeeklyEntry({
      week: newEntry.week,
      weight: parseFloat(newEntry.weight),
      energy: parseInt(newEntry.energy, 10),
      notes: newEntry.notes,
    });
    setNewEntry({ week: '', weight: '', energy: '3', notes: '' });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUserStats({ ...userStats, ...editedStats });
    setEditMode(false);
  };

  const chartData = [
    { week: 'Start', weight: parseFloat(userStats.currentWeight) },
    ...[...weeklyProgress]
      .sort((a, b) => a.week - b.week)
      .map((e) => ({ week: `Week ${e.week}`, weight: e.weight })),
  ];

  const latestWeight =
    weeklyProgress.length > 0
      ? weeklyProgress[weeklyProgress.length - 1].weight
      : parseFloat(userStats.currentWeight);
  const totalLost = (parseFloat(userStats.currentWeight) - latestWeight).toFixed(
    1,
  );
  const remaining = (
    parseFloat(userStats.targetWeight) - latestWeight
  ).toFixed(1);
  const progressPercent = Math.min(
    100,
    Math.max(
      0,
      (Math.abs(totalLost) /
        Math.abs(
          parseFloat(userStats.currentWeight) -
            parseFloat(userStats.targetWeight),
        )) *
        100,
    ),
  ).toFixed(0);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-title">
          <div className="avatar">{userStats.name.charAt(0).toUpperCase()}</div>
          <div>
            <h1>{userStats.name}</h1>
            <p>
              Goal: {userStats.goal} • {userStats.weeksToGoal} weeks
            </p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => navigate('/home')}>
            🔄 Regenerate Plan
          </button>
          <button className="btn-secondary" onClick={() => navigate('/results')}>
            📋 View Plan
          </button>
        </div>
      </header>

      <nav className="dashboard-nav">
        {['overview', 'progress', 'profile', 'preferences'].map((section) => (
          <button
            key={section}
            className={`nav-tab ${activeSection === section ? 'active' : ''}`}
            onClick={() => setActiveSection(section)}
          >
            {section === 'overview' && '📊 Overview'}
            {section === 'progress' && '📈 Progress'}
            {section === 'profile' && '👤 Profile'}
            {section === 'preferences' && '⚙️ Preferences'}
          </button>
        ))}
      </nav>

      {activeSection === 'overview' && (
        <div className="section-content">
          <div className="overview-grid">
            <div className="card overview-card">
              <span className="ov-label">Current Weight</span>
              <span className="ov-value">{latestWeight}kg</span>
            </div>
            <div className="card overview-card">
              <span className="ov-label">
                {parseFloat(totalLost) >= 0 ? 'Lost so far' : 'Gained so far'}
              </span>
              <span className="ov-value" style={{ color: 'var(--success)' }}>
                {Math.abs(totalLost)}kg
              </span>
            </div>
            <div className="card overview-card">
              <span className="ov-label">Remaining</span>
              <span
                className="ov-value"
                style={{ color: 'var(--primary-light)' }}
              >
                {Math.abs(remaining)}kg
              </span>
            </div>
            <div className="card overview-card">
              <span className="ov-label">Daily Calories</span>
              <span className="ov-value">{userStats.calories}</span>
            </div>
          </div>

          <div className="card progress-bar-card">
            <div className="progress-bar-header">
              <span>Goal Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <div className="progress-labels">
              <span>{userStats.currentWeight}kg</span>
              <span>🎯 {userStats.targetWeight}kg</span>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Weight Journey</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{
                    background: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                />
                <ReferenceLine
                  y={parseFloat(userStats.targetWeight)}
                  stroke="#4f46e5"
                  strokeDasharray="4 4"
                  label={{ value: 'Target', fill: '#818cf8', fontSize: 12 }}
                />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  dot={{ fill: '#22c55e', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeSection === 'progress' && (
        <div className="section-content">
          <div className="card log-card">
            <h3>Log This Week</h3>
            <form onSubmit={handleLogWeight} className="log-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Week Number</label>
                  <input
                    type="number"
                    min="1"
                    max="52"
                    placeholder="e.g. 1"
                    value={newEntry.week}
                    onChange={(e) =>
                      setNewEntry({ ...newEntry, week: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="e.g. 78.5"
                    value={newEntry.weight}
                    onChange={(e) =>
                      setNewEntry({ ...newEntry, weight: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Energy Level this week</label>
                <select
                  value={newEntry.energy}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, energy: e.target.value })
                  }
                >
                  <option value="1">😴 Very Low</option>
                  <option value="2">😐 Low</option>
                  <option value="3">🙂 Moderate</option>
                  <option value="4">😊 High</option>
                  <option value="5">🚀 Very High</option>
                </select>
              </div>
              <div className="form-group">
                <label>Notes (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Feeling stronger, skipped 1 workout"
                  value={newEntry.notes}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, notes: e.target.value })
                  }
                />
              </div>
              <button type="submit" className="btn-primary">
                Log Week
              </button>
            </form>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Weekly Log</h3>
            {weeklyProgress.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>
                No entries yet. Log your first week above!
              </p>
            ) : (
              <div className="log-list">
                {[...weeklyProgress]
                  .sort((a, b) => a.week - b.week)
                  .map((entry, i) => (
                    <div key={i} className="log-entry">
                      <div className="log-week">Week {entry.week}</div>
                      <div className="log-weight">{entry.weight}kg</div>
                      <div className="log-energy">{'⭐'.repeat(entry.energy)}</div>
                      {entry.notes && (
                        <div className="log-notes">{entry.notes}</div>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeSection === 'profile' && (
        <div className="section-content">
          <div className="card">
            <div className="profile-edit-header">
              <h3>Personal Info</h3>
              <button
                className="btn-secondary"
                onClick={() => {
                  setEditMode(!editMode);
                  setEditedStats(userStats);
                }}
              >
                {editMode ? 'Cancel' : '✏️ Edit'}
              </button>
            </div>
            {editMode ? (
              <form onSubmit={handleSaveProfile}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      value={editedStats.name || ''}
                      onChange={(e) =>
                        setEditedStats({ ...editedStats, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Age</label>
                    <input
                      type="number"
                      value={editedStats.age || ''}
                      onChange={(e) =>
                        setEditedStats({ ...editedStats, age: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Current Weight (kg)</label>
                    <input
                      type="number"
                      value={editedStats.currentWeight || ''}
                      onChange={(e) =>
                        setEditedStats({
                          ...editedStats,
                          currentWeight: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Target Weight (kg)</label>
                    <input
                      type="number"
                      value={editedStats.targetWeight || ''}
                      onChange={(e) =>
                        setEditedStats({
                          ...editedStats,
                          targetWeight: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Height (cm)</label>
                    <input
                      type="number"
                      value={editedStats.height || ''}
                      onChange={(e) =>
                        setEditedStats({
                          ...editedStats,
                          height: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Target Date</label>
                    <input
                      type="date"
                      value={editedStats.targetDate || ''}
                      onChange={(e) =>
                        setEditedStats({
                          ...editedStats,
                          targetDate: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ marginTop: '1rem' }}
                >
                  Save Changes
                </button>
              </form>
            ) : (
              <div className="profile-view">
                {[
                  ['Name', userStats.name],
                  ['Age', `${userStats.age} years`],
                  ['Gender', userStats.gender],
                  ['Height', `${userStats.height}cm`],
                  ['Current Weight', `${userStats.currentWeight}kg`],
                  ['Target Weight', `${userStats.targetWeight}kg`],
                  ['Goal', userStats.goal],
                  ['Target Date', userStats.targetDate],
                  ['Fitness Level', userStats.fitnessLevel],
                  ['Activity Level', userStats.activity],
                  ['Workouts/Week', `${userStats.workoutsPerWeek} days`],
                ].map(([label, value]) => (
                  <div key={label} className="profile-row">
                    <span className="profile-row-label">{label}</span>
                    <span className="profile-row-value">{value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeSection === 'preferences' && (
        <div className="section-content">
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Exercise Preferences</h3>
            <div className="pref-tags">
              {(userStats.exercisePreferences || []).length > 0 ? (
                userStats.exercisePreferences.map((p) => (
                  <span key={p} className="pref-tag">
                    {p}
                  </span>
                ))
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>
                  No preferences set
                </p>
              )}
            </div>
            <h3 style={{ margin: '1.5rem 0 1rem' }}>Diet Info</h3>
            <div className="pref-grid">
              <div className="pref-item">
                <span className="pref-label">Diet Style</span>
                <span className="pref-value">{userStats.dietStyle}</span>
              </div>
              <div className="pref-item">
                <span className="pref-label">Meals Per Day</span>
                <span className="pref-value">{userStats.mealsPerDay}</span>
              </div>
              <div className="pref-item">
                <span className="pref-label">Dietary Restrictions</span>
                <span className="pref-value">
                  {(userStats.dietaryRestrictions || []).join(', ') || 'None'}
                </span>
              </div>
              <div className="pref-item">
                <span className="pref-label">Allergies</span>
                <span className="pref-value">
                  {(userStats.allergies || []).join(', ') || 'None'}
                </span>
              </div>
              <div className="pref-item">
                <span className="pref-label">Health Conditions</span>
                <span className="pref-value">
                  {(userStats.healthConditions || []).join(', ') || 'None'}
                </span>
              </div>
            </div>
            <button
              className="btn-secondary"
              style={{ marginTop: '1.5rem' }}
              onClick={() => navigate('/')}
            >
              ✏️ Edit All Preferences
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
