const { XINGLE_BREAD_DB } = require('../vendor/xingle-fit/bread-database');
const { DietGenerator } = require('../vendor/xingle-fit/diet-generator-v3');

function buildDiaryPlan() {
  const generator = new DietGenerator('mixed');
  const fullPlan = generator.generateDay('rest');
  const mealMap = {};

  fullPlan.forEach((slot) => {
    mealMap[slot.type] = slot;
  });

  const mealDefs = [
    { key: 'breakfast', label: '早餐', fallbackTime: '07:00' },
    { key: 'lunch', label: '午餐', fallbackTime: '12:00' },
    { key: 'dinner', label: '晚餐', fallbackTime: '19:00' }
  ];

  const meals = mealDefs.map((mealDef) => {
    const source = mealMap[mealDef.key] || {};
    const sourceItems = Array.isArray(source.items) ? source.items : [];
    const items = sourceItems.map((item, index) => {
      const amount = item.amount || (item.weight ? `${item.weight}g` : '');
      return {
        id: `${mealDef.key}-${index + 1}`,
        name: amount ? `${item.name} ${amount}` : item.name,
        calories: Number(item.cal || 0)
      };
    });

    return {
      key: mealDef.key,
      time: source.time || mealDef.fallbackTime,
      mealName: source.label || mealDef.label,
      targetCalories: Number(source.cal || 0),
      items,
      draftName: '',
      draftCalories: ''
    };
  });

  const timeline = fullPlan.map((slot) => ({
    time: slot.time,
    label: slot.label,
    active: !slot.optional
  }));

  const planCalories = meals.reduce((sum, meal) => sum + meal.targetCalories, 0);

  return {
    meals,
    timeline,
    planCalories,
    shiftLabel: '休息日'
  };
}

function toKjString(kcalPer100g) {
  const kj = Math.round(Number(kcalPer100g || 0) * 4.184);
  return `${kj}千焦/100g`;
}

const diaryPlan = buildDiaryPlan();
const sampleBread = XINGLE_BREAD_DB.getById('dazi-shu') || XINGLE_BREAD_DB.breads[0];
const breadCatalog = XINGLE_BREAD_DB.getCheckinFormat();
const breadCategories = Object.keys(XINGLE_BREAD_DB.getCategories()).map((key) => ({
  key,
  ...XINGLE_BREAD_DB.getCategories()[key]
}));

const mockData = {
  user: {
    nickname: '形赫用户',
    mode: '轻食',
    streak: 3,
    checkins: 12,
    weightChange: -2.5,
    targetProgress: 42,
    bmi: 23.1,
    bodyFat: 24.6,
    bmr: 1320,
    packCount: XINGLE_BREAD_DB.getTotalCount()
  },
  modeOptions: ['自主饮食', '轻食搭配', '面包主食'],
  scheduleTemplates: ['正常白班', '固定夜班', '四班三运转', '医护轮班'],
  weeklySchedule: [
    { day: '周一', date: '3/30', shift: '休息' },
    { day: '周二', date: '3/31', shift: '休息' },
    { day: '周三', date: '4/1', shift: '休息' },
    { day: '周四', date: '4/2', shift: '休息' },
    { day: '周五', date: '4/3', shift: '休息' },
    { day: '周六', date: '4/4', shift: '休息' },
    { day: '周日', date: '4/5', shift: '休息' }
  ],
  diarySummary: {
    todayCalories: 830,
    targetCalories: 1560,
    remainCalories: 730,
    proteinRate: 28,
    fatRate: 32,
    carbsRate: 40
  },
  diaryPage: {
    dayLabel: 'DAY 03',
    title: '身体日记',
    subtitle: '形勒陪你走的第3天',
    mealsDone: diaryPlan.meals.filter((meal) => meal.items.length > 0).length,
    mealsTotal: diaryPlan.meals.length,
    dayNote: diaryPlan.shiftLabel,
    planCalories: diaryPlan.planCalories,
    timeline: diaryPlan.timeline,
    meals: diaryPlan.meals,
    completedMeals: ['breakfast'],
    bodyLog: [
      { key: 'metabolism', label: '代谢', value: '正常 🔥' },
      { key: 'weight', label: '体重', value: '-2.5kg ⚖️' },
      { key: 'checkin', label: '打卡', value: 'Day 3 📅' },
      { key: 'period', label: '生理期', value: '记录 🌸' }
    ],
    weightSeries: {
      range: '7d',
      points: [70.5, 70.3, 70.1, 70.0, 69.8, 69.7, 69.6],
      delta: -0.9,
      trend: '↓'
    }
  },
  recommendations: diaryPlan.meals.map((meal) => ({
    meal: `${meal.mealName}推荐`,
    title: meal.items.slice(0, 3).map((item) => item.name).join(' + ') || '待补充',
    calories: meal.targetCalories,
    protein: '--',
    status: '可一键确认'
  })),
  records: diaryPlan.meals.map((meal) => ({
    meal: meal.mealName,
    title: meal.items.slice(0, 2).map((item) => item.name).join(' + ') || '未记录',
    calories: meal.items.reduce((sum, item) => sum + item.calories, 0),
    done: meal.items.length > 0
  })),
  detailItems: [
    { label: '基础代谢', value: '1320 kcal' },
    { label: 'BMI指数', value: '23.1' },
    { label: '体脂率', value: '24.6%' },
    { label: '累计吃包', value: `${XINGLE_BREAD_DB.getTotalCount()} 个` }
  ],
  breadSample: {
    name: sampleBread.name,
    weight: `${sampleBread.weight}g`,
    energy: toKjString(sampleBread.calPer100g),
    protein: `${sampleBread.protein}g`,
    fat: `${sampleBread.fat}g`,
    carbs: `${sampleBread.carbs}g`,
    sodium: '--'
  },
  breadCategories,
  breadCatalog,
  allBreads: XINGLE_BREAD_DB.breads,
  breadDbMeta: {
    version: XINGLE_BREAD_DB.version,
    lastUpdated: XINGLE_BREAD_DB.lastUpdated
  }
};

module.exports = mockData;
