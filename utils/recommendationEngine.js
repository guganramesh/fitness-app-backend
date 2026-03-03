const DAY_ORDER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const DEFAULT_DAILY_CALORIES = 2000;

const DEFAULT_MEAL_ITEMS = {
  Breakfast: ['oats', 'fruit', 'eggs or yogurt'],
  Lunch: ['lean protein', 'whole grains', 'vegetables'],
  Dinner: ['lean protein', 'vegetables', 'healthy fats'],
  Snack: ['fruit', 'nuts', 'yogurt'],
};

const MEAL_SPLITS = {
  3: { names: ['Breakfast', 'Lunch', 'Dinner'], ratios: [0.3, 0.4, 0.3] },
  4: { names: ['Breakfast', 'Lunch', 'Dinner', 'Snack'], ratios: [0.25, 0.35, 0.3, 0.1] },
};

const MACROS_BY_GOAL = {
  weight_loss: { protein: '30%', carbs: '40%', fats: '30%' },
  muscle_gain: { protein: '30%', carbs: '45%', fats: '25%' },
  endurance: { protein: '25%', carbs: '55%', fats: '20%' },
  flexibility: { protein: '25%', carbs: '45%', fats: '30%' },
  recomposition: { protein: '30%', carbs: '40%', fats: '30%' },
  maintenance: { protein: '25%', carbs: '45%', fats: '30%' },
  general_fitness: { protein: '25%', carbs: '45%', fats: '30%' },
};

const SCHEDULES_BY_GOAL = {
  weight_loss: [
    { day: 'monday', type: 'cardio', exercise: 'Brisk walk or light jog' },
    { day: 'tuesday', type: 'strength', exercise: 'Full-body circuit' },
    { day: 'wednesday', type: 'cardio', exercise: 'Cycling or brisk walk' },
    { day: 'thursday', type: 'strength', exercise: 'Bodyweight strength + core' },
    { day: 'friday', type: 'cardio', exercise: 'Intervals (walk/jog)' },
    { day: 'saturday', type: 'recovery', exercise: 'Light walk + mobility' },
    { day: 'sunday', type: 'rest', exercise: 'Rest' },
  ],
  muscle_gain: [
    { day: 'monday', type: 'strength', exercise: 'Upper body strength' },
    { day: 'tuesday', type: 'strength', exercise: 'Lower body strength' },
    { day: 'wednesday', type: 'recovery', exercise: 'Mobility + light cardio' },
    { day: 'thursday', type: 'strength', exercise: 'Push/Pull strength' },
    { day: 'friday', type: 'strength', exercise: 'Lower body + core' },
    { day: 'saturday', type: 'cardio', exercise: 'Easy cardio (walk/cycle)' },
    { day: 'sunday', type: 'rest', exercise: 'Rest' },
  ],
  endurance: [
    { day: 'monday', type: 'cardio', exercise: 'Steady-state cardio' },
    { day: 'tuesday', type: 'strength', exercise: 'Strength + core' },
    { day: 'wednesday', type: 'cardio', exercise: 'Intervals' },
    { day: 'thursday', type: 'recovery', exercise: 'Mobility + easy walk' },
    { day: 'friday', type: 'cardio', exercise: 'Tempo cardio' },
    { day: 'saturday', type: 'cardio', exercise: 'Long cardio session' },
    { day: 'sunday', type: 'rest', exercise: 'Rest' },
  ],
  flexibility: [
    { day: 'monday', type: 'mobility', exercise: 'Yoga flow' },
    { day: 'tuesday', type: 'cardio', exercise: 'Light cardio (walk)' },
    { day: 'wednesday', type: 'mobility', exercise: 'Mobility + stretching' },
    { day: 'thursday', type: 'strength', exercise: 'Light strength + core' },
    { day: 'friday', type: 'mobility', exercise: 'Yoga or pilates' },
    { day: 'saturday', type: 'recovery', exercise: 'Gentle walk + stretch' },
    { day: 'sunday', type: 'rest', exercise: 'Rest' },
  ],
  recomposition: [
    { day: 'monday', type: 'strength', exercise: 'Full-body strength' },
    { day: 'tuesday', type: 'cardio', exercise: 'Brisk walk or jog' },
    { day: 'wednesday', type: 'strength', exercise: 'Upper/Lower split' },
    { day: 'thursday', type: 'mobility', exercise: 'Mobility + core' },
    { day: 'friday', type: 'strength', exercise: 'Full-body circuit' },
    { day: 'saturday', type: 'cardio', exercise: 'Moderate cardio' },
    { day: 'sunday', type: 'rest', exercise: 'Rest' },
  ],
  maintenance: [
    { day: 'monday', type: 'cardio', exercise: 'Brisk walk or jog' },
    { day: 'tuesday', type: 'strength', exercise: 'Full-body strength' },
    { day: 'wednesday', type: 'mobility', exercise: 'Mobility + core' },
    { day: 'thursday', type: 'cardio', exercise: 'Cycling or cardio mix' },
    { day: 'friday', type: 'strength', exercise: 'Strength + core' },
    { day: 'saturday', type: 'recovery', exercise: 'Active recovery walk' },
    { day: 'sunday', type: 'rest', exercise: 'Rest' },
  ],
  general_fitness: [
    { day: 'monday', type: 'cardio', exercise: 'Brisk walk or jog' },
    { day: 'tuesday', type: 'strength', exercise: 'Full-body strength' },
    { day: 'wednesday', type: 'mobility', exercise: 'Mobility + core' },
    { day: 'thursday', type: 'cardio', exercise: 'Cycling or cardio mix' },
    { day: 'friday', type: 'strength', exercise: 'Strength + core' },
    { day: 'saturday', type: 'recovery', exercise: 'Active recovery walk' },
    { day: 'sunday', type: 'rest', exercise: 'Rest' },
  ],
};

