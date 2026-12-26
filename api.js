/* الاتصال بالجدول: يرجع الرد، أو null عند انقطاع الاتصال */
function api(o, cb) {
  var x = new XMLHttpRequest(), fin = false;
  function end(r) { if (!fin) { fin = true; cb(r); } }
  try {
    x.open("POST", CONFIG.api); x.timeout = 25000;
    x.setRequestHeader("Content-Type", "text/plain;charset=utf-8");
    x.onload = function () { var r = null; try { r = JSON.parse(x.responseText); } catch (e) {} end(r); };
    x.onerror = x.ontimeout = function () { end(null); };
    x.send(JSON.stringify(o));
  } catch (e) { end(null); }
}
