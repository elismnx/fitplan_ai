export async function generatePlan(userStats) {
  const prompt = `You are a certified nutritionist and personal trainer. Create a highly personalized plan based on this exact profile. Follow every preference and restriction strictly.

USER PROFILE:
- Name: ${userStats.name}
- Age: ${userStats.age}, Gender: ${userStats.gender}
- Height: ${userStats.height}cm
- Current Weight: ${userStats.currentWeight}kg → Target: ${userStats.targetWeight}kg
- Goal: ${userStats.goal} | Timeframe: ${userStats.weeksToGoal} weeks
- Fitness Level: ${userStats.fitnessLevel}
- Activity Level: ${userStats.activity}
- Workouts Per Week: ${userStats.workoutsPerWeek} days

EXERCISE PREFERENCES (ONLY use these types of exercise in the workout plan):
${
  userStats.exercisePreferences?.length > 0
    ? userStats.exercisePreferences.join(', ')
    : 'No preference - use variety'
}

DIET:
- Diet Style: ${userStats.dietStyle}
- Meals Per Day: ${userStats.mealsPerDay}
- Dietary Restrictions: ${
  userStats.dietaryRestrictions?.length > 0
    ? userStats.dietaryRestrictions.join(', ')
    : 'None'
}
- Allergies (NEVER include these): ${
  userStats.allergies?.length > 0 ? userStats.allergies.join(', ') : 'None'
}
- Health Conditions (adjust plan accordingly): ${
  userStats.healthConditions?.length > 0
    ? userStats.healthConditions.join(', ')
    : 'None'
}
- Daily Calorie Target: ${userStats.calories} kcal

IMPORTANT RULES:
1. Workout plan must ONLY include exercises matching their exercise preferences
2. If they chose yoga, include yoga poses with hold times. If pilates, include pilates movements. If weightlifting, include sets x reps
3. Number of meals in diet must match their mealsPerDay setting exactly
4. Diet must completely respect all dietary restrictions AND allergies
5. Adjust intensity for their fitness level: beginner = lighter weights/easier poses, advanced = heavier/more complex
6. If they have health conditions, avoid exercises or foods that could worsen them

Return ONLY a raw JSON object. No markdown. No backticks. No explanation.

{
  "diet": [
    { "meal": "Meal name based on their schedule", "foods": "specific foods with portions respecting all restrictions", "calories": 400, "protein": 25, "carbs": 40, "fat": 15, "time": "8:00 AM" },
    { "meal": "...", "foods": "...", "calories": 500, "protein": 35, "carbs": 50, "fat": 20, "time": "12:00 PM" }
  ],
  "workout": [
    { "day": "Monday", "type": "based on their preferences", "exercises": ["Exercise name - detail (sets x reps OR duration)", "Exercise 2 - detail", "Exercise 3 - detail", "Exercise 4 - detail"], "duration": "45 min", "intensity": "moderate" },
    { "day": "Tuesday", "type": "...", "exercises": ["..."], "duration": "...", "intensity": "..." },
    { "day": "Wednesday", "type": "Rest / Recovery", "exercises": ["Stretching - 10 min", "Light walk - 20 min"], "duration": "30 min", "intensity": "low" },
    { "day": "Thursday", "type": "...", "exercises": ["..."], "duration": "...", "intensity": "..." },
    { "day": "Friday", "type": "...", "exercises": ["..."], "duration": "...", "intensity": "..." },
    { "day": "Saturday", "type": "...", "exercises": ["..."], "duration": "...", "intensity": "..." },
    { "day": "Sunday", "type": "Full Rest", "exercises": ["Complete rest - let your body recover"], "duration": "-", "intensity": "none" }
  ],
  "tips": [
    "Specific personalized tip for their goal",
    "Tip about their chosen diet style",
    "Tip about their exercise preferences",
    "Tip about their health conditions or allergies if any"
  ]
}`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Anthropic API error: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  const content = data?.content?.[0]?.text;
  if (!content) {
    throw new Error('Anthropic API response missing content.');
  }

  return JSON.parse(content);
}
