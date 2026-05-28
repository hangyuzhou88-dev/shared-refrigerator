const app = getApp();

Page({
  data: {
    filter: "all",
    visibleOrders: [],
    tabs: [
      { label: "全部", value: "all" },
      { label: "待支付", value: "pending" },
      { label: "进行中", value: "active" },
      { label: "已完成", value: "done" },
      { label: "售后", value: "service" }
    ],
    statusMap: {
      pending: { label: "待支付", action: "去支付", solid: true },
      active: { label: "进行中", action: "结束使用", solid: true },
      done: { label: "已完成", action: "售后", solid: false },
      service: { label: "售后处理中", action: "查看进度", solid: false }
    }
  },

  onLoad(options) {
    this.setData({ filter: options.filter || "all" });
  },

  onShow() {
    this.refresh();
  },

  setFilter(event) {
    this.setData({ filter: event.currentTarget.dataset.filter }, () => this.refresh());
  },

  refresh() {
    const orders = app.globalData.orders;
    const visibleOrders = this.data.filter === "all" ? orders : orders.filter((order) => order.status === this.data.filter);
    this.setData({ visibleOrders });
  },

  handleAction(event) {
    const id = event.currentTarget.dataset.id;
    const order = app.globalData.orders.find((item) => item.id === id);
    if (!order) return;

    if (order.status === "pending") {
      wx.showModal({
        title: "确认支付",
        content: `本次需支付 ￥${Number(order.amount).toFixed(2)}。`,
        confirmText: "确认支付",
        success: (result) => {
          if (result.confirm) wx.showToast({ title: "支付成功" });
        }
      });
      return;
    }

    if (order.status === "active") {
      wx.showModal({
        title: "确认结束使用",
        content: "请确认已取走物品并关闭柜门。",
        confirmText: "确认结束",
        success: (result) => {
          if (!result.confirm) return;
          order.status = "done";
          wx.showToast({ title: "订单已完成" });
          this.refresh();
        }
      });
      return;
    }

    if (order.status === "service") {
      wx.showToast({ title: "售后正在处理中", icon: "none" });
      return;
    }

    wx.showModal({
      title: "申请售后",
      content: "是否针对该订单提交售后申请？",
      confirmText: "提交",
      success: (result) => {
        if (!result.confirm) return;
        order.status = "service";
        wx.showToast({ title: "售后申请已提交" });
        this.refresh();
      }
    });
  },

  goHome() {
    wx.switchTab({ url: "/pages/home/home" });
  }
});
