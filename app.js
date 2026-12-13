const portfolioData = {
  snapshotDate: "2026-12-13",
  totalCommits: 29,
  projects: 3,
  months: [
    { label: "2026.10", commits: 9 },
    { label: "2026.11", commits: 12 },
    { label: "2026.12", commits: 8 },
  ],
  recent: [
    { date: "2026.12.13", project: "CPP-JOURNEY", title: "整理并提交 56 道 C++ 参考题解" },
    { date: "2026.12.11", project: "DRONE DELIVERY", title: "加入双人合作无人机飞行原型" },
    { date: "2026.12.10", project: "DRONE DELIVERY", title: "初始化双人游戏工程" },
    { date: "2026.12.10", project: "MATCHHUB", title: "记录大厅演示最终验证" },
    { date: "2026.12.08", project: "MATCHHUB", title: "完善双人大厅与取消后重连流程" },
    { date: "2026.12.07", project: "MATCHHUB", title: "完成本地双人大厅演示" },
    { date: "2026.12.05", project: "MATCHHUB", title: "增加 64 客户端并发联调" },
    { date: "2026.11.28", project: "CPP-JOURNEY", title: "补齐并测试当前 C 练习" },
    { date: "2026.11.28", project: "MATCHHUB", title: "加入匹配双方确认机制" },
    { date: "2026.11.19", project: "MATCHHUB", title: "添加本地浏览器大厅界面" },
    { date: "2026.11.13", project: "MATCHHUB", title: "增加心跳和断线清理" },
  ],
};

const $ = (selector, root = document) => root.querySelector(selector);

function renderStats() {
  document.querySelectorAll('[data-stat="commits"]').forEach((node) => {
    node.textContent = String(portfolioData.totalCommits).padStart(2, "0");
  });
  document.querySelectorAll('[data-stat="projects"]').forEach((node) => {
    node.textContent = String(portfolioData.projects).padStart(2, "0");
  });
  document.querySelectorAll('[data-stat="months"]').forEach((node) => {
    node.textContent = String(portfolioData.months.length).padStart(2, "0");
  });
  const lastDate = portfolioData.snapshotDate.replaceAll("-", ".");
  document.querySelectorAll('[data-stat="updated"]').forEach((node) => {
    node.textContent = lastDate;
  });
  const firstMonth = portfolioData.months[0].label.replace(".", ".");
  const lastMonth = portfolioData.months.at(-1).label;
  document.querySelectorAll('[data-stat="period"]').forEach((node) => {
    node.textContent = `${firstMonth} — ${lastMonth}`;
  });
}

function renderChart() {
  const chart = $("#commit-chart");
  if (!chart) return;
  const max = Math.max(...portfolioData.months.map((month) => month.commits));
  chart.innerHTML = portfolioData.months.map((month) => {
    const height = Math.max(8, Math.round((month.commits / max) * 100));
    return `<div class="chart-column" aria-label="${month.label}，${month.commits} 次提交">
      <span class="chart-value">${month.commits}</span>
      <div class="chart-bar" style="height:${height}%" aria-hidden="true"></div>
      <span class="chart-month">${month.label}</span>
    </div>`;
  }).join("");
  chart.setAttribute("aria-label", portfolioData.months.map((month) => `${month.label} ${month.commits} 次`).join("；"));
}

function renderTimeline() {
  const timeline = $("#activity-timeline");
  if (!timeline) return;
  timeline.innerHTML = portfolioData.recent.map((item) => `<article class="timeline-item">
    <time class="timeline-date" datetime="${item.date.replaceAll(".", "-")}">${item.date}</time>
    <p class="timeline-title">${item.title}</p>
    <span class="timeline-project">${item.project}</span>
  </article>`).join("");
}

renderStats();
renderChart();
renderTimeline();
