var LABELS = {"name":"الاسم","price":"السعر","unit":"الوحدة","description":"الوصف"};
var ROLES = {"name":"name","price":"price","unit":"unit","description":"description"};
var FIELDS = ["name","price","unit","description"];
fetch(window.MONGA_DB_URL + "/" + window.MONGA_TABLE)
  .then(function (r) { return r.json(); })
  .then(function (d) {
    var box = document.getElementById("monga-grid");
    if (!box) return;
    var arr = d.data || d.items || [];
    if (!arr.length) { box.innerHTML = "<p style=\"color:#767676;font-size:13px\">مفيش بيانات لسه.</p>"; return; }
    var used = {};
    box.innerHTML = arr.map(function (it) {
      var nameKey = ROLES.name || FIELDS[0];
      var priceKey = ROLES.price || "";
      var unitKey = ROLES.unit || "";
      var descKey = ROLES.description || "";
      var skip = {}; skip[nameKey]=1; skip[priceKey]=1; skip[unitKey]=1; skip[descKey]=1;
      var rest = FIELDS.filter(function (f) { return !skip[f]; }).map(function (f) {
        var v = it[f]; if (v === null || v === undefined || v === "") return "";
        return "<div style=\"display:flex;justify-content:space-between;gap:8px;font-size:13px\"><span style=\"color:var(--muted,#767676)\">" + (LABELS[f] || f) + "</span><span style=\"font-weight:600\">" + String(v) + "</span></div>";
      }).join("");
      var priceHtml = "";
      if (priceKey && it[priceKey] !== undefined && it[priceKey] !== null) {
        priceHtml = "<div style=\"font-weight:700;font-size:15px;color:var(--accent,#1a56db)\">" + String(it[priceKey]) + (unitKey && it[unitKey] ? " " + String(it[unitKey]) : "") + "</div>";
      }
      var descHtml = (descKey && it[descKey]) ? "<p style=\"margin:0;font-size:13px;color:var(--muted,#767676)\">" + String(it[descKey]) + "</p>" : "";
      return "<article style=\"background:var(--surface,#fff);border:1px solid var(--line,#e7e7e7);border-radius:16px;padding:16px;display:grid;gap:8px\">" +
        "<h3 style=\"margin:0;font-size:16px\">" + String(it[nameKey] || "") + "</h3>" + descHtml + priceHtml + rest + "</article>";
    }).join("");
  })
  .catch(function (e) { var b = document.getElementById("monga-grid"); if (b) b.innerHTML = "<p style=\"color:#b42318;font-size:13px\">مش قادر يجيب البيانات: " + e.message + "</p>"; });
