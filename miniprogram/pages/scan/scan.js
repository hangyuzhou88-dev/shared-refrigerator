const app = getApp();

Page({
  mockScan() {
    const locker = app.globalData.selectedLocker || "08";
    wx.showModal({
      title: "识别成功",
      content: `已识别到 ${locker} 号冰柜。`,
      confirmText: "继续使用",
      success(result) {
        if (!result.confirm) return;
        app.globalData.orders.unshift({
          id: `A${Date.now()}`,
          time: "刚刚",
          title: `八号柜A柜${locker}号`,
          amount: 3,
          status: "active"
        });
        wx.showToast({ title: "开柜成功" });
        wx.navigateTo({ url: "/pages/orders/orders?filter=active" });
      }
    });
  },

  manualInput() {
    wx.showModal({
      title: "手动输入编号",
      content: "演示原型已识别到 08 号冰柜。",
      confirmText: "继续",
      success(result) {
        if (result.confirm) wx.navigateTo({ url: "/pages/mode/mode?step=1" });
      }
    });
  }
});
