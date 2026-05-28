const app = getApp();

Page({
  data: {
    balance: "0.00"
  },

  onShow() {
    this.setData({ balance: app.globalData.balance.toFixed(2) });
  },

  goRecharge() {
    wx.navigateTo({ url: "/pages/recharge/recharge" });
  },

  goOrders(event) {
    wx.navigateTo({ url: `/pages/orders/orders?filter=${event.currentTarget.dataset.filter}` });
  },

  settings() {
    wx.showToast({ title: "设置页将在正式版开放", icon: "none" });
  },

  faq() {
    wx.showToast({ title: "常见问题：扫码、开柜、计费、取件说明", icon: "none" });
  },

  repair() {
    wx.showToast({ title: "设备报修入口已保留", icon: "none" });
  },

  notice() {
    wx.showToast({ title: "暂无新的通知公告", icon: "none" });
  },

  service() {
    wx.showToast({ title: "正在接入在线客服", icon: "none" });
  }
});
