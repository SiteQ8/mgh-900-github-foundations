/* What a student ticks or writes stays in this browser. */
(function () {
  var KEY = "mgh900", saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
  document.querySelectorAll("[data-k]").forEach(function (field) {
    var name = field.dataset.k, box = field.type === "checkbox";
    if (box) field.checked = !!saved[name]; else field.value = saved[name] || "";
    field.addEventListener("input", function () {
      saved[name] = box ? field.checked : field.value;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    });
  });
  var print = document.getElementById("print");
  if (print) print.addEventListener("click", function () { window.print(); });
})();
