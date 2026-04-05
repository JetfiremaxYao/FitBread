const mockData = require('../../utils/mock-data');
const CUSTOM_FOODS_KEY = 'fitbread:custom-food-history';

Page({
  data: {
    user: mockData.user,
    diaryPage: mockData.diaryPage,
    bodyExpanded: false,
    todayRecorded: false,
    weightRanges: {
      '3d': [70.2, 70.1, 69.9],
      '7d': mockData.diaryPage.weightSeries.points,
      '14d': [71.1, 71.0, 70.9, 70.8, 70.6, 70.5, 70.4, 70.2, 70.1, 70.0, 69.9, 69.8, 69.7, 69.6]
    },
    weightRange: '7d',
    weightDots: [],
    addMealIndex: -1,
    addMealName: '',
    showAddTypeSheet: false,
    showBreadPicker: false,
    showCustomForm: false,
    breadCategories: mockData.breadCategories,
    activeBreadCategory: mockData.breadCategories[0] ? mockData.breadCategories[0].key : '',
    breadOptions: [],
    customDraftName: '',
    customDraftCalories: '',
    customDraftAmount: '',
    customDraftProtein: '',
    customDraftFat: '',
    customDraftCarbs: '',
    customFoodHistory: [],
    customSuggestions: []
  },

  onLoad() {
    const completed = new Set(this.data.diaryPage.completedMeals || []);
    const meals = this.data.diaryPage.meals.map((meal) => ({
      ...meal,
      completed: completed.has(meal.key)
    }));
    this.setData({
      diaryPage: this.syncMealsSummary(meals)
    });
    this.loadCustomFoodHistory();
    this.syncBreadOptions(this.data.activeBreadCategory);
    this.refreshWeightSeries('7d');
  },

  loadCustomFoodHistory() {
    const history = wx.getStorageSync(CUSTOM_FOODS_KEY) || [];
    this.setData({ customFoodHistory: Array.isArray(history) ? history : [] });
  },

  saveCustomFoodHistory(entry) {
    const history = [...(this.data.customFoodHistory || [])];
    const nameKey = (entry.name || '').trim().toLowerCase();
    const existingIndex = history.findIndex((item) => (item.name || '').trim().toLowerCase() === nameKey);

    if (existingIndex >= 0) {
      const existing = history[existingIndex];
      history[existingIndex] = {
        ...existing,
        ...entry,
        useCount: Number(existing.useCount || 0) + 1,
        updatedAt: Date.now()
      };
    } else {
      history.unshift({
        ...entry,
        useCount: 1,
        updatedAt: Date.now()
      });
    }

    history.sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
    const trimmed = history.slice(0, 40);
    wx.setStorageSync(CUSTOM_FOODS_KEY, trimmed);
    this.setData({ customFoodHistory: trimmed });
  },

  buildCustomSuggestions(keyword) {
    const key = (keyword || '').trim().toLowerCase();
    const history = this.data.customFoodHistory || [];
    if (!key) {
      this.setData({ customSuggestions: history.slice(0, 6) });
      return;
    }
    const matched = history
      .filter((item) => (item.name || '').toLowerCase().includes(key))
      .slice(0, 8);
    this.setData({ customSuggestions: matched });
  },

  syncBreadOptions(categoryKey) {
    const categoryBlock = mockData.breadCatalog[categoryKey];
    this.setData({
      activeBreadCategory: categoryKey,
      breadOptions: categoryBlock ? categoryBlock.breads : []
    });
  },

  refreshWeightSeries(range) {
    const points = this.data.weightRanges[range] || [];
    if (!points.length) return;

    const min = Math.min(...points);
    const max = Math.max(...points);
    const delta = Number((points[points.length - 1] - points[0]).toFixed(1));
    const trend = delta < 0 ? '↓' : delta > 0 ? '↑' : '→';
    const spread = max - min || 1;
    const step = points.length > 1 ? 100 / (points.length - 1) : 0;

    const dots = points.map((point, index) => ({
      left: `${index * step}%`,
      top: `${80 - ((point - min) / spread) * 58}%`,
      value: point
    }));

    const diaryPage = {
      ...this.data.diaryPage,
      weightSeries: {
        ...this.data.diaryPage.weightSeries,
        range,
        points,
        delta,
        trend
      }
    };

    this.setData({
      diaryPage,
      weightRange: range,
      weightDots: dots
    });
  },

  syncMealsSummary(meals) {
    const completed = meals.filter((meal) => meal.completed).length;
    return {
      ...this.data.diaryPage,
      meals,
      mealsDone: completed,
      completedMeals: meals.filter((meal) => meal.completed).map((meal) => meal.key)
    };
  },

  onToggleMealDone(e) {
    const mealIndex = Number(e.currentTarget.dataset.mealIndex);
    const meals = this.data.diaryPage.meals.map((meal, index) => {
      if (index !== mealIndex) return meal;
      return { ...meal, completed: !meal.completed };
    });

    const diaryPage = this.syncMealsSummary(meals);
    this.setData({ diaryPage }, () => {
      this.tryAutoRecord();
    });
  },

  onToggleBodyLog() {
    this.setData({ bodyExpanded: !this.data.bodyExpanded });
  },

  onSwitchWeightRange(e) {
    const range = e.currentTarget.dataset.range;
    this.refreshWeightSeries(range);
  },

  tryAutoRecord() {
    const requiredMeals = ['breakfast', 'lunch', 'dinner'];
    const completedMeals = this.data.diaryPage.completedMeals || [];
    const allDone = requiredMeals.every((key) => completedMeals.includes(key));
    if (allDone && !this.data.todayRecorded) {
      this.setData({ todayRecorded: true });
    }
  },

  onRecordToday() {
    if (!this.data.todayRecorded) {
      const requiredMeals = ['breakfast', 'lunch', 'dinner'];
      const completedMeals = this.data.diaryPage.completedMeals || [];
      const allDone = requiredMeals.every((key) => completedMeals.includes(key));
      if (!allDone) {
        wx.showToast({ title: '先勾选三餐完成', icon: 'none' });
        return;
      }
    }
    this.setData({ todayRecorded: true });
    wx.showToast({ title: '今日已记录', icon: 'success' });
  },

  onOpenAddMenu(e) {
    const mealIndex = Number(e.currentTarget.dataset.mealIndex);
    const meal = this.data.diaryPage.meals[mealIndex];
    if (!meal) return;
    this.setData({
      addMealIndex: mealIndex,
      addMealName: meal.mealName,
      showAddTypeSheet: true,
      showBreadPicker: false,
      showCustomForm: false
    });
  },

  onCloseAddPopups() {
    this.setData({
      showAddTypeSheet: false,
      showBreadPicker: false,
      showCustomForm: false,
      customDraftName: '',
      customDraftCalories: '',
      customDraftAmount: '',
      customDraftProtein: '',
      customDraftFat: '',
      customDraftCarbs: '',
      customSuggestions: []
    });
  },

  onChooseBreadType() {
    this.setData({
      showAddTypeSheet: false,
      showBreadPicker: true,
      showCustomForm: false
    });
  },

  onChooseCustomType() {
    this.setData({
      showAddTypeSheet: false,
      showBreadPicker: false,
      showCustomForm: true
    });
    this.buildCustomSuggestions('');
  },

  onSwitchBreadCategory(e) {
    this.syncBreadOptions(e.currentTarget.dataset.categoryKey);
  },

  parseServingGram(serving) {
    const match = /(\d+)/.exec(serving || '');
    return match ? Number(match[1]) : 100;
  },

  onSelectBread(e) {
    const mealIndex = this.data.addMealIndex;
    if (mealIndex < 0) return;
    const { breadId, breadName, breadCal, breadServing } = e.currentTarget.dataset;
    const servingGram = this.parseServingGram(breadServing);
    const calPer100 = Number(breadCal || 0);
    const calories = Math.round((calPer100 * servingGram) / 100);

    const meals = this.data.diaryPage.meals.map((meal, index) => {
      if (index !== mealIndex) return meal;
      const item = {
        id: `${meal.key}-${Date.now()}`,
        source: 'bread',
        breadId,
        name: `${breadName} ${servingGram}g`,
        amount: `${servingGram}g`,
        calories
      };
      return {
        ...meal,
        items: [...meal.items, item],
        completed: true
      };
    });

    this.setData({ diaryPage: this.syncMealsSummary(meals) });
    this.onCloseAddPopups();
    wx.showToast({ title: '已添加品牌面包', icon: 'success' });
  },

  onCustomNameInput(e) {
    const name = e.detail.value;
    this.setData({ customDraftName: name });
    this.buildCustomSuggestions(name);
  },

  onCustomCaloriesInput(e) {
    this.setData({ customDraftCalories: e.detail.value });
  },

  onCustomAmountInput(e) {
    this.setData({ customDraftAmount: e.detail.value });
  },

  onCustomProteinInput(e) {
    this.setData({ customDraftProtein: e.detail.value });
  },

  onCustomFatInput(e) {
    this.setData({ customDraftFat: e.detail.value });
  },

  onCustomCarbsInput(e) {
    this.setData({ customDraftCarbs: e.detail.value });
  },

  onPickCustomSuggestion(e) {
    const index = Number(e.currentTarget.dataset.index);
    const suggestion = (this.data.customSuggestions || [])[index];
    if (!suggestion) return;
    this.setData({
      customDraftName: suggestion.name || '',
      customDraftCalories: String(suggestion.calories || ''),
      customDraftAmount: suggestion.amount || '',
      customDraftProtein: String(suggestion.protein || ''),
      customDraftFat: String(suggestion.fat || ''),
      customDraftCarbs: String(suggestion.carbs || '')
    });
  },

  onSubmitCustomFood() {
    const mealIndex = this.data.addMealIndex;
    if (mealIndex < 0) return;
    const name = (this.data.customDraftName || '').trim();
    const caloriesNum = Number(this.data.customDraftCalories || 0);
    const amount = (this.data.customDraftAmount || '').trim();
    const protein = Number(this.data.customDraftProtein || 0);
    const fat = Number(this.data.customDraftFat || 0);
    const carbs = Number(this.data.customDraftCarbs || 0);

    if (!name) {
      wx.showToast({ title: '请输入食物名称', icon: 'none' });
      return;
    }
    if (!caloriesNum || caloriesNum <= 0) {
      wx.showToast({ title: '请输入正确热量', icon: 'none' });
      return;
    }
    if (protein < 0 || fat < 0 || carbs < 0) {
      wx.showToast({ title: '营养素不能为负数', icon: 'none' });
      return;
    }

    const meals = this.data.diaryPage.meals.map((meal, index) => {
      if (index !== mealIndex) return meal;
      const item = {
        id: `${meal.key}-${Date.now()}`,
        source: 'custom',
        name,
        amount,
        calories: caloriesNum,
        protein,
        fat,
        carbs
      };
      return {
        ...meal,
        items: [...meal.items, item],
        completed: true
      };
    });

    this.saveCustomFoodHistory({
      name,
      calories: caloriesNum,
      amount,
      protein,
      fat,
      carbs
    });

    this.setData({ diaryPage: this.syncMealsSummary(meals) });
    this.onCloseAddPopups();
    wx.showToast({ title: '已添加自定义食物', icon: 'success' });
  },

  onRemoveMealItem(e) {
    const mealIndex = Number(e.currentTarget.dataset.mealIndex);
    const itemId = e.currentTarget.dataset.itemId;
    const meals = this.data.diaryPage.meals.map((meal, index) => {
      if (index !== mealIndex) return meal;
      return {
        ...meal,
        items: meal.items.filter((item) => item.id !== itemId)
      };
    });
    this.setData({ diaryPage: this.syncMealsSummary(meals) });
    wx.showToast({ title: '已移除', icon: 'none' });
  },

  onDetail() {
    wx.navigateTo({ url: '/pages/detail/index' });
  },

  noop() {
    return;
  }
});
