App({
  globalData: {
    balance: 0,
    selectedLocker: "",
    selectedDuration: "",
    odorEnabled: false,
    orders: [
      { id: "A2024052501", time: "2024-05-25 21:44:25", title: "八号柜A柜02号", amount: 3, status: "pending" },
      { id: "A2024052402", time: "2024-05-24 11:11:11", title: "八号柜C柜03号", amount: 3, status: "active" },
      { id: "A2024052321", time: "2024-05-23 17:41:00", title: "八号柜C柜07号", amount: 0, status: "done" },
      { id: "A2024051917", time: "2024-05-19 21:17:11", title: "八号柜A柜05号", amount: 3, status: "service" },
      { id: "A2024051809", time: "2024-05-18 11:12:21", title: "八号柜A柜06号", amount: 3, status: "done" }
    ],
    lockers: [
      { id: "01", status: "available" },
      { id: "02", status: "available" },
      { id: "03", status: "used" },
      { id: "04", status: "disabled" },
      { id: "05", status: "available" },
      { id: "06", status: "used" },
      { id: "07", status: "available" },
      { id: "08", status: "available" },
      { id: "09", status: "available" },
      { id: "10", status: "available" },
      { id: "11", status: "disabled" },
      { id: "12", status: "available" }
    ],
    frozenLockers: [
      { id: "10", status: "available" },
      { id: "11", status: "used" }
    ]
  }
});
