const state = {
  page: "home",
  stack: ["home"],
  balance: 0,
  selectedLocker: "",
  selectedDuration: "",
  odor: false,
  currentMode: "store",
  orderFilter: "all",
  orders: [
    { id: "A2024052501", time: "2024-05-25 21:44:25", title: "八号柜A柜02号", amount: 3, status: "pending" },
    { id: "A2024052402", time: "2024-05-24 11:11:11", title: "八号柜C柜03号", amount: 3, status: "active" },
    { id: "A2024052321", time: "2024-05-23 17:41:00", title: "八号柜C柜07号", amount: 0, status: "done" },
    { id: "A2024051917", time: "2024-05-19 21:17:11", title: "八号柜A柜05号", amount: 3, status: "service" },
    { id: "A2024051809", time: "2024-05-18 11:12:21", title: "八号柜A柜06号", amount: 3, status: "done" }
  ]
};

const pages = [...document.querySelectorAll(".screen")];
const tabbar = document.querySelector(".tabbar");
const toastEl = document.getElementById("toast");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalActions = document.getElementById("modalActions");

const lockerData = [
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
];

const frozenData = [
  { id: "10", status: "available" },
  { id: "11", status: "used" }
];

function go(page, options = {}) {
  const target = document.getElementById(page);
  if (!target) return;
  state.page = page;
  if (!options.replace && state.stack[state.stack.length - 1] !== page) state.stack.push(page);
  pages.forEach((screen) => screen.classList.toggle("active", screen.id === page));
  syncTabbar();
  if (page === "orders") {
    if (options.filter) state.orderFilter = options.filter;
    renderOrders();
  }
}

function back() {
  if (state.stack.length <= 1) {
    go("home", { replace: true });
    return;
  }
  state.stack.pop();
  go(state.stack[state.stack.length - 1], { replace: true });
}

function syncTabbar() {
  const show = ["home", "mine"].includes(state.page);
  tabbar.style.display = show ? "grid" : "none";
  document.querySelectorAll(".tabbar .tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.goto === state.page);
  });
}

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastEl.timer);
  toastEl.timer = setTimeout(() => toastEl.classList.remove("show"), 2100);
}

function showModal({ title, body, actions }) {
  modalTitle.textContent = title;
  modalBody.textContent = body;
  modalActions.innerHTML = "";
  actions.forEach((action) => {
    const btn = document.createElement("button");
    btn.textContent = action.label;
    btn.className = action.primary ? "primary-action" : "";
    btn.addEventListener("click", () => {
      modal.classList.remove("show");
      if (action.onClick) action.onClick();
    });
    modalActions.appendChild(btn);
  });
  modal.classList.add("show");
}

function renderLockerGrid(el, data, compact = false) {
  el.innerHTML = "";
  data.forEach((locker) => {
    const btn = document.createElement("button");
    btn.className = `locker ${locker.status}`;
    btn.classList.toggle("selected", state.selectedLocker === locker.id);
    btn.innerHTML = `<i>${locker.status === "used" ? "▣" : locker.status === "disabled" ? "⊘" : "⌛"}</i><span>${compact ? locker.id : `${locker.id}柜`}</span>`;
    btn.addEventListener("click", () => selectLocker(locker));
    el.appendChild(btn);
  });
}

function selectLocker(locker) {
  if (locker.status !== "available") {
    showModal({
      title: "无法选择",
      body: "该柜门当前不可用，请选择其他柜门。",
      actions: [{ label: "知道了", primary: true }]
    });
    return;
  }
  state.selectedLocker = state.selectedLocker === locker.id ? "" : locker.id;
  updateLockerViews();
}

function updateLockerViews() {
  renderLockerGrid(document.getElementById("homeLockers"), lockerData, true);
  renderLockerGrid(document.getElementById("freshGrid"), lockerData.slice(0, 9));
  renderLockerGrid(document.getElementById("frozenGrid"), frozenData);
  document.getElementById("selectedText").textContent = state.selectedLocker
    ? `您已选择冰柜区${state.selectedLocker}柜`
    : "请选择可用柜门";
  document.getElementById("areaConfirm").disabled = !state.selectedLocker;
}

function updateBalance() {
  const value = state.balance.toFixed(2);
  document.getElementById("balanceText").textContent = value;
  document.getElementById("mineBalance").textContent = value;
}

function setDuration(value) {
  state.selectedDuration = value;
  document.querySelectorAll(".duration-grid button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.duration === value);
  });
  document.getElementById("customDuration").value = "";
}

function renderOrders() {
  const list = document.getElementById("orderList");
  const tabs = document.querySelectorAll("#orderTabs button");
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.filter === state.orderFilter));
  const orders = state.orderFilter === "all" ? state.orders : state.orders.filter((order) => order.status === state.orderFilter);
  if (!orders.length) {
    list.innerHTML = `<div class="empty">暂无相关订单</div>`;
    return;
  }
  list.innerHTML = "";
  orders.forEach((order) => {
    const card = document.createElement("article");
    card.className = "order-card";
    const meta = orderMeta(order.status);
    card.innerHTML = `
      <header><time>${order.time}</time><span class="order-status">${meta.label}</span></header>
      <h2>${order.title}</h2>
      <footer><strong>￥${order.amount.toFixed(2)}</strong><button class="${meta.solid ? "solid" : ""}">${meta.action}</button></footer>
    `;
    card.querySelector("button").addEventListener("click", () => handleOrderAction(order));
    card.addEventListener("click", (event) => {
      if (event.target.tagName !== "BUTTON") toast(`订单 ${order.id}：${order.title}`);
    });
    list.appendChild(card);
  });
}

