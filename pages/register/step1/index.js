Page({
  data: {
    gender: '女',
    height: '165',
    weight: '58',
    birthYear: '1996'
  },

  onNext() {
    wx.navigateTo({ url: '/pages/register/step2/index' });
  }
});
