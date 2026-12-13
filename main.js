(function () {
  var grid = document.getElementById("projects");
  var labels = { live: "Live", wip: "In progress", archived: "Archived" };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  (window.PROJECTS || []).forEach(function (p) {
    var card = el(p.url ? "a" : "div", "card");
    if (p.url) { card.href = p.url; card.target = "_blank"; card.rel = "noopener"; }

    var top = el("div", "card-top");
    top.appendChild(el("h3", "", p.name));
    if (p.status) top.appendChild(el("span", "status " + p.status, labels[p.status] || p.status));
    card.appendChild(top);

    card.appendChild(el("p", "", p.description));

    if (p.tags && p.tags.length) {
      var tags = el("ul", "tags");
      p.tags.forEach(function (t) { tags.appendChild(el("li", "", t)); });
      card.appendChild(tags);
    }
    if (p.url) card.appendChild(el("span", "visit", "Visit →"));
    grid.appendChild(card);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
