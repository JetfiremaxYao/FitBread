App({
  globalData: {
    appName: 'FitBread',
    version: '0.1.0',
    user: null,
    today: null
  },

  onLaunch() {
    const logs = wx.getStorageSync('fitbread:logs') || [];
    logs.unshift(Date.now());
    wx.setStorageSync('fitbread:logs', logs.slice(0, 20));
  }
});
