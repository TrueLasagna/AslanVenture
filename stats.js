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
        el.textContent = fmt.format(s.visitors) + " visitors · " + data.days + "d";
        el.title = fmt.format(s.pageviews) + " page views in the last " + data.days + " days";
        el.hidden = false;
      });
    })
    .catch(function () {});
})();