function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function mean(values) {
  if (!values.length) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

function roundTo(value, step) {
  if (!Number.isFinite(value)) return value;
  return Math.round(value / step) * step;
}

function normalizeText(text) {
  return String(text || '').toLowerCase();
}

function parseGoal(goalsText) {
  const text = normalizeText(goalsText);
  const wantsLoss = text.includes('lose') || text.includes('fat') || text.includes('weight loss') || text.includes('slim');
  const wantsGain = text.includes('gain') || text.includes('muscle') || text.includes('bulk') || text.includes('strength');
  const wantsEndurance = text.includes('endurance') || text.includes('stamina') || text.includes('marathon');
  const wantsFlex = text.includes('flex') || text.includes('mobility') || text.includes('yoga');
  const wantsMaintain = text.includes('maintain') || text.includes('maintenance');

  if (wantsLoss && wantsGain) return { key: 'recomposition', label: 'Recomposition' };
  if (wantsLoss) return { key: 'weight_loss', label: 'Weight loss' };
  if (wantsGain) return { key: 'muscle_gain', label: 'Muscle gain' };
  if (wantsEndurance) return { key: 'endurance', label: 'Endurance' };
  if (wantsFlex) return { key: 'flexibility', label: 'Flexibility' };
  if (wantsMaintain) return { key: 'maintenance', label: 'Maintenance' };
  return { key: 'general_fitness', label: 'General fitness' };
}

function getActivityLevel(activities) {
  if (!Array.isArray(activities) || activities.length === 0) {
    return { level: 'sedentary', avgDuration: 0, avgSteps: 0, avgCalories: 0 };
  }

  const durations = activities.map((activity) => toNumber(activity.duration)).filter((val) => val !== null);
  const steps = activities.map((activity) => toNumber(activity.steps)).filter((val) => val !== null);
  const calories = activities.map((activity) => toNumber(activity.calories)).filter((val) => val !== null);

  const avgDuration = mean(durations);
  const avgSteps = mean(steps);
  const avgCalories = mean(calories);

  let level = 'sedentary';
  if (avgDuration >= 45 || avgSteps >= 8000 || avgCalories >= 400) {
    level = 'active';
  } else if (avgDuration >= 25 || avgSteps >= 5000 || avgCalories >= 250) {
    level = 'moderate';
  } else if (avgDuration >= 10 || avgSteps >= 3000) {
    level = 'light';
  }

  return { level, avgDuration, avgSteps, avgCalories };
}

function baseDurationFor(level, age) {
  const baseByLevel = {
    sedentary: 20,
    light: 25,
    moderate: 35,
    active: 45,
  };
  let base = baseByLevel[level] || 30;
  if (typeof age === 'number' && age >= 55) {
    base = Math.max(15, base - 5);
  }
  return base;
}

function getIntensity(type, level, goalKey) {
  if (type === 'rest') return 'none';
  if (type === 'mobility' || type === 'recovery') return 'low';
  if (type === 'strength') {
    if (level === 'sedentary') return 'low';
    if (goalKey === 'muscle_gain') return 'high';
    return 'moderate';
  }
  if (type === 'cardio') {
    if (level === 'sedentary' || level === 'light') return 'low';
    if (goalKey === 'endurance') return 'high';
    return 'moderate';
  }
  return 'moderate';
}

function estimateDailyCalories(weightKg, goalKey, activityLevel) {
  if (!Number.isFinite(weightKg) || weightKg <= 0) {
    return DEFAULT_DAILY_CALORIES;
  }

  const kcalPerKg = {
    weight_loss: 25,
    muscle_gain: 35,
    endurance: 32,
    flexibility: 28,
    recomposition: 30,
    maintenance: 30,
    general_fitness: 30,
  };

  let calories = weightKg * (kcalPerKg[goalKey] || 30);

  if (activityLevel === 'active') calories += 200;
  if (activityLevel === 'sedentary') calories -= 200;

  calories = Math.min(3500, Math.max(1400, calories));
  return calories;
}

function normalizeMealName(name) {
  return normalizeText(name).replace(/[^a-z]/g, '');
}

function findLoggedItems(meals, mealName) {
  if (!Array.isArray(meals)) return null;
  const target = normalizeMealName(mealName);
  if (!target) return null;

  for (const meal of meals) {
    if (normalizeMealName(meal.meal) === target && Array.isArray(meal.items) && meal.items.length) {
      const items = meal.items.map((item) => String(item).trim()).filter(Boolean);
      if (items.length) return items.slice(0, 3);
    }
  }
  return null;
}

function buildMealItems(meals, mealName) {
  const loggedItems = findLoggedItems(meals, mealName);
  const fallbackItems = DEFAULT_MEAL_ITEMS[mealName] || ['balanced meal'];
  if (!loggedItems) return fallbackItems;

  const merged = [...new Set([...loggedItems, ...fallbackItems])];
  return merged.slice(0, 3);
}

function getMealCount(targetCalories, meals) {
  const uniqueNames = new Set(
    (meals || [])
      .map((meal) => normalizeMealName(meal.meal))
      .filter(Boolean),
  );
  let count = uniqueNames.size;
  if (count < 3) count = targetCalories > 2200 ? 4 : 3;
  if (count > 4) count = 4;
  return count;
}

function blendTargetCalories(baseCalories, meals, mealCount) {
  const mealCalories = (meals || [])
    .map((meal) => toNumber(meal.calories))
    .filter((val) => val !== null && val > 0);

  if (!mealCalories.length) return baseCalories;

  const avgMealCalories = mean(mealCalories);
  const estimatedDaily = avgMealCalories * mealCount;
  return baseCalories * 0.7 + estimatedDaily * 0.3;
}

async function getRecommendations(profile, activities, meals) {
  const safeProfile = profile || {};
  const goal = parseGoal(safeProfile.goals);
  const activityStats = getActivityLevel(activities);

  const age = toNumber(safeProfile.age);
  const weightKg = toNumber(safeProfile.weight);

  const baseDuration = baseDurationFor(activityStats.level, age);
  const cardioDuration = Math.max(15, baseDuration + (goal.key === 'endurance' ? 15 : goal.key === 'weight_loss' ? 10 : 0));
  const strengthDuration = Math.max(20, baseDuration + (goal.key === 'muscle_gain' ? 15 : 5));
  const mobilityDuration = Math.max(15, Math.round(baseDuration * 0.6));
  const recoveryDuration = Math.max(10, Math.round(baseDuration * 0.5));

  const schedule = SCHEDULES_BY_GOAL[goal.key] || SCHEDULES_BY_GOAL.general_fitness;

  const workoutPlan = {
    week: 1,
    focus: goal.label,
    activityLevel: activityStats.level,
    notes: [
      'Adjust intensity based on how you feel.',
      'Aim for consistent activity across the week.',
    ],
  };

  for (const entry of schedule) {
    let duration = 0;
    if (entry.type === 'cardio') duration = cardioDuration;
    if (entry.type === 'strength') duration = strengthDuration;
    if (entry.type === 'mobility') duration = mobilityDuration;
    if (entry.type === 'recovery') duration = recoveryDuration;

    workoutPlan[entry.day] = {
      exercise: entry.exercise,
      duration,
      intensity: getIntensity(entry.type, activityStats.level, goal.key),
    };
  }

  for (const day of DAY_ORDER) {
    if (!workoutPlan[day]) {
      workoutPlan[day] = { exercise: 'Rest', duration: 0, intensity: 'none' };
    }
  }

  let targetCalories = estimateDailyCalories(weightKg, goal.key, activityStats.level);
  const mealCount = getMealCount(targetCalories, meals);
  targetCalories = blendTargetCalories(targetCalories, meals, mealCount);
  targetCalories = roundTo(targetCalories, 50);

  const mealPlan = MEAL_SPLITS[mealCount] || MEAL_SPLITS[3];
  const mealsPlan = mealPlan.names.map((mealName, index) => ({
    name: mealName,
    calories: Math.max(100, roundTo(targetCalories * mealPlan.ratios[index], 25)),
    items: buildMealItems(meals, mealName),
  }));

  const dietPlan = {
    dailyCalories: targetCalories || DEFAULT_DAILY_CALORIES,
    macros: MACROS_BY_GOAL[goal.key] || MACROS_BY_GOAL.general_fitness,
    meals: mealsPlan,
    notes: [
      'Prioritize protein in each meal.',
      'Drink water regularly through the day.',
    ],
  };

  return { workoutPlan, dietPlan };
}

module.exports = { getRecommendations };
