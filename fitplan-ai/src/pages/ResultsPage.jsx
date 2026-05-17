import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './ResultsPage.css';

export default function ResultsPage() {
  const { userStats, plan } = usePlan();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('diet');

  if (!userStats || !plan) {
    return (
      <div className="results-page" style={{ textAlign: 'center', paddingTop: '10rem' }}>
        <p style={{ marginBottom: '1rem' }}>No plan found.</p>
        <button className="btn-primary" onClick={() => navigate('/')}>Go back</button>
      </div>
    );
  }

  const chartData = plan.diet.map((meal) => ({
    name: meal.meal,
    calories: meal.calories,
    protein: meal.protein,
  }));

  return (
    <div className="results-page">
      <header className="results-header">
        <button className="btn-secondary back-btn" onClick={() => navigate('/')}>← Back</button>
        <h1>Your FitPlan</h1>
        <p>Personalized for {userStats.goal}</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card card">
          <span className="stat-label">Daily Calories</span>
          <span className="stat-value">{userStats.calories}</span>
          <span className="stat-unit">kcal</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">BMI</span>
          <span className="stat-value">{userStats.bmi}</span>
          <span className="stat-unit">kg/m²</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">TDEE</span>
          <span className="stat-value">{userStats.tdee}</span>
          <span className="stat-unit">kcal/day</span>
        </div>
      </div>

      <div className="chart-section card">
        <h2>Calorie Breakdown by Meal</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                background: '#1e293b',
                border: 'none',
                borderRadius: '8px',
                color: '#f1f5f9',
              }}
            />
            <Bar dataKey="calories" fill="#4f46e5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="tabs">
        <button
          className={activeTab === 'diet' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('diet')}
        >
          🥗 Diet Plan
        </button>
        <button
          className={activeTab === 'workout' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('workout')}
        >
          💪 Workout Plan
        </button>
      </div>

      {activeTab === 'diet' && (
        <div className="tab-content">
          {plan.diet.map((meal, i) => (
            <div key={i} className="meal-card card">
              <h3>{meal.meal}</h3>
              <p>{meal.foods}</p>
              <div className="tags">
                <span className="tag">🔥 {meal.calories} kcal</span>
                <span className="tag">🥩 {meal.protein}g protein</span>
              </div>
            </div>
          ))}
          <div className="tips-card card">
            <h3>💡 Tips</h3>
            <ul>
              {plan.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'workout' && (
        <div className="tab-content">
          {plan.workout.map((day, i) => (
            <div key={i} className="workout-card card">
              <div className="workout-header">
                <h3>{day.day}</h3>
                <span className="tag">{day.duration}</span>
              </div>
              <p className="workout-type">{day.type}</p>
              <ul>
                {day.exercises.map((ex, j) => (
                  <li key={j}>{ex}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
