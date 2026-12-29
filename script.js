/* ==========================================================================
   岸芷汀兰 · 交互脚本
   ========================================================================== */

(function () {
  "use strict";

  // 回到顶部按钮
  var backTop = document.getElementById("backTop");
  var header = document.querySelector(".site-header");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (backTop) {
      backTop.classList.toggle("show", y > 520);
    }

    if (header) {
      header.classList.toggle("scrolled", y > 8);
    }
  }

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 入场动画
  var revealEls = Array.prototype.slice.call(
    document.querySelectorAll(".reveal")
  );

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
