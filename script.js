document.addEventListener("DOMContentLoaded", function () {
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  // បង្ហាញ ឬលាក់ប៊ូតុង Scroll ឡើងលើ ពេលអូសចុះក្រោម
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });

  // មុខងាររំកិលឡើងលើវិញយ៉ាងស្រទន់ (Smooth Scroll to Top)
  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});
