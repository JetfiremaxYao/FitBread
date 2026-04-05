// 形勒完整面包数据库 v4.0
// 统一数据源，所有页面引用此文件

const XINGLE_BREAD_DB = {
  version: '4.0.0',
  lastUpdated: '2026-03-07',
  
  // 按分类组织
  categories: {
    snacks: {
      name: '零食类',
      icon: '🍪',
      desc: '热量<190kcal/100g，适合加餐或下午茶',
      color: '#E8B86D'
    },
    light: {
      name: '轻食类', 
      icon: '🥗',
      desc: '热量190-200kcal/100g，适合搭配蔬菜沙拉',
      color: '#7A9B6D'
    },
    staple: {
      name: '主食类',
      icon: '🍚', 
      desc: '热量200-215kcal/100g，可完全替代米饭面食',
      color: '#5C3D2E'
    },
    functional: {
      name: '功能类',
      icon: '⚡',
      desc: '针对特定场景：运动、控糖、提神',
      color: '#6B8E9B'
    }
  },

  // 完整面包列表（30款）
  breads: [
    // ========== 零食类（8款）==========
    {
      id: 'dazi-shu',
      name: '大紫薯',
      category: 'snacks',
      weight: 310,
      calPer100g: 164,
      totalCal: 508,
      protein: 10.0,
      fat: 2.5,
      carbs: 25.0,
      icon: '🍠',
      features: ['低碳水', '高蛋白', '天然甜'],
      bestFor: '正餐替代',
      salesRank: 5,
      repurchaseRate: 0.75
    },
    {
      id: 'xiao-zi-shu',
      name: '小紫薯',
      category: 'snacks',
      weight: 100,
      calPer100g: 205,
      totalCal: 205,
      protein: 7.8,
      fat: 0,
      carbs: 41.9,
      icon: '🍠',
      features: ['零脂肪', '便携', '模特首选'],
      bestFor: '加餐/下午茶',
      salesRank: 2,
      repurchaseRate: 0.78
    },
    {
      id: 'xiao-danhuang',
      name: '小蛋黄肉松',
      category: 'snacks',
      weight: 80,
      calPer100g: 200,
      totalCal: 160,
      protein: 12.1,
      fat: 2.5,
      carbs: 31.8,
      icon: '🥚',
      features: ['高蛋白', '热销', '便携'],
      bestFor: '加餐/运动后',
      salesRank: 6,
      repurchaseRate: 0.82
    },
    {
      id: 'naide-bao',
      name: '玫玫奶酪包',
      category: 'snacks',
      weight: 100,
      calPer100g: 176,
      totalCal: 176,
      protein: 9.3,
      fat: 3.2,
      carbs: 28.5,
      icon: '🧀',
      features: ['奶香', '低糖'],
      bestFor: '下午茶',
      salesRank: 9,
      repurchaseRate: 0.70
    },
    {
      id: 'danhuang-xiao',
      name: '小黄肉松包',
      category: 'snacks',
      weight: 100,
      calPer100g: 176,
      totalCal: 176,
      protein: 12.1,
      fat: 2.5,
      carbs: 31.8,
      icon: '🥚',
      features: ['高蛋白', '热销'],
      bestFor: '加餐',
      salesRank: 7,
      repurchaseRate: 0.80
    },
    {
      id: 'zishu-bao',
      name: '紫薯包',
      category: 'snacks',
      weight: 70,
      calPer100g: 172,
      totalCal: 120,
      protein: 5.8,
      fat: 0.5,
      carbs: 35.0,
      icon: '🍠',
      features: ['低脂', '便携'],
      bestFor: '随身零食',
      salesRank: 11,
      repurchaseRate: 0.68
    },
    {
      id: 'hongzao-tusi',
      name: '红枣吐司',
      category: 'snacks',
      weight: 100,
      calPer100g: 196,
      totalCal: 196,
      protein: 8.2,
      fat: 2.5,
      carbs: 36.0,
      icon: '🍞',
      features: ['补血', '甜味'],
      bestFor: '早餐',
      salesRank: 14,
      repurchaseRate: 0.65
    },
    {
      id: 'lanmei-tusi',
      name: '蓝莓吐司',
      category: 'snacks',
      weight: 100,
      calPer100g: 218,
      totalCal: 218,
      protein: 8.0,
      fat: 2.5,
      carbs: 38.0,
      icon: '🫐',
      features: ['抗氧化', '酸甜'],
      bestFor: '早餐',
      salesRank: 15,
      repurchaseRate: 0.64
    },

    // ========== 轻食类（8款）==========
    {
      id: 'beiguo',
      name: '黑芝麻贝果',
      category: 'light',
      weight: 70,
      calPer100g: 223,
      totalCal: 156,
      protein: 9.2,
      fat: 2.8,
      carbs: 38.0,
      icon: '🥯',
      features: ['嚼劲', '坚果香'],
      bestFor: '早餐',
      salesRank: 8,
      repurchaseRate: 0.72
    },
    {
      id: 'kaixinguo',
      name: '开心果卷',
      category: 'light',
      weight: 80,
      calPer100g: 208,
      totalCal: 166,
      protein: 8.2,
      fat: 3.5,
      carbs: 32.0,
      icon: '🥜',
      features: ['坚果香', '酥脆'],
      bestFor: '早餐/加餐',
      salesRank: 10,
      repurchaseRate: 0.71
    },
    {
      id: 'jianshui',
      name: '碱水棒',
      category: 'light',
      weight: 80,
      calPer100g: 188,
      totalCal: 150,
      protein: 8.0,
      fat: 1.5,
      carbs: 35.0,
      icon: '🥖',
      features: ['咸香', '低卡', '耐嚼'],
      bestFor: '加餐',
      salesRank: 4,
      repurchaseRate: 0.83
    },
    {
      id: 'nanguo',
      name: '南瓜红豆碱水棒',
      category: 'light',
      weight: 80,
      calPer100g: 188,
      totalCal: 150,
      protein: 8.0,
      fat: 1.5,
      carbs: 35.0,
      icon: '🎃',
      features: ['清淡', '红豆香'],
      bestFor: '传统口味',
      salesRank: 12,
      repurchaseRate: 0.69
    },
    {
      id: 'yeyun',
      name: '椰云朵朵',
      category: 'light',
      weight: 80,
      calPer100g: 193,
      totalCal: 154,
      protein: 8.7,
      fat: 2.0,
      carbs: 34.0,
      icon: '🥥',
      features: ['椰香', '松软'],
      bestFor: '早餐',
      salesRank: 13,
      repurchaseRate: 0.68
    },
    {
      id: 'chabata',
      name: '全麦恰巴塔',
      category: 'light',
      weight: 100,
      calPer100g: 173,
      totalCal: 173,
      protein: 6.0,
      fat: 1.0,
      carbs: 35.0,
      icon: '🥖',
      features: ['超低脂', '高纤维'],
      bestFor: '减脂首选',
      salesRank: 3,
      repurchaseRate: 0.85
    },
    {
      id: 'yuni-jianshui',
      name: '芋泥碱水棒',
      category: 'light',
      weight: 90,
      calPer100g: 202,
      totalCal: 182,
      protein: 5.5,
      fat: 2.0,
      carbs: 36.0,
      icon: '🥨',
      features: ['芋泥香', '低脂'],
      bestFor: '亚洲口味',
      salesRank: 16,
      repurchaseRate: 0.67
    },
    {
      id: 'yerong-jianshui',
      name: '椰蓉碱水棒',
      category: 'light',
      weight: 85,
      calPer100g: 218,
      totalCal: 185,
      protein: 6.8,
      fat: 2.5,
      carbs: 34.0,
      icon: '🥨',
      features: ['椰香', '耐嚼'],
      bestFor: '口感控',
      salesRank: 17,
      repurchaseRate: 0.66
    },

    // ========== 主食类（9款）==========
    {
      id: 'quanmai-tusi',
      name: '全麦吐司',
      category: 'staple',
      weight: 450,
      calPer100g: 203,
      totalCal: 914,
      protein: 8.5,
      fat: 2.5,
      carbs: 38.2,
      icon: '🍞',
      features: ['经典', '高纤维'],
      bestFor: '控糖首选',
      salesRank: 2,
      repurchaseRate: 0.83
    },
    {
      id: 'huotui-tusi',
      name: '火腿吐司',
      category: 'staple',
      weight: 220,
      calPer100g: 210,
      totalCal: 462,
      protein: 8.1,
      fat: 2.5,
      carbs: 38.8,
      icon: '🥓',
      features: ['含肉', '咸香'],
      bestFor: '午餐首选',
      salesRank: 3,
      repurchaseRate: 0.80
    },
    {
      id: 'danhuang-big',
      name: '蛋黄肉松包',
      category: 'staple',
      weight: 240,
      calPer100g: 200,
      totalCal: 480,
      protein: 12.1,
      fat: 2.5,
      carbs: 31.8,
      icon: '🥚',
      features: ['超高蛋白', '健身'],
      bestFor: '健身人群',
      salesRank: 1,
      repurchaseRate: 0.85
    },
    {
      id: 'fanqie-rousong',
      name: '番茄肉松包',
      category: 'staple',
      weight: 100,
      calPer100g: 194,
      totalCal: 194,
      protein: 8.2,
      fat: 2.5,
      carbs: 32.0,
      icon: '🍅',
      features: ['开胃', '酸甜'],
      bestFor: '开胃早餐',
      salesRank: 6,
      repurchaseRate: 0.76
    },
    {
      id: 'haixian-zhishi',
      name: '海盐芝士面包',
      category: 'staple',
      weight: 100,
      calPer100g: 212,
      totalCal: 212,
      protein: 10.2,
      fat: 3.0,
      carbs: 35.0,
      icon: '🧀',
      features: ['高蛋白', '补钙'],
      bestFor: '儿童/青少年',
      salesRank: 7,
      repurchaseRate: 0.74
    },
    {
      id: 'meigui-tusi',
      name: '全麦玫瑰吐司',
      category: 'staple',
      weight: 220,
      calPer100g: 196,
      totalCal: 431,
      protein: 8.0,
      fat: 2.5,
      carbs: 36.0,
      icon: '🌹',
      features: ['全麦', '花香'],
      bestFor: '优雅早餐',
      salesRank: 8,
      repurchaseRate: 0.73
    },
    {
      id: 'heitai-tusi',
      name: '黑芝麻吐司',
      category: 'staple',
      weight: 220,
      calPer100g: 198,
      totalCal: 436,
      protein: 8.2,
      fat: 3.0,
      carbs: 35.0,
      icon: '🌾',
      features: ['乌发', '坚果香'],
      bestFor: '养生',
      salesRank: 9,
      repurchaseRate: 0.72
    },
    {
      id: 'qiaokeli-maifen',
      name: '巧克力麦芬',
      category: 'staple',
      weight: 100,
      calPer100g: 240,
      totalCal: 240,
      protein: 8.6,
      fat: 4.0,
      carbs: 38.0,
      icon: '🧁',
      features: ['甜品', '满足'],
      bestFor: '欺骗餐',
      salesRank: 10,
      repurchaseRate: 0.71
    },

    // ========== 功能类（5款）==========
    {
      id: 'tunafish-bao',
      name: '金枪鱼面包',
      category: 'functional',
      weight: 100,
      calPer100g: 246,
      totalCal: 246,
      protein: 10.8,
      fat: 7.2,
      carbs: 41.0,
      icon: '🐟',
      features: ['高蛋白', '海鲜'],
      bestFor: '午餐/高蛋白',
      salesRank: 11,
      repurchaseRate: 0.65
    },
    {
      id: 'kafei-naisu',
      name: '咖啡奶酥包',
      category: 'functional',
      weight: 80,
      calPer100g: 209,
      totalCal: 167,
      protein: 8.5,
      fat: 3.0,
      carbs: 32.0,
      icon: '☕',
      features: ['咖啡因', '提神'],
      bestFor: '早晨提神',
      salesRank: 12,
      repurchaseRate: 0.70
    },
    {
      id: 'keke-kuqiao',
      name: '可可苦荞包',
      category: 'functional',
      weight: 100,
      calPer100g: 177,
      totalCal: 177,
      protein: 9.3,
      fat: 2.0,
      carbs: 30.0,
      icon: '🍫',
      features: ['控糖', '低GI'],
      bestFor: '糖友/控糖',
      salesRank: 18,
      repurchaseRate: 0.68
    },
    {
      id: 'jianbei',
      name: '双莓碱水棒',
      category: 'functional',
      weight: 100,
      calPer100g: 188,
      totalCal: 188,
      protein: 8.8,
      fat: 1.5,
      carbs: 34.0,
      icon: '🫐',
      features: ['酸甜', '抗氧化'],
      bestFor: '下午茶',
      salesRank: 19,
      repurchaseRate: 0.66
    },
    {
      id: 'zaoni-juan',
      name: '枣泥卷',
      category: 'functional',
      weight: 100,
      calPer100g: 185,
      totalCal: 185,
      protein: 6.5,
      fat: 2.0,
      carbs: 35.0,
      icon: '🥮',
      features: ['补血', '传统'],
      bestFor: '经期/补血',
      salesRank: 20,
      repurchaseRate: 0.65
    }
  ],

  // 按分类获取面包
  getByCategory(category) {
    return this.breads.filter(b => b.category === category);
  },

  // 按ID获取面包
  getById(id) {
    return this.breads.find(b => b.id === id);
  },

  // 获取所有分类
  getCategories() {
    return this.categories;
  },

  // 获取总数
  getTotalCount() {
    return this.breads.length;
  },

  // 用于checkin页面的格式
  getCheckinFormat() {
    const result = {};
    for (const [key, cat] of Object.entries(this.categories)) {
      result[key] = {
        name: cat.name,
        icon: cat.icon,
        desc: cat.desc,
        iconClass: key,
        breads: this.getByCategory(key).map(b => ({
          id: b.id,
          name: b.name,
          cal: b.calPer100g,
          protein: b.protein,
          icon: b.icon,
          features: b.features,
          best: b.bestFor,
          serving: b.weight + 'g'
        }))
      };
    }
    return result;
  }
};

// 导出（浏览器环境）
if (typeof window !== 'undefined') {
  window.XINGLE_BREAD_DB = XINGLE_BREAD_DB;
}

// 导出（Node.js环境）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { XINGLE_BREAD_DB };
}
