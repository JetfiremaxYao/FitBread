const mockData = require('../../utils/mock-data');

Page({
  data: {
    bread: mockData.breadSample,
    categories: mockData.breadCategories,
    activeCategory: mockData.breadCategories[0] ? mockData.breadCategories[0].key : '',
    breadList: []
  },

  onLoad() {
    this.syncCategory(this.data.activeCategory);
  },

  syncCategory(categoryKey) {
    const catalog = mockData.breadCatalog[categoryKey];
    const breadList = catalog ? catalog.breads : [];
    this.setData({
      activeCategory: categoryKey,
      breadList
    });
  },

  onCategoryTap(e) {
    this.syncCategory(e.currentTarget.dataset.key);
  },

  onBuy() {
    wx.showToast({ title: '已复制购买入口', icon: 'none' });
  }
});
