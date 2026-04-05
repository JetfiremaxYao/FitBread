// 形勒饮食计划生成器 v3.1 - 最终版
// 三种模式：体验/搭配/深度参与

// ==================== 三种饮食模式配置 ====================
const DIET_MODES = {
  // 一档：体验模式（新用户前3天）
  trial: {
    name: '体验模式',
    description: '先尝一口，再决定要不要一起走',
    days: 3,
    breadCount: { min: 1, max: 1 },
    breadSize: 'small', // 小规格
    meals: {
      breakfast: { type: 'mixed', breadRatio: 0.5 }, // 半份面包+其他
      lunch: { type: 'normal' },
      dinner: { type: 'normal' },
      snacks: { type: 'optional' }
    }
  },
  
  // 二档：搭配模式（默认）
  mixed: {
    name: '搭配模式',
    description: '面包+家常，慢慢过渡',
    days: null,
    breadCount: { min: 1, max: 2 },
    breadSize: 'normal',
    meals: {
      breakfast: { type: 'bread' }, // 全面包
      lunch: { type: 'normal' },
      dinner: { type: 'normal' },
      snacks: { type: 'bread_optional' } // 可选面包
    }
  },
  
  // 三档：深度参与（14天解锁）
  deep: {
    name: '深度参与',
    description: '找到适合自己的比例',
    unlockDays: 14,
    breadCount: { min: 2, max: 3 },
    breadSize: 'normal',
    meals: {
      breakfast: { type: 'bread' },
      lunch: { type: 'mixed', breadRatio: 0.5 }, // 面包50%+米饭50%
      dinner: { type: 'mixed', breadRatio: 0.5 },
      snacks: { type: 'bread_optional' }
    }
  }
};

// ==================== 面包数据库 ====================
const BREAD_DB = {
  // 体验装（小规格，100-150kcal）
  trial: [
    { id: 'xiao-zi-shu', name: '小紫薯', weight: 100, cal: 205, protein: 7.8, icon: '🍠' },
    { id: 'xiao-danhuang', name: '小蛋黄肉松', weight: 80, cal: 160, protein: 12.1, icon: '🥚' },
    { id: 'beiguo', name: '黑芝麻贝果', weight: 70, cal: 156, protein: 9.2, icon: '🥯' },
    { id: 'jianshui', name: '碱水棒', weight: 80, cal: 150, protein: 8.0, icon: '🥖' }
  ],
  
  // 常规装
  normal: {
    // 主食类（正餐）
    main: [
      { id: 'dazi-shu', name: '大紫薯', weight: 310, cal: 508, protein: 10.0, icon: '🍠', tags: ['低卡', '高饱腹'] },
      { id: 'danhuang-big', name: '蛋黄肉松包', weight: 240, cal: 480, protein: 12.1, icon: '🥚', tags: ['高蛋白'] },
      { id: 'huotui-tusi', name: '火腿吐司', weight: 100, cal: 210, protein: 8.1, icon: '🍞', tags: ['咸香'] },
      { id: 'quanmai-tusi', name: '全麦吐司', weight: 100, cal: 203, protein: 8.5, icon: '🍞', tags: ['高纤维'] },
      { id: 'chabata', name: '全麦恰巴塔', weight: 100, cal: 173, protein: 6.0, icon: '🥖', tags: ['低卡'] },
      { id: 'fanqie-rousong', name: '番茄肉松包', weight: 100, cal: 194, protein: 8.2, icon: '🍅', tags: ['开胃'] }
    ],
    // 加餐类
    snack: [
      { id: 'kafei-naisu', name: '咖啡奶酥包', weight: 80, cal: 167, protein: 8.5, icon: '☕', tags: ['提神'] },
      { id: 'kaixinguo', name: '开心果卷', weight: 80, cal: 166, protein: 8.2, icon: '🥜', tags: ['坚果香'] },
      { id: 'nanguo', name: '南瓜红豆碱水棒', weight: 80, cal: 150, protein: 8.0, icon: '🎃', tags: ['清淡'] },
      { id: 'yeyun', name: '椰云朵朵', weight: 80, cal: 154, protein: 8.7, icon: '🥥', tags: ['椰香'] }
    ]
  }
};

