/*
 * 书信集清单
 * 新增一封信：
 *   1. 复制任意一封信件为 letter/YYYY-MM-DD.html（文件名用写信日期）
 *   2. 在下面数组里加一条记录，date 与文件名保持一致
 *   3. theme 可选：red / eve / spring / rose / amber / sage / ink
 */
window.LETTERS = [
  {
    date: "2027-02-06",
    title: "恭贺新春",
    to: "赵女士",
    excerpt: "当新年的钟声敲响，愿你被好运偏爱，被生活善待。恭贺新春，平安喜乐。",
    theme: "spring",
    file: "2027-02-06.html"
  },
  {
    date: "2027-02-05",
    title: "除夕安康",
    to: "赵女士",
    excerpt: "旧岁将辞，新岁将至。愿你有清风入怀，明月相伴，除夕安康，新年大吉。",
    theme: "eve",
    file: "2027-02-05.html"
  },
  {
    date: "2027-01-01",
    title: "新年胜旧年",
    to: "赵女士",
    excerpt: "旧岁将尽，新岁将至。愿你眼里有光，心中有暖，所求皆如愿，所行皆坦途。",
    theme: "amber",
    file: "2027-01-01.html"
  },
  {
    date: "2026-12-31",
    title: "愿你安好",
    to: "赵女士",
    excerpt: "昨日你身体不适，心底多了一份牵挂。只愿你好好休养，等你痊愈，我们再一起聊聊生活、分享快乐。",
    theme: "sage",
    file: "2026-12-31.html"
  },
  {
    date: "2026-12-21",
    title: "很高兴遇见你",
    to: "赵女士",
    excerpt: "原本以为网恋只是随口聊聊，没想到认识你之后，每天都多了一份期待。",
    theme: "red",
    file: "2026-12-21.html"
  }
];
