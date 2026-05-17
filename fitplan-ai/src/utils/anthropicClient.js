export async function generatePlan(userStats) {
  const { goal, calories } = userStats;

  // Mock delay to simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Return mock data based on user goal
  return {
    "diet": [
      { "meal": "Breakfast", "foods": "Oatmeal with berries, protein scoop, and a handful of almonds.", "calories": Math.round(calories * 0.25), "protein": 30 },
      { "meal": "Lunch", "foods": "Grilled chicken breast with quinoa and steamed broccoli.", "calories": Math.round(calories * 0.35), "protein": 45 },
      { "meal": "Dinner", "foods": "Baked salmon with sweet potato and asparagus.", "calories": Math.round(calories * 0.30), "protein": 40 },
      { "meal": "Snacks", "foods": "Greek yogurt or a piece of fruit.", "calories": Math.round(calories * 0.10), "protein": 15 }
    ],
    "workout": [
      { "day": "Monday", "type": "Strength - Upper Body", "exercises": ["Bench Press - 3x10", "Pull-ups - 3xMax", "Shoulder Press - 3x12"], "duration": "45 min" },
      { "day": "Tuesday", "Tuesday": "Cardio", "exercises": ["30 min Moderate Jog", "Core planks - 3x1 min"], "duration": "40 min" },
      { "day": "Wednesday", "type": "Rest", "exercises": ["Light stretching", "15 min walk"], "duration": "20 min" },
      { "day": "Thursday", "type": "Strength - Lower Body", "exercises": ["Squats - 3x10", "Deadlifts - 3x8", "Lunges - 3x12"], "duration": "50 min" },
      { "day": "Friday", "type": "Strength - Full Body", "exercises": ["Push-ups - 3x20", "Goblet Squats - 3x15", "Dumbbell Rows - 3x12"], "duration": "45 min" },
      { "day": "Saturday", "type": "HIIT", "exercises": ["Burpees - 3x15", "Mountain Climbers - 3x30s", "Jump Squats - 3x15"], "duration": "30 min" },
      { "day": "Sunday", "type": "Full Rest", "exercises": ["Active recovery (optional walk)"], "duration": "-" }
    ],
    "tips": [
      `Since your goal is to ${goal}, focus on consistency.`,
      "Drink at least 3 liters of water throughout the day.",
      "Prioritize 7-9 hours of sleep for optimal recovery.",
      "Track your progress weekly rather than daily."
    ]
  };
}
