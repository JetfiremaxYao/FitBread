Page({
  onSearch() {
    wx.showToast({ title: '搜索框预留', icon: 'none' });
  },

  onAdd() {
    wx.showToast({ title: '已添加到记录', icon: 'success' });
  }
});
