// Marks the current page in the navigation and fills in the footer year.
(function () {
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (link) {
    if (link.getAttribute("href") === page) link.setAttribute("aria-current", "page");
  });
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
