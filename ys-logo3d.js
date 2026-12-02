/* ys-logo-3d: the YAMA logo becomes a thick 3D slab (16 stacked copies, slightly darker toward the back) with a full-colour back plate, and keeps rotating around the vertical axis.
   Set window.YS_LOGO3D_SEL before loading to choose the logo image (default: the PC header logo). */
(function () {
  var sel = window.YS_LOGO3D_SEL || '#header .txt_24 img';
  var st = document.createElement('style');
  st.textContent =
    '.ys-3d{display:inline-block;perspective:700px;vertical-align:top;line-height:0;}' +
    '.ys-3d-in{display:inline-block;position:relative;line-height:0;transform-style:preserve-3d;transform-origin:50% 50% -8px;animation:ys-3d-spin 8s linear infinite;}' +
    '.ys-3d-in img.ys-3d-l{position:absolute!important;left:0;top:0;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;pointer-events:none;}' +
    '@keyframes ys-3d-spin{from{transform:rotateY(0deg);}to{transform:rotateY(360deg);}}' +
    '@media (prefers-reduced-motion:reduce){.ys-3d-in{animation:none;}}';
  document.head.appendChild(st);
  function build() {
    var img = document.querySelector(sel);
    if (!img || img.getAttribute('data-ys3d') || !img.offsetWidth) { return; }
    img.setAttribute('data-ys3d', '1');
    var wrap = document.createElement('span'), spin = document.createElement('span'), i, c;
    wrap.className = 'ys-3d'; spin.className = 'ys-3d-in';
    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(spin);
    spin.appendChild(img);
    for (i = 1; i <= 16; i++) {
      c = img.cloneNode(false);
      c.removeAttribute('data-ys3d');
      c.className = 'ys-3d-l';
      c.setAttribute('aria-hidden', 'true');
      c.style.transform = 'translateZ(' + (-i) + 'px)';
      c.style.filter = 'brightness(' + (0.9 - i * 0.008).toFixed(3) + ')';
      spin.appendChild(c);
    }
    /* back plate: same colours as the front, turned around so it reads the right way round from behind */
    c = img.cloneNode(false);
    c.removeAttribute('data-ys3d');
    c.className = 'ys-3d-l';
    c.setAttribute('aria-hidden', 'true');
    c.style.transform = 'translateZ(-17px) rotateY(180deg)';
    spin.appendChild(c);
  }
  if (document.readyState === 'complete') { build(); } else { window.addEventListener('load', build); }
})();
