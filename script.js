// すべてのセクションと目次リンクを取得
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".sidebar a");

// 現在のスクロール位置に応じて目次リンクをハイライト
function activateLink() {
  let index = sections.length;

  // 下から順に判定（上からスクロールしても正しくハイライト）
  while (--index && window.scrollY + 100 < sections[index].offsetTop) {}

  // すべてのリンクから active を削除
  navLinks.forEach((link) => link.classList.remove("active"));

  // 現在の章のリンクに active を付与
  navLinks[index].classList.add("active");
}

// スクロール時とロード時にチェック
window.addEventListener("scroll", activateLink);
window.addEventListener("load", activateLink);