function orderMeta(status) {
  return {
    pending: { label: "待支付", action: "去支付", solid: true },
    active: { label: "进行中", action: "结束使用", solid: true },
    done: { label: "已完成", action: "售后" },
    service: { label: "售后处理中", action: "查看进度" }
  }[status];
}

function handleOrderAction(order) {
  if (order.status === "pending") {
    showModal({
      title: "确认支付",
      body: `本次需支付 ￥${order.amount.toFixed(2)}。`,
      actions: [
        { label: "取消" },
        { label: "确认支付", primary: true, onClick: () => toast("支付成功") }
      ]
    });
  } else if (order.status === "active") {
    showModal({
      title: "确认结束使用",
      body: "请确认已取走物品并关闭柜门。",
      actions: [
        { label: "取消" },
        {
          label: "确认结束",
          primary: true,
          onClick: () => {
            order.status = "done";
            renderOrders();
            toast("订单已完成");
          }
        }
      ]
    });
  } else if (order.status === "service") {
    toast("售后正在处理中，请留意通知");
  } else {
    showModal({
      title: "申请售后",
      body: "是否针对该订单提交售后申请？",
      actions: [
        { label: "取消" },
        {
          label: "提交",
          primary: true,
          onClick: () => {
            order.status = "service";
            renderOrders();
            toast("售后申请已提交");
          }
        }
      ]
    });
  }
}

document.body.addEventListener("click", (event) => {
  const goto = event.target.closest("[data-goto]");
  if (goto) {
    const filter = goto.dataset.tab;
    go(goto.dataset.goto, filter ? { filter } : {});
    return;
  }
  if (event.target.closest("[data-back]")) {
    back();
    return;
  }
  const action = event.target.closest("[data-action]");
  if (action?.dataset.action === "toast") toast(action.dataset.toast);
  if (action?.dataset.action === "modal" && action.dataset.modal === "manual") {
    showModal({
      title: "手动输入编号",
      body: "演示原型已识别到 08 号冰柜。",
      actions: [{ label: "继续", primary: true, onClick: () => go("mode1") }]
    });
  }
});

document.querySelectorAll("[data-amount]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-amount]").forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("amountInput").value = btn.dataset.amount;
  });
});

document.getElementById("rechargeNext").addEventListener("click", () => {
  const amount = Number(document.getElementById("amountInput").value);
  if (!amount || amount < 1) {
    toast("充值金额不能低于 1 元");
    return;
  }
  showModal({
    title: "确认充值",
    body: `本次充值 ￥${amount.toFixed(2)}。`,
    actions: [
      { label: "取消" },
      {
        label: "确认支付",
        primary: true,
        onClick: () => {
          state.balance += amount;
          updateBalance();
          toast("充值成功，余额已更新");
          go("mine");
        }
      }
    ]
  });
});

document.querySelectorAll(".mode-card[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.currentMode = btn.dataset.mode;
    document.querySelectorAll(".mode-card[data-mode]").forEach((item) => item.classList.toggle("selected", item === btn));
  });
});

document.getElementById("modeOneConfirm").addEventListener("click", () => {
  if (state.currentMode === "store") {
    go("mode2");
    return;
  }
  const phone = document.getElementById("phoneInput").value.trim();
  const code = document.getElementById("codeInput").value.trim();
  if (!/^1\d{10}$/.test(phone)) {
    toast("请输入正确的手机号");
    return;
  }
  if (!code) {
    toast("请输入取件码");
    return;
  }
  go("scan");
});

document.querySelectorAll("[data-duration]").forEach((btn) => {
  btn.addEventListener("click", () => setDuration(btn.dataset.duration));
});

document.getElementById("customDuration").addEventListener("input", (event) => {
  state.selectedDuration = event.target.value.trim();
  document.querySelectorAll(".duration-grid button").forEach((btn) => btn.classList.remove("active"));
});

document.getElementById("odorBtn").addEventListener("click", () => {
  state.odor = !state.odor;
  document.getElementById("odorBtn").classList.toggle("active", state.odor);
});

document.getElementById("modeTwoConfirm").addEventListener("click", () => {
  if (!state.selectedDuration) {
    toast("请选择使用时长");
    return;
  }
  if (Number(state.selectedDuration) > 24) {
    toast("单次使用时长不能超过 24 小时");
    return;
  }
  if (state.balance <= 0) {
    showModal({
      title: "余额不足",
      body: "当前余额不足，请充值后继续使用。",
      actions: [
        { label: "取消" },
        { label: "去充值", primary: true, onClick: () => go("recharge") }
      ]
    });
    return;
  }
  go("scan");
});

document.getElementById("areaConfirm").addEventListener("click", () => {
  if (!state.selectedLocker) {
    toast("请选择柜门");
    return;
  }
  go("mode1");
});

document.getElementById("mockScan").addEventListener("click", () => {
  showModal({
    title: "识别成功",
    body: `已识别到 ${state.selectedLocker || "08"} 号冰柜。`,
    actions: [
      {
        label: "继续使用",
        primary: true,
        onClick: () => {
          state.orders.unshift({
            id: `A${Date.now()}`,
            time: "刚刚",
            title: `八号柜A柜${state.selectedLocker || "08"}号`,
            amount: 3,
            status: "active"
          });
          toast("开柜成功，订单已生成");
          go("orders", { filter: "active" });
        }
      }
    ]
  });
});

document.querySelectorAll("#orderTabs button").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.orderFilter = btn.dataset.filter;
    renderOrders();
  });
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.remove("show");
});

updateLockerViews();
updateBalance();
renderOrders();
syncTabbar();
