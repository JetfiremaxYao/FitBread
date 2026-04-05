const mockData = require('../../utils/mock-data');

Page({
  data: {
    user: mockData.user,
    summary: mockData.diarySummary,
    detailItems: mockData.detailItems,
    progressLeft: 58,
    progressRight: 42,
    weightRange: '7d',
    weightData: {
      '3d': [70.1, 69.9, 69.8],
      '7d': [70.5, 70.3, 70.2, 70.0, 69.9, 69.8, 69.7],
      '14d': [71.3, 71.1, 71.0, 70.8, 70.7, 70.6, 70.5, 70.4, 70.3, 70.2, 70.1, 70.0, 69.9, 69.7]
    },
    weightDots: [],
    weightDelta: -0.8,
    weightTrend: '↓'
  },

  onLoad() {
    this.syncWeight('7d');
  },

  syncWeight(range) {
    const values = this.data.weightData[range] || [];
    if (!values.length) return;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const spread = max - min || 1;
    const step = values.length > 1 ? 100 / (values.length - 1) : 0;
    const dots = values.map((value, index) => ({
      left: `${index * step}%`,
      top: `${82 - ((value - min) / spread) * 60}%`
    }));
    const delta = Number((values[values.length - 1] - values[0]).toFixed(1));
    this.setData({
      weightRange: range,
      weightDots: dots,
      weightDelta: delta,
      weightTrend: delta < 0 ? '↓' : delta > 0 ? '↑' : '→'
    });
  },

  onRangeTap(e) {
    this.syncWeight(e.currentTarget.dataset.range);
  },

  onJump(e) {
    const target = e.currentTarget.dataset.target;
    if (target === 'weight') {
      wx.showToast({ title: '打开体重记录', icon: 'none' });
      return;
    }
    if (target === 'history') {
      wx.showToast({ title: '打开历史记录', icon: 'none' });
      return;
    }
    wx.showToast({ title: '功能开发中', icon: 'none' });
  }
});
