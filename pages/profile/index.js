const mockData = require('../../utils/mock-data');

Page({
  data: {
    user: mockData.user
  },

  onNavigate(e) {
    const target = e.currentTarget.dataset.target;
    const routes = {
      schedule: '/pages/schedule/index',
      body: '/pages/data/index',
      mode: '/pages/quick-add/index',
      profile: '/pages/register/step1/index',
      goal: '/pages/register/step2/index',
      achievements: '/pages/achievements/index',
      settings: '/pages/settings/index'
    };
    const url = routes[target];
    if (url) {
      wx.navigateTo({ url });
    }
  }
});
