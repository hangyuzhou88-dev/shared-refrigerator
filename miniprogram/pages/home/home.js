const app = getApp();

Page({
  data: {
    lockers: [],
    selectedLocker: ""
  },

  onShow() {
    this.setData({
      lockers: app.globalData.lockers,
      selectedLocker: app.globalData.selectedLocker
    });
  },

  showMenu() {
    wx.showToast({ title: "菜单功能将在正式版开放", icon: "none" });
  },

  goMine() {
    wx.switchTab({ url: "/pages/mine/mine" });
  },

  goArea() {
    wx.navigateTo({ url: "/pages/area/area" });
  },

  goMode() {
    wx.navigateTo({ url: "/pages/mode/mode?step=1" });
  },

  faceOpen() {
    wx.showToast({ title: "刷脸开柜为后续硬件能力", icon: "none" });
  },

  selectLocker(event) {
    const { id, status } = event.currentTarget.dataset;
    if (status !== "available") {
      wx.showModal({
        title: "无法选择",
        content: "该柜门当前不可用，请选择其他柜门。",
        showCancel: false
      });
      return;
    }
    app.globalData.selectedLocker = id;
    wx.navigateTo({ url: "/pages/mode/mode?step=1" });
  }
});
