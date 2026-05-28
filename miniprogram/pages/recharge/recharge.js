const app = getApp();

Page({
  data: {
    balance: "0.00",
    amount: "",
    amounts: ["5", "10", "20"]
  },

  onShow() {
    this.setData({ balance: app.globalData.balance.toFixed(2) });
  },

  onAmountInput(event) {
    this.setData({ amount: event.detail.value });
  },

  selectAmount(event) {
    this.setData({ amount: event.currentTarget.dataset.amount });
  },

  submit() {
    const amount = Number(this.data.amount);
    if (!amount || amount < 1) {
      wx.showToast({ title: "充值金额不能低于1元", icon: "none" });
      return;
    }
    wx.showModal({
      title: "确认充值",
      content: `本次充值 ￥${amount.toFixed(2)}。`,
      confirmText: "确认支付",
      success: (result) => {
        if (!result.confirm) return;
        app.globalData.balance += amount;
        wx.showToast({ title: "充值成功" });
        wx.navigateBack({ fail: () => wx.switchTab({ url: "/pages/mine/mine" }) });
      }
    });
  }
});