// ==================== 普通食物库（带详细做法）====================
const NORMAL_FOODS = {
  breakfast: [
    {
      name: '燕麦粥套餐',
      items: [
        { name: '燕麦片', amount: '40g', cal: 140, method: '煮', tip: '水开后煮3分钟' },
        { name: '水煮蛋', amount: '1个', cal: 70, method: '煮', tip: '冷水下锅，水沸8分钟' },
        { name: '纯牛奶', amount: '250ml', cal: 110, method: '温热', tip: '微波1分钟或隔水加热' }
      ],
      cal: 320, protein: 18
    },
    {
      name: '杂粮煎饼',
      items: [
        { name: '杂粮煎饼', amount: '1个(60g)', cal: 180, method: '无油煎', tip: '平底锅不放油，两面各30秒' },
        { name: '鸡蛋', amount: '1个', cal: 70, method: '煎', tip: '少油煎熟' },
        { name: '生菜', amount: '2片', cal: 5, method: '生食', tip: '洗净沥干' }
      ],
      cal: 255, protein: 14
    }
  ],
  
  lunch: [
    {
      name: '清蒸鱼套餐',
      items: [
        { name: '清蒸鲈鱼', amount: '150g', cal: 140, method: '清蒸', tip: '加姜丝葱丝，蒸8分钟' },
        { name: '蒜蓉西兰花', amount: '200g', cal: 80, method: '快炒', tip: '橄榄油3g，大火快炒1分钟' },
        { name: '杂粮饭', amount: '100g', cal: 130, method: '蒸', tip: '提前浸泡30分钟' },
        { name: '胡萝卜', amount: '50g', cal: 25, method: '蒸', tip: '与饭同蒸' }
      ],
      cal: 375, protein: 32
    },
    {
      name: '鸡胸肉沙拉',
      items: [
        { name: '香煎鸡胸', amount: '120g', cal: 140, method: '少油煎', tip: '黑胡椒腌制，每面煎3分钟' },
        { name: '混合生菜', amount: '150g', cal: 20, method: '生食', tip: '洗净沥干' },
        { name: '小番茄', amount: '5个', cal: 20, method: '生食', tip: '对半切开' },
        { name: '藜麦饭', amount: '80g', cal: 110, method: '煮', tip: '煮15分钟，沥干水分' },
        { name: '油醋汁', amount: '10ml', cal: 30, method: '拌', tip: '橄榄油+醋+少许盐' }
      ],
      cal: 320, protein: 35
    }
  ],
  
  dinner: [
    {
      name: '去皮鸡腿餐',
      items: [
        { name: '去皮鸡腿', amount: '1个(120g)', cal: 160, method: '烤', tip: '烤箱180度25分钟，中途翻面' },
        { name: '白灼菜心', amount: '200g', cal: 40, method: '白灼', tip: '水沸焯30秒，淋少许生抽' },
        { name: '蒸南瓜', amount: '150g', cal: 45, method: '蒸', tip: '与鸡腿同蒸' },
        { name: '杂粮饭', amount: '80g', cal: 105, method: '蒸', tip: '蒸20分钟' }
      ],
      cal: 350, protein: 30
    },
    {
      name: '豆腐蒸蛋',
      items: [
        { name: '嫩豆腐', amount: '150g', cal: 75, method: '蒸', tip: '切块铺底' },
        { name: '鸡蛋', amount: '1个', cal: 70, method: '蒸', tip: '打散加温水，过滤气泡' },
        { name: '凉拌黄瓜', amount: '150g', cal: 25, method: '凉拌', tip: '拍碎，少许盐醋' },
        { name: '玉米', amount: '半根', cal: 110, method: '煮', tip: '水煮15分钟' }
      ],
      cal: 280, protein: 18
    }
  ]
};

