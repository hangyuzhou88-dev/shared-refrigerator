const app = getApp();

Page({
  data: {
    step: 1,
    mode: "store",
    phone: "",
    pickupCode: "",
    duration: "",
    customDuration: "",
    odorEnabled: false,
    durations: [
      { label: "4小时", value: "4" },
      { label: "8小时", value: "8" },
      { label: "12小时", value: "12" },
      { label: "24小时", value: "24" }
    ]
  },

  onLoad(options) {
    this.setData({ step: Number(options.step || 1), odorEnabled: app.globalData.odorEnabled });
  },

  goArea() {
    wx.navigateTo({ url: "/pages/area/area" });
  },

  setMode(event) {
    this.setData({ mode: event.currentTarget.dataset.mode });
  },

  onPhoneInput(event) {
    this.setData({ phone: event.detail.value });
  },

  onCodeInput(event) {
    this.setData({ pickupCode: event.detail.value });
  },

  selectDuration(event) {
    this.setData({ duration: event.currentTarget.dataset.value, customDuration: "" });
  },

  onCustomDuration(event) {
    this.setData({ customDuration: event.detail.value, duration: "" });
  },

  toggleOdor() {
    const odorEnabled = !this.data.odorEnabled;
    app.globalData.odorEnabled = odorEnabled;
    this.setData({ odorEnabled });
  },

  confirm() {
    if (this.data.step === 1) {
      if (this.data.mode === "store") {
        wx.redirectTo({ url: "/pages/mode/mode?step=2" });
        return;
      }
      if (!/^1\\d{10}$/.test(this.data.phone)) {
        wx.showToast({ title: "请输入正确的手机号", icon: "none" });
        return;
      }
      if (!this.data.pickupCode) {
        wx.showToast({ title: "请输入取件码", icon: "none" });
        return;
      }
      wx.navigateTo({ url: "/pages/scan/scan" });
      return;
    }

    const duration = this.data.duration || this.data.customDuration;
    if (!duration) {
      wx.showToast({ title: "请选择使用时长", icon: "none" });
      return;
    }
    if (Number(duration) > 24) {
      wx.showToast({ title: "单次使用时长不能超过24小时", icon: "none" });
      return;
    }
    app.globalData.selectedDuration = duration;
    if (app.globalData.balance <= 0) {
      wx.showModal({
        title: "余额不足",
        content: "当前余额不足，请充值后继续使用。",
        confirmText: "去充值",
        success(result) {
          if (result.confirm) wx.navigateTo({ url: "/pages/recharge/recharge" });
        }
      });
      return;
    }
    wx.navigateTo({ url: "/pages/scan/scan" });
  }
});
