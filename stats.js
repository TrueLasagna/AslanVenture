// Fills in "N visitors · last 30 days" under each app icon.
// If stats aren't available, the line simply stays hidden.
(function () {
  var fmt = new Intl.NumberFormat("en-US");

  fetch("/api/stats")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || !data.sites) return;
      document.querySelectorAll("[data-stats]").forEach(function (el) {
        var s = data.sites[el.getAttribute("data-stats")];
        if (!s) return;
        el.innerHTML = "";
        [[s.visitors, "visitors"], [s.pageviews, "page views"]].forEach(function (row) {
          var line = document.createElement("span");
          var num = document.createElement("strong");
          num.textContent = fmt.format(row[0]);
          line.appendChild(num);
          line.appendChild(document.createTextNode(" " + row[1]));
          el.appendChild(line);
        });
        el.hidden = false;
        var note = document.querySelector(".stats-note");
        if (note) { note.textContent = "Traffic over the last " + data.days + " days"; note.hidden = false; }
      });
    })
    .catch(function () {});
})();
