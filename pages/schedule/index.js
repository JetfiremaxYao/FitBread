const mockData = require('../../utils/mock-data');

Page({
  data: {
    templates: mockData.scheduleTemplates,
    currentTemplateIndex: 0,
    shifts: ['休息', '白班', '夜班', '早班', '晚班'],
    weeklySchedule: mockData.weeklySchedule
  },

  onTemplateTap(e) {
    this.setData({ currentTemplateIndex: Number(e.currentTarget.dataset.index) });
  },

  onShiftChange(e) {
    const index = Number(e.currentTarget.dataset.index);
    const weeklySchedule = this.data.weeklySchedule.map((item, itemIndex) => {
      if (itemIndex !== index) return item;
      return { ...item, shift: this.data.shifts[e.detail.value] };
    });
    this.setData({ weeklySchedule });
  },

  onSave() {
    wx.showToast({ title: '排班已保存', icon: 'success' });
  }
});