// ==================== 加餐库（包含坚果、酸奶、奇亚籽）====================
const SNACKS = [
  { name: '混合坚果', amount: '15g', cal: 90, protein: 2.2, tip: '原味无添加，核桃+杏仁+腰果' },
  { name: '希腊酸奶', amount: '150g', cal: 90, protein: 4.5, tip: '无糖版，可加少许蜂蜜' },
  { name: '奇亚籽布丁', amount: '1杯(200g)', cal: 120, protein: 4, tip: '奇亚籽20g+牛奶180g，提前一晚泡好' },
  { name: '苹果', amount: '1个(200g)', cal: 100, protein: 0.5, tip: '带皮吃，更饱腹' },
  { name: '香蕉', amount: '1根(120g)', cal: 110, protein: 1.3, tip: '运动前吃，快速供能' },
  { name: '蓝莓', amount: '100g', cal: 60, protein: 0.7, tip: '抗氧化，直接吃或拌酸奶' },
  { name: '黄瓜', amount: '1根(200g)', cal: 30, protein: 1.5, tip: '加餐首选，几乎零热量' },
  { name: '圣女果', amount: '10颗(150g)', cal: 35, protein: 1.4, tip: '维生素C丰富' }
];

// ==================== 生成器类 ====================
class DietGenerator {
  constructor(mode = 'mixed') {
    this.mode = mode;
    this.usedBreads = new Set();
    this.usedNormalFoods = new Set();
  }

  // 选择面包
  selectBread(category, size = 'normal') {
    const pool = size === 'trial' 
      ? BREAD_DB.trial 
      : BREAD_DB.normal[category];
    
    const available = pool.filter(b => !this.usedBreads.has(b.id));
    const selected = available.length > 0 
      ? available[Math.floor(Math.random() * available.length)]
      : pool[Math.floor(Math.random() * pool.length)];
    
    this.usedBreads.add(selected.id);
    return selected;
  }

  // 选择普通食物
  selectNormalFood(type) {
    const pool = NORMAL_FOODS[type] || [];
    const available = pool.filter(f => !this.usedNormalFoods.has(f.name));
    const selected = available.length > 0
      ? available[Math.floor(Math.random() * available.length)]
      : pool[Math.floor(Math.random() * pool.length)];
    
    this.usedNormalFoods.add(selected.name);
    return selected;
  }

  // 选择加餐
  selectSnack(preferBread = false) {
    if (preferBread && Math.random() > 0.5) {
      return { type: 'bread', ...this.selectBread('snack') };
    }
    const snack = SNACKS[Math.floor(Math.random() * SNACKS.length)];
    return { type: 'snack', ...snack };
  }

  // 生成一餐
  generateMeal(type, config) {
    const meal = { type, items: [], cal: 0, protein: 0 };
    
    if (config.type === 'bread') {
      // 全面包餐
      const bread = this.selectBread('main');
      meal.items.push(bread);
      meal.cal += bread.cal;
      meal.protein += bread.protein;
      
      // 配鸡蛋+牛奶
      meal.items.push(
        { name: '水煮蛋', amount: '1个', cal: 70, method: '煮', tip: '冷水下锅，水沸8分钟' },
        { name: '纯牛奶', amount: '250ml', cal: 110, method: '温热', tip: '微波1分钟' }
      );
      meal.cal += 180;
      meal.protein += 12;
      
    } else if (config.type === 'mixed') {
      // 混合餐：面包+部分主食
      const bread = this.selectBread('main');
      const breadPortion = Math.round(bread.weight * config.breadRatio);
      const breadCal = Math.round(bread.cal * config.breadRatio);
      
      meal.items.push({
        ...bread,
        amount: `${breadPortion}g`,
        cal: breadCal,
        tip: `本餐吃${breadPortion}g，剩余${bread.weight - breadPortion}g下午加餐`
      });
      meal.cal += breadCal;
      meal.protein += Math.round(bread.protein * config.breadRatio);
      
      // 加普通菜
      const normal = this.selectNormalFood(type === 'breakfast' ? 'breakfast' : type);
      if (normal && normal.items) {
        // 只取配菜部分，主食减半
        normal.items.forEach(item => {
          if (!item.name.includes('饭') && !item.name.includes('薯') && !item.name.includes('麦')) {
            meal.items.push(item);
            meal.cal += item.cal;
            meal.protein += item.protein || 0;
          }
        });
      }
      
    } else {
      // 普通餐
      const normal = this.selectNormalFood(type === 'breakfast' ? 'breakfast' : type);
      if (normal) {
        meal.items = normal.items || [];
        meal.cal = normal.cal;
        meal.protein = normal.protein;
      }
    }
    
    return meal;
  }

