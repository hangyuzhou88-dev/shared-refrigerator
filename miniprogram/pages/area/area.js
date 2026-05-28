const app = getApp();

Page({
  data: {
    freshLockers: [],
    frozenLockers: [],
    selectedLocker: ""
  },

  onShow() {
    this.setData({
      freshLockers: app.globalData.lockers.slice(0, 9),
      frozenLockers: app.globalData.frozenLockers,
      selectedLocker: app.globalData.selectedLocker
    });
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
    this.setData({ selectedLocker: id });
  },

  confirm() {
    if (!this.data.selectedLocker) {
      wx.showToast({ title: "请选择柜门", icon: "none" });
      return;
    }
    wx.navigateTo({ url: "/pages/mode/mode?step=1" });
  }
});
