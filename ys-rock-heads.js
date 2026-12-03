/* ys-rock-heads: redraws the left-menu headings (CATEGORY / BRAND) in Bungee with the stone texture and a black outline.
   Drawn in the browser. If anything fails, the original images stay. The text is aligned to the left edge of the image. */
(function () {
  var rows = "30455685556764822232287234b97a566676679d543131ad 33555876426866546665866879969984469736545651185d 314776465454b9734589846647686645677f4592665568bc 35677105688996944466665694473417954c7d94555566fd 147892258a67686756546697944446697368487854115bad 56856a77a2579a847986456777abac986778675625685587 48832a87565676755765179549a99a76546a856544883676 67322bac776555143137697369e78613766b887756732576 6844399a7564552651167a208be967116663873266844148 4494278665858966556775669c776556777234467449442a 6774384469755666767656558766577634276734a95856a7 9548945677566678655765667767445422274567a7a969a8 736751795484469366567777448732644664445767a65aba 20865697364567716678258892aa66433452453476535a99 669567a20817954986773156835a88734445588653867e78 6342198677301532646564466b86dd45956a85de79745421 4222376546236971105643345dc8ce9bb6ac8bcd8a768223 446661376603855222587344494caa9757a66fde56658666 33458116665767a3634856756ba24f55697fbadd67661458 3444656777667777456645757ffccc369b6c9dec5c663446 7a208ba97638466637aacacbb984338a7684558787656984 756694155336656971a8cbeb91335656658356768bb55133 c7763a556116697bcaa5bab65015356766146576cf968015 a755687a82682569989a9b610369765c6635714876deb369 66566acb33874566679d8b55638558894ad6942a8cba9385 57654bcb72411564365584664bac77656679995930455437 31376aaadd75545245566656999a7577774a984533555537 51166469df35535575566697978665258898575431477645 556779b8dc115559a2238256596754315688544635677888 55666c7acd67654652257456376544873357568514789666 846646556745545565117674476546e78665876535557672 665695556664323665564873213766e967578bb565431872 669794115684336555562aa6611666776547cf9665651668 8256575545335685411535a885677778866476de56655466 745633553515355675546b889566678aa55c8cba55555656 65651aa9e623245245567abac57556656675567715479543 56655abcb766575575569a99a9a223777745566635557565 555559aaad589a29a2239e78665225258891156465431665 55411c469d4665265225be96744447315685545465651555 56755c9b8d6544444447c776597766873355535756655541 657554798656b9c78a9555677669964466696a6477587a87 89a2255765ba5bc4ba7a5566647a7533458587655778bbac 6652243137a9e632767a11564133063444678bb5897cf99a 5444465116bcb72687655545475546675657cf9676476786 8977665567aaadd57538553575654457578476de69c8c967 0568b8bcd8287239a71846736aa981356868655788575593 258aa6fdee866879bfb6eff4567432255523665678544862 348babaddf84664bce85cdc7d27336765581667887568389".split(" ");
  function tileCanvas() {
    var t = document.createElement("canvas"), x, y, sx, sy, q, o, v;
    t.width = t.height = 96;
    var c = t.getContext("2d"), id = c.createImageData(96, 96), d = id.data;
    for (y = 0; y < 96; y++) {
      for (x = 0; x < 96; x++) {
        sy = y < 48 ? y : 95 - y; sx = x < 48 ? x : 95 - x;
        q = parseInt(rows[sy].charAt(sx), 16);
        v = Math.round(72 + q / 15 * 176);
        o = (y * 96 + x) * 4;
        d[o] = d[o + 1] = d[o + 2] = v; d[o + 3] = 255;
      }
    }
    c.putImageData(id, 0, 0);
    var big = document.createElement("canvas");
    big.width = big.height = 288;
    var bx = big.getContext("2d");
    bx.imageSmoothingEnabled = false;
    bx.drawImage(t, 0, 0, 288, 288);
    return big;
  }
  function render(text, w, h, fs, lw, x0, tile) {
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var x = c.getContext("2d");
    x.font = fs + "px Bungee"; x.textAlign = "left"; x.textBaseline = "alphabetic";
    var cy = h / 2 + fs * 0.36;
    x.lineJoin = "miter"; x.miterLimit = 3; x.lineWidth = lw; x.strokeStyle = "#000";
    x.strokeText(text, x0, cy);
    var t = document.createElement("canvas");
    t.width = w; t.height = h;
    var q = t.getContext("2d");
    q.font = x.font; q.textAlign = "left"; q.fillStyle = "#fff"; q.fillText(text, x0, cy);
    q.globalCompositeOperation = "source-in";
    q.fillStyle = q.createPattern(tile, "repeat"); q.fillRect(0, 0, w, h);
    x.drawImage(t, 0, 0);
    return c;
  }
  function leftEdge(c) {
    var w = c.width, h = c.height, d = c.getContext("2d").getImageData(0, 0, w, h).data, x, y;
    for (x = 0; x < w; x++) { for (y = 0; y < h; y++) { if (d[(y * w + x) * 4 + 3] > 8) { return x; } } }
    return 0;
  }
  function draw(img, text, ow, oh, tile) {
    var s = 3, w = ow * s, h = oh * s;
    var pad = Math.round(h * 0.12), lw = Math.round(h * 0.16), fs = h, m;
    var c0 = document.createElement("canvas").getContext("2d");
    c0.font = fs + "px Bungee";
    m = c0.measureText(text).width;
    fs = Math.min(fs * (w - 2 * pad - lw) / m, (h - 2 * pad - lw) / 0.72);
    var c = render(text, w, h, fs, lw, lw, tile);
    var e = leftEdge(c);
    if (e > 0) { c = render(text, w, h, fs, lw, lw - e, tile); }
    img.style.width = ow + "px"; img.style.height = oh + "px";
    img.src = c.toDataURL("image/png");
  }
  function go() {
    try {
      var list = document.querySelectorAll("#side h2 img"), todo = [], i, src, text;
      for (i = 0; i < list.length; i++) {
        src = list[i].getAttribute("src") || "";
        text = src.indexOf("Q1JPQ0sx") > -1 ? "CATEGORY" : (src.indexOf("QlJPQ0sx") > -1 ? "BRAND" : "");
        if (text && list[i].naturalWidth) { todo.push([list[i], text, list[i].naturalWidth, list[i].naturalHeight]); }
      }
      if (!todo.length || !document.fonts) { return; }
      var lk = document.createElement("link"), done = false;
      lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Bungee&display=swap";
      function paint() {
        if (done) { return; }
        done = true;
        try {
          if (!document.fonts.check("40px Bungee")) { return; }
          var tile = tileCanvas(), j;
          for (j = 0; j < todo.length; j++) { draw(todo[j][0], todo[j][1], todo[j][2], todo[j][3], tile); }
        } catch (e) {}
      }
      lk.onload = function () { document.fonts.load("40px Bungee", "CATEGORYBRAND").then(paint, paint); };
      document.head.appendChild(lk);
    } catch (e) {}
  }
  if (document.readyState === "complete") { go(); } else { window.addEventListener("load", go); }
})();