  // 生成单日计划
  generateDay(shiftType = 'rest') {
    this.usedBreads.clear();
    this.usedNormalFoods.clear();
    
    const config = DIET_MODES[this.mode];
    const schedules = {
      rest: [
        { type: 'breakfast', time: '07:00', label: '早餐', config: config.meals.breakfast },
        { type: 'snack1', time: '10:00', label: '上午加餐', config: { type: 'optional' } },
        { type: 'lunch', time: '12:00', label: '午餐', config: config.meals.lunch },
        { type: 'snack2', time: '16:00', label: '下午加餐', config: { type: 'optional' } },
        { type: 'dinner', time: '19:00', label: '晚餐', config: config.meals.dinner }
      ],
      early: [
        { type: 'breakfast', time: '06:00', label: '早餐', config: config.meals.breakfast },
        { type: 'snack1', time: '09:30', label: '加餐', config: { type: 'optional' } },
        { type: 'lunch', time: '14:30', label: '午餐', config: config.meals.lunch },
        { type: 'snack2', time: '17:00', label: '加餐', config: { type: 'optional' } },
        { type: 'dinner', time: '19:00', label: '晚餐', config: config.meals.dinner }
      ],
      mid: [
        { type: 'breakfast', time: '09:00', label: '早餐', config: config.meals.breakfast },
        { type: 'snack1', time: '12:00', label: '加餐', config: { type: 'optional' } },
        { type: 'lunch', time: '13:00', label: '午餐', config: config.meals.lunch },
        { type: 'snack2', time: '17:00', label: '加餐', config: { type: 'optional' } },
        { type: 'dinner', time: '20:00', label: '工作餐', config: config.meals.dinner }
      ],
      night: [
        { type: 'breakfast', time: '16:00', label: '醒后餐', config: config.meals.breakfast },
        { type: 'snack1', time: '18:00', label: '加餐', config: { type: 'optional' } },
        { type: 'lunch', time: '01:00', label: '夜班餐', config: config.meals.lunch },
        { type: 'snack2', time: '04:00', label: '加餐', config: { type: 'optional' } },
        { type: 'dinner', time: '08:00', label: '睡前餐', config: config.meals.dinner }
      ]
    };
    
    const slots = schedules[shiftType] || schedules.rest;
    const plan = [];
    
    slots.forEach(slot => {
      if (slot.config.type === 'optional') {
        // 加餐
        const preferBread = config.meals.snacks.type.includes('bread');
        const snack = this.selectSnack(preferBread);
        plan.push({
          type: slot.type,
          time: slot.time,
          label: slot.label,
          optional: true,
          ...snack
        });
      } else {
        // 正餐
        const meal = this.generateMeal(slot.type, slot.config);
        plan.push({
          type: slot.type,
          time: slot.time,
          label: slot.label,
          optional: false,
          ...meal
        });
      }
    });
    
    return plan;
  }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DietGenerator, DIET_MODES, BREAD_DB, NORMAL_FOODS, SNACKS };
}
