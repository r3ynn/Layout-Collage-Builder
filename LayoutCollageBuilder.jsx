//@target photoshop
/*
  Layout & Collage Builder v3.0  (Photoshop)
  Çalıştırma: Dosya > Komut Dosyaları > Gözat... ile bu dosyayı seçin.
  Ölçüler 1080 px kısa kenara göredir; büyük tuvallerde kendiliğinden ölçeklenir.
*/
var LCB = {
    VERSION: "3.0",
    KEY: "LayoutCollageBuilder_settings_v2",
    IMG: /\.(jpe?g|png|tiff?|psd|psb|webp|heic|heif|avif|bmp|gif)$/i,
    job: null
};

/* ---------- Şablonlar ----------
   Kare: "x,y,w,h" + isteğe bağlı ",sü,sağü,sağa,sola" köşe oranı (0..1)
   "@açı" kareyi döndürür, "#şekil" özel şekil (hex, dia, up, dn, slant) */
LCB.T = [];
function LCB_t(name, cells, rot, stretch) {
    LCB.T.push({ name: name, cells: cells, rot: rot || 0, stretch: !!stretch, dyn: null });
}
function LCB_d(name, dyn) {
    LCB.T.push({ name: name, cells: "", rot: 0, stretch: true, dyn: dyn });
}
LCB_t("Yonca", "0,.7,1,1.05,1,0,0,0;0,1.75,1,1.05,0,0,0,1;1,0,1,1.17,0,1,0,0;1,1.17,1,1.16;1,2.33,1,1.17,0,0,0,1;2,.7,1,1.05,0,1,0,0;2,1.75,1,1.05,0,0,1,0");
LCB_t("Kapsül çiçek", "0,.75,1,1,1,0,0,0;0,1.75,1,1,0,0,0,1;1,0,1,1.17,.5,.5,0,0;1,1.17,1,1.16;1,2.33,1,1.17,0,0,.5,.5;2,.75,1,1,0,1,0,0;2,1.75,1,1,0,0,1,0");
LCB_t("Basamaklı kareler", "0,0,1,1;0,1,1,1;0,2,1,1;1,.5,1,1;1,1.5,1,1;2,0,1,1;2,1,1,1;2,2,1,1");
LCB_t("Kaydırmalı duvar", "0,0,1,1;0,1,1,.8;0,1.8,1,1.2;0,3,1,1;1,0,1,.5;1,.5,1,1;1,1.5,1,1;1,2.5,1,.8;1,3.3,1,.7");
LCB_t("Elmas mozaik", "0,0,1,1;1,0,1,1;0,1,1,1;1,1,1,1;0,-1,1,1;2,0,1,1;1,2,1,1;-1,1,1,1", 45);
LCB_t("Yaprak yığını", "0,0,1.5,1.1,.5,0,.5,0@-8;.2,1.05,1.5,1.1,0,.5,0,.5@6;0,2.1,1.5,1.1,.5,0,.5,0@-7;.2,3.15,1.5,1.1,0,.5,0,.5@6");
LCB_t("Üç kemer", "0,.4,1,2.4,.5,.5,0,0;1,0,1,2.8,.5,.5,0,0;2,.4,1,2.4,.5,.5,0,0");
LCB_t("Kemerli pencere", "0,0,1,1,1,0,0,0;1,0,1,1,0,1,0,0;0,1,1,1;1,1,1,1;0,2,1,.7;1,2,1,.7");
LCB_t("Bal peteği", "0,0,1,1.1547#hex;1,0,1,1.1547#hex;-.5,.866,1,1.1547#hex;.5,.866,1,1.1547#hex;1.5,.866,1,1.1547#hex;0,1.732,1,1.1547#hex;1,1.732,1,1.1547#hex");
LCB_t("Kalp", "0,.5,.5,1,1,0,0,1;.5,0,1,.5,1,1,0,0;.5,.5,.5,.5;1,.5,.5,.5;.5,1,.5,.5;1,1,.5,.5", 45);
LCB_t("Eğik şeritler", "0,0,1,3#slant;.7,0,1,3#slant;1.4,0,1,3#slant;2.1,0,1,3#slant");
LCB_t("Dağınık kartlar", "0,0,1.3,1.5@-7;1.35,.15,1.3,1.5@5;.05,1.65,1.3,1.5@4;1.4,1.75,1.3,1.5@-6");
LCB_t("Bauhaus", "0,0,1,1,1,0,0,0;1,0,1,1,0,0,1,0;2,0,1,1,.5,.5,.5,.5;0,1,1,1,0,1,0,0;1,1,1,1;2,1,1,1,0,0,0,1;0,2,1,1,.5,.5,.5,.5;1,2,1,1,1,0,0,0;2,2,1,1,0,0,1,0");
LCB_t("Dörde bölünmüş daire", "0,0,1,1,1,0,0,0;1,0,1,1,0,1,0,0;0,1,1,1,0,0,0,1;1,1,1,1,0,0,1,0");
LCB_t("Rüzgâr gülü", "0,0,1,2;1,0,2,1;2,1,1,2;0,2,2,1;1,1,1,1", 0, true);
LCB_t("Bento", "0,0,2,2;2,0,1,1;2,1,1,1;0,2,1,1;1,2,2,1", 0, true);
LCB_t("Bento büyük", "0,0,1,1;1,0,2,1;0,1,1,2;1,1,1,1;2,1,1,2;1,2,1,1;0,3,2,1;2,3,1,1", 0, true);
LCB_t("Dalga kapsüller", "0,.6,1,2.4,.5,.5,.5,.5;1,0,1,2.4,.5,.5,.5,.5;2,.6,1,2.4,.5,.5,.5,.5;3,0,1,2.4,.5,.5,.5,.5");
LCB_t("Merdiven kemer", "0,1.5,1,1.5,1,0,0,0;1,.75,1,1.12,1,0,0,0;1,1.87,1,1.13;2,0,1,1,1,0,0,0;2,1,1,1;2,2,1,1");
LCB_t("Dört yaprak", "0,0,1,1,1,1,0,1;1,0,1,1,1,1,1,0;0,1,1,1,1,0,1,1;1,1,1,1,0,1,1,1");
LCB_t("Üçgen mozaik", "0,0,1,.866#up;.5,0,1,.866#dn;1,0,1,.866#up;1.5,0,1,.866#dn;0,.866,1,.866#dn;.5,.866,1,.866#up;1,.866,1,.866#dn;1.5,.866,1,.866#up");
LCB_t("Elmas dizisi", "1,0,1,1#dia;.5,.5,1,1#dia;1.5,.5,1,1#dia;0,1,1,1#dia;1,1,1,1#dia;2,1,1,1#dia;.5,1.5,1,1#dia;1.5,1.5,1,1#dia;1,2,1,1#dia");
LCB_t("Çapraz kapsüller", "0,.7,3,.7,.5,.5,.5,.5;.4,0,2.4,.7,.5,.5,.5,.5;.2,1.4,2.6,.7,.5,.5,.5,.5;.7,2.1,1.7,.7,.5,.5,.5,.5", -45);
LCB_t("Daire takımı", "0,0,2,2,.5,.5,.5,.5;2,.1,1,1,.5,.5,.5,.5;1.85,1.1,1.3,1.3,.5,.5,.5,.5;.1,2.05,1.1,1.1,.5,.5,.5,.5;1.2,2.2,.75,.75,.5,.5,.5,.5");
LCB_t("Yarım ay sütunlar", "0,.3,2,1,.5,.5,0,0;0,1.3,2,1,0,0,.5,.5;2,0,1,1.3;2,1.3,1,1.3;3,.3,2,1,.5,.5,0,0;3,1.3,2,1,0,0,.5,.5");
LCB_t("Yaprak ızgara", "0,0,1,1,1,0,1,0;1,0,1,1,0,1,0,1;2,0,1,1,1,0,1,0;0,1,1,1,0,1,0,1;1,1,1,1,1,0,1,0;2,1,1,1,0,1,0,1;0,2,1,1,1,0,1,0;1,2,1,1,0,1,0,1;2,2,1,1,1,0,1,0");
LCB_t("Madalyon", "0,0,1,1,1,0,0,0;1,0,1,1;2,0,1,1,0,1,0,0;0,1,1,1;1,1,1,1,.5,.5,.5,.5;2,1,1,1;0,2,1,1,0,0,0,1;1,2,1,1;2,2,1,1,0,0,1,0");
LCB_t("Artı", "1,0,1,1;0,1,1,1;1,1,1,1;2,1,1,1;1,2,1,1");
LCB_t("Triptik", "0,0,1,2.6;1,0,1,2.6;2,0,1,2.6");
LCB_t("Hero + galeri", "0,0,4,3;0,3,1,1.2;1,3,1,1.2;2,3,1,1.2;3,3,1,1.2", 0, true);
LCB_t("Z akışı", "0,0,2,1,0,.5,0,0;2,0,1,1,.5,0,0,0;0,1,1,1,0,0,.5,0;1,1,2,1;0,2,2,1,0,0,0,.5;2,2,1,1,0,0,.5,0");
LCB_t("Göz", "0,0,1.4,1,1,0,0,0;1.4,0,1.4,1,0,1,0,0;0,1,1.4,1,0,0,0,1;1.4,1,1.4,1,0,0,1,0;.2,-1,1.2,.95;1.4,-1,1.2,.95;.2,2.05,1.2,.95;1.4,2.05,1.2,.95");

/* ---------- Yardımcılar ---------- */
function LCB_rng(seed) {
    var s = (Math.floor(seed) % 2147483646) + 1;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function LCB_num(v, def, min, max) {
    v = parseFloat(String(v).replace(",", "."));
    if (isNaN(v)) { v = def; }
    return Math.max(min, Math.min(max, v));
}
function LCB_hex(h) {
    h = String(h).replace(/[^0-9a-fA-F]/g, "").toUpperCase();
    return (h.length === 6) ? h : null;
}
function LCB_rgb(h) {
    h = LCB_hex(h) || "FFFFFF";
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
}
function LCB_c4(h, a) { var c = LCB_rgb(h); return [c[0] / 255, c[1] / 255, c[2] / 255, a]; }
function LCB_rot(p, cx, cy, deg) {
    var a = deg * Math.PI / 180, dx = p[0] - cx, dy = p[1] - cy;
    return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
}
function LCB_box(pts) {
    var b = [1e9, 1e9, -1e9, -1e9];
    for (var i = 0; i < pts.length; i++) {
        b[0] = Math.min(b[0], pts[i][0]); b[1] = Math.min(b[1], pts[i][1]);
        b[2] = Math.max(b[2], pts[i][0]); b[3] = Math.max(b[3], pts[i][1]);
    }
    return { l: b[0], t: b[1], r: b[2], b: b[3], w: b[2] - b[0], h: b[3] - b[1] };
}

/* ---------- Hücreler ---------- */
function LCB_parse(str) {
    var out = [], a = str.split(";");
    for (var i = 0; i < a.length; i++) {
        var s = a[i], shape = "", rot = 0, k = s.indexOf("#");
        if (k >= 0) { shape = s.substr(k + 1); s = s.substr(0, k); }
        k = s.indexOf("@");
        if (k >= 0) { rot = parseFloat(s.substr(k + 1)); s = s.substr(0, k); }
        var n = s.split(",");
        for (var j = 0; j < n.length; j++) { n[j] = parseFloat(n[j]); }
        out.push({ x: n[0], y: n[1], w: n[2], h: n[3], c: (n.length > 4) ? n.slice(4, 8) : null, rot: rot, shape: shape });
    }
    return out;
}
// Tohuma göre sıfırdan tasarım üretir: kolonlar, kaydırma, köşe şekilleri, açı
// Sütun sayısı = Sütun alanı, her sütundaki en fazla parça = Satır alanı
LCB.PAT = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1], [0.5, 0.5, 0, 0], [0, 0, 0.5, 0.5], [1, 0, 1, 0], [0, 1, 0, 1], null, null];
function LCB_generate(S) {
    var R = LCB_rng(S.seed * 7919 + 13), i, j, cells = [], k;
    for (i = 0; i < 5; i++) { R(); }
    var cols = Math.max(2, Math.min(10, S.cols)), style = Math.floor(R() * 7), mirror = R() < 0.6;
    var H = cols * (0.9 + R() * 0.5), colData = [], tilt = (R() < 0.3) ? 6 : 0;
    for (i = 0; i < cols; i++) {
        if (mirror && i >= Math.ceil(cols / 2)) { colData.push(colData[cols - 1 - i]); continue; }
        var off = (R() < 0.6) ? R() * H * 0.22 : 0, len = H - off * (mirror ? 2 : 1);
        var n = 1 + Math.floor(R() * Math.max(1, S.rows)), parts = [], sum = 0;
        for (j = 0; j < n; j++) { k = 0.7 + R() * 0.8; parts.push(k); sum += k; }
        colData.push({ off: off, len: len, parts: parts, sum: sum, tl: R() < 0.5, br: R() < 0.5 });
    }
    for (i = 0; i < cols; i++) {
        var d = colData[i], y = d.off;
        for (j = 0; j < d.parts.length; j++) {
            var h = d.len * d.parts[j] / d.sum, first = (j === 0), last = (j === d.parts.length - 1), c = null;
            if (style === 0) { c = [first ? 0.5 : 0, first ? 0.5 : 0, last ? 0.5 : 0, last ? 0.5 : 0]; }
            if (style === 1) { c = (((i + j) % 2) === 0) ? [0.7, 0, 0.7, 0] : [0, 0.7, 0, 0.7]; }
            if (style === 2) {
                var L = (i === 0), E = (i === cols - 1), mid = !L && !E;
                c = [(first && (L || (mid && d.tl))) ? 1 : 0, (first && (E || (mid && !d.tl))) ? 1 : 0,
                     (last && (E || (mid && d.br))) ? 1 : 0, (last && (L || (mid && !d.br))) ? 1 : 0];
            }
            if (style === 3) { c = LCB.PAT[Math.floor(R() * LCB.PAT.length)]; }
            if (style === 4) { c = [0.5, 0.5, 0.5, 0.5]; }
            if (style === 5) { c = (j % 2) ? [0, 1, 0, 0] : [0, 0, 0, 1]; }
            cells.push({ x: i, y: y, w: 1, h: h, c: c, rot: tilt ? (R() * 2 - 1) * tilt : 0, shape: "" });
            y += h;
        }
    }
    var a = R();
    return { cells: cells, rot: (a < 0.1) ? 45 : ((a < 0.2) ? -12 : 0) };
}
function LCB_cells(S, n, aspect) {
    var T = LCB.T[S.tpl], i, j, r, c, k, g, out = [];
    if (T.dyn === "gen") { g = LCB_generate(S); return { cells: g.cells, rot: g.rot, stretch: false }; }
    if (!T.dyn) { return { cells: LCB_parse(T.cells), rot: T.rot, stretch: T.stretch }; }
    if (T.dyn === "grid") { r = S.rows; c = S.cols; n = r * c; }
    else { c = Math.max(1, Math.min(n, Math.ceil(Math.sqrt(n * aspect) - 0.001))); r = Math.ceil(n / c); }
    for (i = 0; i < r; i++) {
        k = (i < r - 1) ? c : n - c * (r - 1);
        for (j = 0; j < k; j++) {
            out.push({ x: j / k, y: i, w: 1 / k, h: 1, c: null, rot: 0, shape: "" });
        }
    }
    return { cells: out, rot: 0, stretch: true };
}

/* ---------- Poligonlar ---------- */
function LCB_poly(x, y, w, h, c, shape, radius) {
    var i, j, pts = [];
    if (shape === "hex") { return [[x + w / 2, y], [x + w, y + h / 4], [x + w, y + h * 0.75], [x + w / 2, y + h], [x, y + h * 0.75], [x, y + h / 4]]; }
    if (shape === "dia") { return [[x + w / 2, y], [x + w, y + h / 2], [x + w / 2, y + h], [x, y + h / 2]]; }
    if (shape === "up") { return [[x + w / 2, y], [x + w, y + h], [x, y + h]]; }
    if (shape === "dn") { return [[x, y], [x + w, y], [x + w / 2, y + h]]; }
    if (shape === "slant") { return [[x + w * 0.3, y], [x + w, y], [x + w * 0.7, y + h], [x, y + h]]; }
    var m = Math.min(w, h), R = [];
    for (i = 0; i < 4; i++) { R.push((c && c[i] > 0) ? c[i] * m : Math.min(radius, m / 2)); }
    var f = Math.min(1, w / Math.max(1, R[0] + R[1]), w / Math.max(1, R[2] + R[3]), h / Math.max(1, R[0] + R[3]), h / Math.max(1, R[1] + R[2]));
    var C = [[x, y, 1, 1, 180], [x + w, y, -1, 1, 270], [x + w, y + h, -1, -1, 0], [x, y + h, 1, -1, 90]];
    for (i = 0; i < 4; i++) {
        var q = R[i] * f;
        if (q < 1) { pts.push([C[i][0], C[i][1]]); continue; }
        var cx = C[i][0] + C[i][2] * q, cy = C[i][1] + C[i][3] * q, steps = Math.max(8, Math.min(60, Math.round(q / 5)));
        for (j = 0; j <= steps; j++) {
            var a = (C[i][4] + 90 * j / steps) * Math.PI / 180;
            pts.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]);
        }
    }
    return pts;
}
// Kenarlara paralel içe daraltma (dışbükey şekiller, saat yönünde)
function LCB_inset(p, d) {
    var n = p.length, out = [], i;
    for (i = 0; i < n; i++) {
        var A = p[(i + n - 1) % n], B = p[i], C = p[(i + 1) % n];
        var ux = B[0] - A[0], uy = B[1] - A[1], vx = C[0] - B[0], vy = C[1] - B[1];
        var lu = Math.sqrt(ux * ux + uy * uy), lv = Math.sqrt(vx * vx + vy * vy);
        ux /= lu; uy /= lu; vx /= lv; vy /= lv;
        var nx = -uy - vy, ny = ux + vx, k = 1 + (ux * vx + uy * vy);
        out.push([B[0] + nx * d / k, B[1] + ny * d / k]);
    }
    return out;
}
// Ortak düzen hesabı: hem önizleme hem Photoshop bunu kullanır
function LCB_layout(S, cw, ch, n) {
    var u = Math.min(cw, ch) / 1080, m = S.margin * u, gap = S.gap * u, rad = S.radius * u, i, j;
    var A = { l: m, t: m, w: cw - 2 * m, h: ch - 2 * m }, tx = null, ts = Math.min(cw, ch) * S.textSize / 100;
    if (S.textPos > 0 && (S.title !== "" || S.sub !== "")) {
        if (S.textPos === 1) { tx = { l: A.l, t: A.t, w: A.w, h: ts }; A.t += ts * 1.25; A.h -= ts * 1.25; }
        if (S.textPos === 2) { tx = { l: A.l, t: A.t + A.h - ts, w: A.w, h: ts }; A.h -= ts * 1.25; }
        if (S.textPos === 3) { tx = { l: A.l, t: A.t, w: ts, h: A.h }; A.l += ts * 1.25; A.w -= ts * 1.25; }
        if (S.textPos === 4) { tx = { l: A.l + A.w - ts, t: A.t, w: ts, h: A.h }; A.w -= ts * 1.25; }
    }
    A.w = Math.max(20, A.w); A.h = Math.max(20, A.h);
    // Versiyon: 0 normal, 1 yatay ayna, 2 dikey ayna, 3 90° döndür, 4 90° + ayna
    var T = LCB.T[S.tpl], swap = (S.ver === 3 || S.ver === 4), cx = A.l + A.w / 2, cy = A.t + A.h / 2, polys, p;
    var A2 = swap ? { l: cx - A.h / 2, t: cy - A.w / 2, w: A.h, h: A.w } : A;
    if (T.dyn && T.dyn.indexOf("p:") === 0) {
        polys = LCB_proc(T.dyn.split(":"), S, A2, gap, rad, u);
        if (S.rot !== 0) {
            for (i = 0; i < polys.length; i++) { for (j = 0; j < polys[i].length; j++) { polys[i][j] = LCB_rot(polys[i][j], cx, cy, S.rot); } }
        }
    } else {
        polys = LCB_cellPolys(S, A2, gap, rad, n);
    }
    var all = [];
    for (i = 0; i < polys.length; i++) {
        for (j = 0; j < polys[i].length; j++) {
            p = polys[i][j];
            if (swap) { p = LCB_rot(p, cx, cy, 90); }
            if (S.ver === 1 || S.ver === 4) { p = [2 * cx - p[0], p[1]]; }
            if (S.ver === 2) { p = [p[0], 2 * cy - p[1]]; }
            polys[i][j] = p; all.push(p);
        }
    }
    // Döndürme alanı taşırırsa sığacak kadar küçült
    var b = LCB_box(all), s = Math.min(1, A.w / b.w, A.h / b.h);
    if (b.l < A.l - 0.5 || b.t < A.t - 0.5 || b.r > A.l + A.w + 0.5 || b.b > A.t + A.h + 0.5) {
        for (i = 0; i < polys.length; i++) {
            for (j = 0; j < polys[i].length; j++) {
                p = polys[i][j];
                polys[i][j] = [cx + (p[0] - b.l - b.w / 2) * s, cy + (p[1] - b.t - b.h / 2) * s];
            }
        }
    }
    var ub = [];
    for (i = 0; i < polys.length; i++) { ub = ub.concat(polys[i]); }
    return { polys: polys, box: LCB_box(ub), text: tx, u: u };
}
// Şablon karelerini piksel poligonlarına çevirir (+ her kareyi satır × sütun böler)
function LCB_cellPolys(S, A, gap, rad, n) {
    var D = LCB_cells(S, Math.max(1, n), A.w / A.h), all = [], rot = D.rot + S.rot, i, j, k, c, p, q;
    for (i = 0; i < D.cells.length; i++) {
        var c = D.cells[i], p = [[c.x, c.y], [c.x + c.w, c.y], [c.x + c.w, c.y + c.h], [c.x, c.y + c.h]];
        // Sınır kutusu gerçek (yuvarlatılmış) şekilden bulunur
        if (!D.stretch) {
            p = LCB_poly(c.x * 1000, c.y * 1000, c.w * 1000, c.h * 1000, c.c, c.shape, 0);
            for (j = 0; j < p.length; j++) { p[j] = [p[j][0] / 1000, p[j][1] / 1000]; }
        }
        for (j = 0; j < p.length; j++) {
            var q = LCB_rot(p[j], c.x + c.w / 2, c.y + c.h / 2, c.rot);
            all.push(D.stretch ? q : LCB_rot(q, 0, 0, rot));
        }
    }
    var b = LCB_box(all), sx = A.w / b.w, sy = A.h / b.h, polys = [];
    if (!D.stretch) { sx = sy = Math.min(sx, sy); }
    var ox = A.l + (A.w - b.w * sx) / 2, oy = A.t + (A.h - b.h * sy) / 2;
    for (i = 0; i < D.cells.length; i++) {
        c = D.cells[i];
        var x = c.x * sx, y = c.y * sy, w = c.w * sx, h = c.h * sy, g = Math.min(gap / 2, w * 0.2, h * 0.2);
        if (c.shape !== "") { p = LCB_inset(LCB_poly(x, y, w, h, null, c.shape, 0), Math.min(g, w * 0.1, h * 0.1)); }
        else { p = LCB_poly(x + g, y + g, w - 2 * g, h - 2 * g, c.c, "", rad); }
        var pieces = LCB_split(p, x + g, y + g, w - 2 * g, h - 2 * g, S.subR, S.subC, gap);
        for (k = 0; k < pieces.length; k++) {
            var out = [];
            for (j = 0; j < pieces[k].length; j++) {
                q = LCB_rot(pieces[k][j], x + w / 2, y + h / 2, c.rot);
                if (!D.stretch) { q = LCB_rot(q, 0, 0, rot); }
                out.push([q[0] - b.l * sx + ox, q[1] - b.t * sy + oy]);
            }
            if (D.stretch && S.rot !== 0) {
                for (j = 0; j < out.length; j++) { out[j] = LCB_rot(out[j], A.l + A.w / 2, A.t + A.h / 2, S.rot); }
            }
            polys.push(out);
        }
    }
    return polys;
}
// Süsler: her biri poligon listesi
function LCB_decor(S, cw, ch, L) {
    var out = [], u = L.u, i, w, B = L.box, j, p, R;
    function strip(x1, y1, x2, y2, t) {
        var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * t / 2, ny = dx / l * t / 2;
        out.push([[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]]);
    }
    if (S.decor === 1) { for (i = 1; i <= 14; i++) { w = i * 45 * u; strip(0, w, w, 0, 2 * u); } }
    if (S.decor === 2) { w = 22 * u; strip(w, w, cw - w, w, 3 * u); strip(cw - w, w, cw - w, ch - w, 3 * u); strip(cw - w, ch - w, w, ch - w, 3 * u); strip(w, ch - w, w, w, 3 * u); }
    if (S.decor === 3) {
        for (i = 0; i < 6; i++) { for (j = 0; j < 6; j++) {
            w = 8 * u; out.push(LCB_poly(cw - (30 + 30 * i) * u - w, ch - (30 + 30 * j) * u - w, w, w, [0.5, 0.5, 0.5, 0.5], "", 0));
        } }
    }
    if (S.decor === 4) { R = Math.min(cw, ch) * 0.7; p = LCB_poly((cw - R) / 2, (ch - R) / 2, R, R, [0.5, 0.5, 0.5, 0.5], "", 0); out.push(p); }
    if (S.decor === 5) {
        w = 18 * u; var l = Math.max(0, B.l - w), t = Math.max(0, B.t - w), r = Math.min(cw, B.r + w), bt = Math.min(ch, B.b + w);
        out.push(LCB_poly(l, t, r - l, bt - t, null, "", 24 * u));
    }
    return out;
}

/* ---------- Üretilen (parametrik) şablonlar: Satır / Sütun ile büyür ---------- */
LCB_d("Mozaik: Daire", "p:sil:circle:0");
LCB_d("Mozaik: Oval", "p:sil:oval:0");
LCB_d("Mozaik: Kemer", "p:sil:arch:0");
LCB_d("Mozaik: Altıgen", "p:sil:hex:0");
LCB_d("Mozaik: Elmas", "p:sil:dia:0");
LCB_d("Mozaik: Kapsül", "p:sil:capsule:0");
LCB_d("Mozaik: Yaprak", "p:sil:leaf:0");
LCB_d("Mozaik: Üçgen", "p:sil:tri:0");
LCB_d("Mozaik: Kalp (piksel)", "p:pix:heart");
LCB_d("Mozaik: Yıldız (piksel)", "p:pix:star");
LCB_d("Çapraz kesim: Daire", "p:sil:circle:45");
LCB_d("Çapraz kesim: Kare", "p:sil:sq:45");
LCB_d("Çapraz kesim: Kemer", "p:sil:arch:45");
LCB_d("Radyal dilimler", "p:radial");
LCB_d("Halka", "p:ring");
LCB_d("Yelpaze", "p:fan");
LCB_d("Çiçek", "p:flower");
LCB_d("Altın oran spiral", "p:spiral:0");
LCB_d("Altın oran spiral (yaylı)", "p:spiral:1");
LCB_d("Dalgalı şeritler", "p:wave");
LCB_d("Tuğla duvar", "p:brick");
LCB_d("Masonry (rasgele yükseklik)", "p:masonry");
LCB_d("Otomatik ızgara", "auto");
LCB_d("Satır × sütun ızgara", "grid");
LCB_d("Uydurulan tasarım (tohum no)", "gen");

/* ---------- Geometri araçları ---------- */
function LCB_area(p) {
    var a = 0, i, j;
    for (i = 0; i < p.length; i++) { j = (i + 1) % p.length; a += p[i][0] * p[j][1] - p[j][0] * p[i][1]; }
    return a / 2;
}
function LCB_rect(l, t, w, h) { return [[l, t], [l + w, t], [l + w, t + h], [l, t + h]]; }
function LCB_ellipse(cx, cy, rx, ry, n) {
    var p = [], i;
    for (i = 0; i < n; i++) { p.push([cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]); }
    return p;
}
function LCB_inside(p, x, y) {
    var c = false, i, j;
    for (i = 0, j = p.length - 1; i < p.length; j = i++) {
        if (((p[i][1] > y) !== (p[j][1] > y)) && (x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0])) { c = !c; }
    }
    return c;
}
// Sutherland-Hodgman: bir şekli dışbükey bir pencereyle kırpar
function LCB_clip(subj, win) {
    var out = subj, sg = (LCB_area(win) > 0) ? 1 : -1, i, j;
    function side(A, B, P) { return ((B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0])) * sg; }
    for (i = 0; i < win.length && out.length > 2; i++) {
        var A = win[i], B = win[(i + 1) % win.length], inp = out;
        out = [];
        for (j = 0; j < inp.length; j++) {
            var P = inp[j], Q = inp[(j + 1) % inp.length], sp = side(A, B, P), sq = side(A, B, Q);
            if (sp >= 0) { out.push(P); }
            if ((sp >= 0) !== (sq >= 0)) { var t = sp / (sp - sq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
        }
    }
    return out;
}
// Bir kareyi R satır × C sütun parçaya böler (aralarda boşluk kalır)
function LCB_split(p, x, y, w, h, R, C, gap) {
    if (R <= 1 && C <= 1) { return [p]; }
    var iw = (w - (C - 1) * gap) / C, ih = (h - (R - 1) * gap) / R, out = [], r, c, q;
    if (iw < 4 || ih < 4) { return [p]; }
    for (r = 0; r < R; r++) {
        for (c = 0; c < C; c++) {
            q = LCB_clip(p, LCB_rect(x + c * (iw + gap), y + r * (ih + gap), iw, ih));
            if (q.length > 2 && Math.abs(LCB_area(q)) > iw * ih * 0.04) { out.push(q); }
        }
    }
    return out.length ? out : [p];
}

function LCB_proc(k, S, A, gap, rad, u) {
    var out = [], i, j, q, R = LCB_rng(S.seed * 31 + 7), rows = Math.max(1, S.rows), cols = Math.max(1, S.cols);
    var cx = A.l + A.w / 2, cy = A.t + A.h / 2, g2 = gap / 2, sc, p;
    function arc(x0, y0, r, a0, a1, list) {
        var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.04)), t;
        for (t = 0; t <= n; t++) { var a = a0 + (a1 - a0) * t / n; list.push([x0 + r * Math.cos(a), y0 + r * Math.sin(a)]); }
    }
    // Halka dilimi; iç yarıçap 0 ise pasta dilimi. Kesim kenarlarında boşluk eşit kalınlıkta.
    function sector(x0, y0, ri, ro, a0, a1) {
        var s = [], d;
        if (ro - ri < 4) { return null; }
        d = Math.asin(Math.min(0.99, g2 / ro));
        arc(x0, y0, ro, a0 + d, a1 - d, s);
        if (ri > 1) {
            d = Math.asin(Math.min(0.99, g2 / ri));
            if (a1 - a0 - 2 * d > 0.01) { arc(x0, y0, ri, a1 - d, a0 + d, s); }
        } else if (a1 - a0 < 6.28) {
            var h = (a1 - a0) / 2, m = g2 / Math.sin(Math.min(h, 1.5));
            s.push([x0 + m * Math.cos(a0 + h), y0 + m * Math.sin(a0 + h)]);
        }
        return s;
    }

    if (k[1] === "sil") {
        var asp = { circle: 1, oval: 0.72, arch: 0.7, hex: 0.866, dia: 0.75, capsule: 0.5, leaf: 1, tri: 1.1547, sq: 1 }[k[2]];
        var w = Math.min(A.w, A.h * asp), h = w / asp, x = cx - w / 2, y = cy - h / 2, sil;
        if (k[2] === "circle" || k[2] === "oval") { sil = LCB_ellipse(cx, cy, w / 2, h / 2, 140); }
        else if (k[2] === "hex" || k[2] === "dia") { sil = LCB_poly(x, y, w, h, null, k[2], 0); }
        else if (k[2] === "tri") { sil = LCB_poly(x, y, w, h, null, "up", 0); }
        else { sil = LCB_poly(x, y, w, h, { arch: [0.5, 0.5, 0, 0], capsule: [0.5, 0.5, 0.5, 0.5], leaf: [1, 0, 1, 0], sq: [0.12, 0.12, 0.12, 0.12] }[k[2]], "", 0); }
        var ang = parseFloat(k[3]) || 0, D = Math.sqrt(w * w + h * h);
        var gw = ang ? D : w, gh = ang ? D : h, cw = (gw - (cols - 1) * gap) / cols, ch = (gh - (rows - 1) * gap) / rows;
        for (i = 0; i < rows; i++) {
            for (j = 0; j < cols; j++) {
                var rc = LCB_rect(cx - gw / 2 + j * (cw + gap), cy - gh / 2 + i * (ch + gap), cw, ch);
                if (ang) { for (q = 0; q < 4; q++) { rc[q] = LCB_rot(rc[q], cx, cy, ang); } }
                p = LCB_clip(sil, rc);
                if (p.length > 2 && Math.abs(LCB_area(p)) > cw * ch * 0.06) { out.push(p); }
            }
        }
    }
    if (k[1] === "pix") {
        var N = Math.max(5, cols + 4), Z = Math.min(A.w, A.h), t = (Z - (N - 1) * gap) / N, star = [];
        for (i = 0; i < 10; i++) {
            var rr = (i % 2) ? 0.45 : 1, aa = -Math.PI / 2 + i * Math.PI / 5;
            star.push([rr * Math.cos(aa), rr * Math.sin(aa)]);
        }
        for (i = 0; i < N; i++) {
            for (j = 0; j < N; j++) {
                var fx = (j + 0.5) / N - 0.5, fy = (i + 0.5) / N - 0.5, X = fx * 2.5, Y = -fy * 2.5 + 0.15, e = X * X + Y * Y - 1;
                var inn = (k[2] === "heart") ? (e * e * e - X * X * Y * Y * Y <= 0) : LCB_inside(star, fx * 2.2, fy * 2.2 + 0.05);
                if (inn) { out.push(LCB_poly(cx - Z / 2 + j * (t + gap), cy - Z / 2 + i * (t + gap), t, t, null, "", rad)); }
            }
        }
    }
    if (k[1] === "radial" || k[1] === "ring") {
        var Rr = Math.min(A.w, A.h) / 2, r0 = (k[1] === "ring") ? Rr * 0.3 : 0, sl = Math.max(3, cols * 2);
        if (r0 > 0) { out.push(LCB_ellipse(cx, cy, r0 - g2, r0 - g2, 90)); }
        for (i = 0; i < rows; i++) {
            var ra = r0 + (Rr - r0) * i / rows, rb = r0 + (Rr - r0) * (i + 1) / rows, off = (i % 2) ? Math.PI / sl : 0;
            for (j = 0; j < sl; j++) {
                var a0 = -Math.PI / 2 + off + 2 * Math.PI * j / sl;
                sc = sector(cx, cy, (ra > 0) ? ra + g2 : 0, rb - ((i < rows - 1) ? g2 : 0), a0, a0 + 2 * Math.PI / sl);
                if (sc) { out.push(sc); }
            }
        }
    }
    if (k[1] === "fan") {
        var Rf = Math.min(A.w / 2, A.h), fy0 = cy + Rf / 2, hub = Rf * 0.22, sl2 = Math.max(2, cols + 1), hp = [];
        arc(cx, fy0, hub - g2, Math.PI, 2 * Math.PI, hp);
        out.push(hp);
        for (i = 0; i < rows; i++) {
            var fa = hub + (Rf - hub) * i / rows, fb = hub + (Rf - hub) * (i + 1) / rows;
            for (j = 0; j < sl2; j++) {
                var b0 = Math.PI + Math.PI * j / sl2;
                sc = sector(cx, fy0, fa + g2, fb - ((i < rows - 1) ? g2 : 0), b0, b0 + Math.PI / sl2);
                if (sc) { out.push(sc); }
            }
        }
    }
    if (k[1] === "flower") {
        var Rw = Math.min(A.w, A.h) / 2, rcn = Rw * 0.3, np = Math.max(5, Math.min(16, cols + 3)), L2 = Rw - rcn - gap;
        out.push(LCB_ellipse(cx, cy, rcn, rcn, 90));
        var dm = rcn + gap + L2 / 2, hw = Math.max(4, Math.min(L2 * 0.38, dm * Math.sin(Math.PI / np) - g2));
        for (j = 0; j < np; j++) {
            var th = -Math.PI / 2 + 2 * Math.PI * j / np, ux = Math.cos(th), uy = Math.sin(th), lp = [], rp = [];
            for (i = 0; i <= 24; i++) {
                var tt = i / 24, d0 = rcn + gap + tt * L2, wv = hw * Math.pow(Math.sin(Math.PI * tt), 0.7);
                if (i > 0 && i < 24) { lp.push([cx + ux * d0 - uy * wv, cy + uy * d0 + ux * wv]); }
                rp.unshift([cx + ux * d0 + uy * wv, cy + uy * d0 - ux * wv]);
            }
            out.push(rp.concat(lp));
        }
    }
    if (k[1] === "spiral") {
        var phi = 1.618034, N2 = Math.max(3, Math.min(9, rows + cols)), land = A.w >= A.h, sw, sh, sx, sy, dir;
        sw = land ? Math.min(A.w, A.h * phi) : Math.min(A.w, A.h / phi);
        sh = land ? sw / phi : sw * phi;
        sx = cx - sw / 2; sy = cy - sh / 2; dir = land ? 0 : 1;
        for (i = 0; i < N2; i++) {
            var s2 = Math.min(sw, sh), px, py, pw, ph;
            if (i === N2 - 1) { px = sx; py = sy; pw = sw; ph = sh; }
            else if (dir === 0) { px = sx; py = sy; pw = s2; ph = sh; sx += s2; sw -= s2; }
            else if (dir === 1) { px = sx; py = sy; pw = sw; ph = s2; sy += s2; sh -= s2; }
            else if (dir === 2) { px = sx + sw - s2; py = sy; pw = s2; ph = sh; sw -= s2; }
            else { px = sx; py = sy + sh - s2; pw = sw; ph = s2; sh -= s2; }
            var cc = null;
            if (k[2] === "1") { cc = [0, 0, 0, 0]; cc[dir] = 1; }
            if (pw - gap > 4 && ph - gap > 4) { out.push(LCB_poly(px + g2, py + g2, pw - gap, ph - gap, cc, "", rad)); }
            dir = (dir + 1) % 4;
        }
    }
    if (k[1] === "wave") {
        var amp = A.w / cols * 0.16, fr = 1 + Math.floor(R() * 2), ph0 = R() * 6.28;
        var bx = function (ix, yy) {
            if (ix <= 0) { return A.l; }
            if (ix >= cols) { return A.l + A.w; }
            return A.l + A.w * ix / cols + amp * Math.sin(2 * Math.PI * fr * (yy - A.t) / A.h + ph0 + ix * 1.7);
        };
        for (i = 0; i < cols; i++) {
            var ys = [A.t];
            for (j = 1; j < rows; j++) { ys.push(A.t + A.h * (j + (R() - 0.5) * 0.5) / rows); }
            ys.push(A.t + A.h);
            for (j = 0; j < rows; j++) {
                var y0 = ys[j] + ((j > 0) ? g2 : 0), y1 = ys[j + 1] - ((j < rows - 1) ? g2 : 0), rw = [], lw = [];
                for (q = 0; q <= 24; q++) {
                    var yy = y0 + (y1 - y0) * q / 24;
                    rw.push([bx(i + 1, yy) - ((i < cols - 1) ? g2 : 0), yy]);
                    lw.unshift([bx(i, yy) + ((i > 0) ? g2 : 0), yy]);
                }
                out.push(rw.concat(lw));
            }
        }
    }
    if (k[1] === "brick") {
        var br = Math.max(2, rows + 1), bc = Math.max(2, cols), bh = (A.h - (br - 1) * gap) / br, bw = (A.w - (bc - 1) * gap) / bc;
        for (i = 0; i < br; i++) {
            var x0 = A.l - ((i % 2) ? (bw + gap) / 2 : 0), yb = A.t + i * (bh + gap);
            for (j = 0; j <= bc; j++) {
                var l2 = Math.max(A.l, x0 + j * (bw + gap)), r2 = Math.min(A.l + A.w, x0 + j * (bw + gap) + bw);
                if (r2 - l2 > bw * 0.2) { out.push(LCB_poly(l2, yb, r2 - l2, bh, null, "", rad)); }
            }
        }
    }
    if (k[1] === "masonry") {
        var mc = Math.max(2, cols), mw = (A.w - (mc - 1) * gap) / mc;
        for (j = 0; j < mc; j++) {
            var cnt = Math.max(1, rows + Math.floor(R() * 2)), hs = [], hsum = 0, yy2 = A.t;
            for (i = 0; i < cnt; i++) { hs.push(0.6 + R()); hsum += hs[i]; }
            var avail = A.h - (cnt - 1) * gap;
            for (i = 0; i < cnt; i++) {
                var hh = avail * hs[i] / hsum;
                out.push(LCB_poly(A.l + j * (mw + gap), yy2, mw, hh, null, "", rad));
                yy2 += hh + gap;
            }
        }
    }
    return out;
}

/* ---------- Fotoğraf kenarı efektleri (önizleme ve Photoshop aynı şekli kullanır) ---------- */
LCB.EDGES = ["Yok", "Yumuşak kenar (blur)", "Oval vinyet", "Mürekkep fırça", "Yırtık kağıt", "Dalgalı kenar", "Zikzak (tırtıklı)"];
function LCB_resample(p, step) {
    var out = [], i, j;
    for (i = 0; i < p.length; i++) {
        var A = p[i], B = p[(i + 1) % p.length], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy);
        if (L < 0.01) { continue; }
        var k = Math.max(1, Math.ceil(L / step));
        for (j = 0; j < k; j++) { out.push([A[0] + dx * j / k, A[1] + dy * j / k]); }
    }
    return out;
}
// Kenarı içe doğru fn(t, çevre) kadar oyar; t çevre boyunca 0..1
function LCB_displace(p, step, fn) {
    var q = LCB_resample(p, step), n = q.length, sg = (LCB_area(p) > 0) ? 1 : -1, out = [], i, per = 0, acc = [];
    for (i = 0; i < n; i++) {
        acc.push(per);
        var A = q[i], B = q[(i + 1) % n];
        per += Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));
    }
    for (i = 0; i < n; i++) {
        var P = q[(i + n - 1) % n], N = q[(i + 1) % n], tx = N[0] - P[0], ty = N[1] - P[1], l = Math.sqrt(tx * tx + ty * ty) || 1;
        var d = fn(acc[i] / per, per);
        out.push([q[i][0] - sg * ty / l * d, q[i][1] + sg * tx / l * d]);
    }
    return out;
}
// Dönen değer: mask (poligon listesi), feather (px), paper (yırtık kağıt için alt katman)
function LCB_edge(S, P, idx, u) {
    var E = { mask: [P], feather: 0, paper: null }, a = S.edgeAmt * u, soft = S.edgeSoft * u, k = S.edge, i;
    if (!k) { return E; }
    var R = LCB_rng(S.seed * 131 + idx * 977 + 3), ph = [R() * 6.283, R() * 6.283], st = Math.max(1.5, 4 * u);
    var bx = LCB_box(P), lim = 0.22 * Math.min(bx.w, bx.h);
    if (k === 1) { E.feather = Math.min(a * 0.3, lim * 0.5) + soft * 0.5; return E; }
    if (k === 2) {
        var b = LCB_box(P), ov = LCB_clip(P, LCB_ellipse(b.l + b.w / 2, b.t + b.h / 2, b.w / 2, b.h / 2, 90));
        if (ov.length > 2) { E.mask = [ov]; }
        E.feather = Math.min(a * 0.3, lim * 0.5) + soft * 0.5;
        return E;
    }
    if (k === 3) {
        var c1 = 3 + Math.floor(R() * 3), c2 = 11 + Math.floor(R() * 8), bites = [];
        for (i = 0; i < 2 + Math.floor(R() * 4); i++) { bites.push([R(), 0.008 + R() * 0.02, 0.4 + R() * 0.6]); }
        E.mask = [LCB_displace(P, st, function (t) {
            var v = 0.4 + 0.22 * Math.sin(6.283 * c1 * t + ph[0]) + 0.12 * Math.sin(6.283 * c2 * t + ph[1]) + 0.3 * (R() - 0.5);
            for (var z = 0; z < bites.length; z++) { var dz = (t - bites[z][0]) / bites[z][1]; v += bites[z][2] * Math.exp(-dz * dz); }
            return a * Math.max(0.05, Math.min(1.4, v));
        })];
        if (S.splat) {
            var base = LCB_resample(P, a * 1.2 + 8 * u), sgn = (LCB_area(P) > 0) ? 1 : -1, n = base.length;
            for (i = 0; i < n; i++) {
                if (R() > 0.3) { continue; }
                var A = base[i], B = base[(i + 1) % n], tx = B[0] - A[0], ty = B[1] - A[1], l = Math.sqrt(tx * tx + ty * ty) || 1;
                var dd = a * (R() * 1.4 - 0.25), rr = (1.5 + R() * R() * 6) * u;
                E.mask.push(LCB_ellipse(A[0] - sgn * ty / l * dd, A[1] + sgn * tx / l * dd, rr, rr * (0.7 + R() * 0.3), 14));
            }
        }
        E.feather = soft * 0.5;
        return E;
    }
    if (k === 4) {
        E.paper = LCB_displace(P, st, function () { return a * 0.12 * R(); });
        E.mask = [LCB_displace(P, st, function (t) { return a * (0.5 + 0.25 * Math.sin(6.283 * 4 * t + ph[0]) + 0.3 * R()); })];
        E.feather = soft * 0.3;
        return E;
    }
    E.mask = [LCB_displace(P, Math.max(1.5, 2.5 * u), function (t, per) {
        var cyc = Math.max(6, Math.round(per / (Math.max(6 * u, a) * ((k === 5) ? 4.5 : 1.4)))), s = (t * cyc) % 1;
        return (k === 5) ? a * 0.5 * (1 - Math.cos(6.283 * s)) : a * Math.abs(2 * s - 1);
    })];
    E.feather = soft * 0.3;
    return E;
}

/* ---------- Photoshop işlemleri ---------- */
function cID(s) { return charIDToTypeID(s); }
function sID(s) { return stringIDToTypeID(s); }
function LCB_color(hex) {
    var c = LCB_rgb(hex), s = new SolidColor();
    s.rgb.red = c[0]; s.rgb.green = c[1]; s.rgb.blue = c[2];
    return s;
}
function LCB_cd(hex) {
    var c = LCB_rgb(hex), d = new ActionDescriptor();
    d.putDouble(cID("Rd  "), c[0]); d.putDouble(cID("Grn "), c[1]); d.putDouble(cID("Bl  "), c[2]);
    return d;
}
function LCB_target() {
    var r = new ActionReference();
    r.putEnumerated(cID("Lyr "), cID("Ordn"), cID("Trgt"));
    return r;
}
function LCB_place(file) {
    var d = new ActionDescriptor();
    d.putPath(cID("null"), file);
    d.putEnumerated(cID("FTcs"), cID("QCSt"), cID("Qcsa"));
    executeAction(cID("Plc "), d, DialogModes.NO);
    return app.activeDocument.activeLayer;
}
function LCB_select(doc, list) {
    for (var i = 0; i < list.length; i++) {
        doc.selection.select(list[i], (i === 0) ? SelectionType.REPLACE : SelectionType.EXTEND, 0, true);
    }
}
// Maske yumuşaklığı: Özellikler panelinde "Geçiş yumuşatma" olarak sonradan değiştirilebilir
function LCB_maskFeather(px) {
    var d = new ActionDescriptor(), o = new ActionDescriptor();
    d.putReference(cID("null"), LCB_target());
    o.putUnitDouble(sID("userMaskFeather"), cID("#Pxl"), Math.min(1000, px));
    d.putObject(cID("T   "), cID("Lyr "), o);
    executeAction(cID("setd"), d, DialogModes.NO);
}
function LCB_mask(doc, list, feather) {
    LCB_select(doc, list);
    var d = new ActionDescriptor(), r = new ActionReference();
    d.putClass(cID("Nw  "), cID("Chnl"));
    r.putEnumerated(cID("Chnl"), cID("Chnl"), cID("Msk "));
    d.putReference(cID("At  "), r);
    d.putEnumerated(cID("Usng"), cID("UsrM"), cID("RvlS"));
    executeAction(cID("Mk  "), d, DialogModes.NO);
    doc.selection.deselect();
    // Maske bağını çöz: görsel çerçevenin içinde serbestçe kaydırılabilsin
    d = new ActionDescriptor();
    d.putReference(cID("null"), LCB_target());
    var o = new ActionDescriptor();
    o.putBoolean(sID("userMaskLinked"), false);
    d.putObject(cID("T   "), cID("Lyr "), o);
    executeAction(cID("setd"), d, DialogModes.NO);
    if (feather > 0.5) { LCB_maskFeather(feather); }
}
function LCB_bounds(l) {
    var b = l.bounds, x = b[0].as("px"), y = b[1].as("px");
    return { l: x, t: y, w: b[2].as("px") - x, h: b[3].as("px") - y };
}
function LCB_fit(l, B, cover) {
    var b = LCB_bounds(l);
    if (b.w <= 0 || b.h <= 0) { return; }
    var s = cover ? Math.max(B.w / b.w, B.h / b.h) * 1.01 : Math.min(B.w / b.w, B.h / b.h);
    l.resize(s * 100, s * 100, AnchorPosition.MIDDLECENTER);
    b = LCB_bounds(l);
    l.translate(UnitValue(B.l + B.w / 2 - b.l - b.w / 2, "px"), UnitValue(B.t + B.h / 2 - b.t - b.h / 2, "px"));
}
// Düz veya degrade dolgu katmanı (Photoshop'ta çift tıklayıp düzenlenebilir)
function LCB_fillLayer(c1, c2) {
    var d = new ActionDescriptor(), r = new ActionReference(), u = new ActionDescriptor(), t = new ActionDescriptor(), i;
    r.putClass(sID("contentLayer"));
    d.putReference(cID("null"), r);
    if (!c2) {
        t.putObject(cID("Clr "), cID("RGBC"), LCB_cd(c1));
        u.putObject(cID("Type"), sID("solidColorLayer"), t);
    } else {
        t.putUnitDouble(cID("Angl"), cID("#Ang"), 60);
        t.putEnumerated(cID("Type"), cID("GrdT"), cID("Lnr "));
        var g = new ActionDescriptor(), L = new ActionList(), O = new ActionList(), cs = [c1, c2];
        g.putString(cID("Nm  "), "Kolaj");
        g.putEnumerated(cID("GrdF"), cID("GrdF"), cID("CstS"));
        g.putDouble(cID("Intr"), 4096);
        for (i = 0; i < 2; i++) {
            var s = new ActionDescriptor(), o = new ActionDescriptor();
            s.putObject(cID("Clr "), cID("RGBC"), LCB_cd(cs[i]));
            s.putEnumerated(cID("Type"), cID("Clry"), cID("UsrS"));
            s.putInteger(cID("Lctn"), i * 4096); s.putInteger(cID("Mdpn"), 50);
            L.putObject(cID("Clrt"), s);
            o.putUnitDouble(cID("Opct"), cID("#Prc"), 100);
            o.putInteger(cID("Lctn"), i * 4096); o.putInteger(cID("Mdpn"), 50);
            O.putObject(cID("TrnS"), o);
        }
        g.putList(cID("Clrs"), L); g.putList(cID("Trns"), O);
        t.putObject(cID("Grad"), cID("Grdn"), g);
        u.putObject(cID("Type"), sID("gradientLayer"), t);
    }
    d.putObject(cID("Usng"), sID("contentLayer"), u);
    executeAction(cID("Mk  "), d, DialogModes.NO);
    return app.activeDocument.activeLayer;
}
// Katman stilleri: seçili katmana uygulanır, fx simgesinden düzenlenebilir
function LCB_effects(S, u) {
    var fx = new ActionDescriptor(), any = false, e;
    function px(d, k, v) { d.putUnitDouble(cID(k), cID("#Pxl"), v); }
    function pc(d, k, v) { d.putUnitDouble(cID(k), cID("#Prc"), v); }
    function mode(d, k, v) { d.putEnumerated(cID(k), cID("BlnM"), cID(v)); }
    function base(m, hex, op) {
        var d = new ActionDescriptor();
        d.putBoolean(cID("enab"), true); mode(d, "Md  ", m);
        d.putObject(cID("Clr "), cID("RGBC"), LCB_cd(hex)); pc(d, "Opct", op);
        return d;
    }
    function shadow(op, dist, blur) {
        var d = base("Mltp", S.shColor, op);
        d.putBoolean(cID("uglg"), false);
        d.putUnitDouble(cID("lagl"), cID("#Ang"), S.angle);
        px(d, "Dstn", dist); px(d, "Ckmt", 0); px(d, "blur", blur);
        return d;
    }
    pc(fx, "Scl ", 100);
    if (S.shOn) {
        e = shadow(S.shOp, S.shDist * u, S.shBlur * u);
        e.putBoolean(sID("layerConceals"), true);
        fx.putObject(cID("DrSh"), cID("DrSh"), e); any = true;
    }
    if (S.inOn) { fx.putObject(cID("IrSh"), cID("IrSh"), shadow(S.inOp, 4 * u, S.inBlur * u)); any = true; }
    if (S.glOn) {
        e = base("Scrn", S.glColor, 70);
        e.putEnumerated(cID("GlwT"), cID("BETE"), cID("SfBL"));
        px(e, "Ckmt", 0); px(e, "blur", S.glBlur * u);
        fx.putObject(cID("OrGl"), cID("OrGl"), e); any = true;
    }
    if (S.bvOn) {
        e = new ActionDescriptor();
        e.putBoolean(cID("enab"), true);
        mode(e, "hglM", "Scrn"); e.putObject(cID("hglC"), cID("RGBC"), LCB_cd("FFFFFF")); pc(e, "hglO", S.bvOp);
        mode(e, "sdwM", "Mltp"); e.putObject(cID("sdwC"), cID("RGBC"), LCB_cd("000000")); pc(e, "sdwO", S.bvOp);
        e.putEnumerated(cID("bvlT"), cID("bvlT"), cID("SfBL"));
        e.putEnumerated(cID("bvlS"), cID("BESl"), cID(["InrB", "Embs", "PlEb"][S.bvStyle]));
        e.putBoolean(cID("uglg"), false);
        e.putUnitDouble(cID("lagl"), cID("#Ang"), S.angle);
        e.putUnitDouble(cID("Lald"), cID("#Ang"), 30);
        pc(e, "srgR", S.bvDepth); px(e, "blur", Math.max(1, S.bvSize * u));
        e.putEnumerated(cID("bvlD"), cID("BESs"), cID("In  "));
        px(e, "Sftn", 2 * u);
        fx.putObject(cID("ebbl"), cID("ebbl"), e); any = true;
    }
    if (S.stOn) {
        e = base("Nrml", S.stColor, 100);
        e.putEnumerated(cID("Styl"), cID("FStl"), cID("InsF"));
        e.putEnumerated(cID("PntT"), cID("FrFl"), cID("SClr"));
        px(e, "Sz  ", Math.max(1, Math.round(S.stSize * u)));
        fx.putObject(cID("FrFX"), cID("FrFX"), e); any = true;
    }
    if (!any) { return; }
    var d = new ActionDescriptor(), r = new ActionReference();
    r.putProperty(cID("Prpr"), cID("Lefx"));
    r.putEnumerated(cID("Lyr "), cID("Ordn"), cID("Trgt"));
    d.putReference(cID("null"), r);
    d.putObject(cID("T   "), cID("Lefx"), fx);
    executeAction(cID("setd"), d, DialogModes.NO);
}
LCB.FONTS = ["ArialMT", "Arial-BoldMT", "Georgia", "Georgia-Bold", "TimesNewRomanPSMT", "Impact", "Verdana", "TrebuchetMS", "CenturyGothic"];
function LCB_text(doc, S, str, B, vertical, font) {
    var l = doc.artLayers.add();
    l.kind = LayerKind.TEXT;
    var t = l.textItem;
    try { t.font = font; } catch (e) { }
    t.size = UnitValue(40, "pt");
    t.contents = str;
    t.tracking = S.tracking;
    t.color = LCB_color(S.txColor);
    if (vertical) { l.rotate(-90, AnchorPosition.MIDDLECENTER); }
    LCB_fit(l, B, false);
    l.name = str;
    return l;
}
function LCB_sub(B, vertical, a, b) {
    return vertical ? { l: B.l + B.w * a, t: B.t, w: B.w * (b - a), h: B.h }
                    : { l: B.l, t: B.t + B.h * a, w: B.w, h: B.h * (b - a) };
}
function LCB_build(doc, S, files) {
    var cw = doc.width.as("px"), ch = doc.height.as("px"), i, j, l, failed = [], items = [];
    var first = null, list = files.slice(0);
    if (S.useActive) { doc.activeLayer = doc.layers[0]; } else { first = doc.layers[0]; }
    var root = doc.layerSets.add();
    root.name = "Kolaj - " + LCB.T[S.tpl].name;
    function into(x) { x.move(root, ElementPlacement.PLACEATBEGINNING); }
    doc.selection.deselect();

    if (S.bgMode < 2) {
        l = LCB_fillLayer(S.bg, (S.bgMode === 1) ? S.bg2 : null);
        l.name = "Arka plan"; into(l);
    }
    if (S.shuffle) {
        for (i = list.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); l = list[i]; list[i] = list[j]; list[j] = l; }
    }
    var spread = (S.mode === 1) || (S.mode === 0 && list.length === 1);
    var L = LCB_layout(S, cw, ch, spread ? 6 : list.length);

    var dec = LCB_decor(S, cw, ch, L);
    if (dec.length) {
        l = doc.artLayers.add(); l.name = "Süs"; into(l); doc.activeLayer = l;
        for (i = 0; i < dec.length; i++) {
            try {
                doc.selection.select(dec[i], SelectionType.REPLACE, 0, true);
                doc.selection.fill(LCB_color(S.dcColor));
            } catch (e1) { }
        }
        doc.selection.deselect();
        l.opacity = S.dcOp;
    }
    var grp = root.layerSets.add(); grp.name = "Kareler";
    // Geçici katmanlar kök grubun dışında üretilip sonra taşınır
    var master = null;
    if (spread) {
        master = LCB_place(list[0]);
        LCB_fit(master, L.box, true);
    }
    for (i = 0; i < L.polys.length; i++) {
        var P = L.polys[i], B = LCB_box(P), f = null, lay = null;
        if (spread) {
            lay = master.duplicate(); f = list[0];
        } else if (i < list.length || S.mode !== 3) {
            f = list[i % list.length];
            try { lay = LCB_place(f); } catch (e2) { failed.push(decodeURI(f.name)); lay = null; f = null; }
        }
        var E = LCB_edge(S, P, i, L.u), paper = null;
        // Yırtık kağıt: fotoğrafın altında kağıt katmanı; gölge/kabartma kağıda uygulanır
        if (E.paper) {
            paper = doc.artLayers.add(); doc.activeLayer = paper;
            LCB_select(doc, [E.paper]);
            doc.selection.fill(LCB_color(S.paper));
            doc.selection.deselect();
            paper.name = "Kağıt " + (i + 1);
            LCB_effects(S, L.u);
            items.push(paper);
        }
        if (!lay) {
            lay = doc.artLayers.add(); doc.activeLayer = lay;
            LCB_select(doc, E.mask);
            if (E.feather > 0.5) { doc.selection.feather(UnitValue(E.feather, "px")); }
            doc.selection.fill(LCB_color("C9CDD3"));
            doc.selection.deselect();
        } else {
            doc.activeLayer = lay;
            // Yumuşak kenar için fotoğraf kareden biraz taşar, yoksa kenar düz kesilir
            var fe = E.feather * 1.5;
            if (!spread) { LCB_fit(lay, { l: B.l - fe, t: B.t - fe, w: B.w + 2 * fe, h: B.h + 2 * fe }, S.fit === 0); }
            LCB_mask(doc, E.mask, E.feather);
        }
        lay.name = "Kare " + (i + 1) + (f ? "" : " (boş)");
        doc.activeLayer = lay;
        if (!paper) { LCB_effects(S, L.u); }
        items.push(lay);
    }
    if (master) { master.remove(); }
    for (i = 0; i < items.length; i++) { items[i].move(grp, ElementPlacement.PLACEATBEGINNING); }
    if (L.text) {
        doc.activeLayer = doc.layers[0];
        var v = S.textPos > 2, both = (S.title !== "" && S.sub !== ""), tx = [];
        if (S.title !== "") { tx.push(LCB_text(doc, S, S.title, LCB_sub(L.text, v, 0, both ? 0.66 : 1), v, LCB.FONTS[S.font])); }
        if (S.sub !== "") { tx.push(LCB_text(doc, S, S.sub, LCB_sub(L.text, v, both ? 0.8 : 0.3, both ? 1 : 0.7), v, "ArialMT")); }
        for (i = 0; i < tx.length; i++) { into(tx[i]); }
    }
    if (first) { first.remove(); }
    doc.activeLayer = root;
    return failed;
}
function LCB_run() {
    try { LCB.job.failed = LCB_build(LCB.job.doc, LCB.job.S, LCB.job.files); }
    catch (e) { LCB.job.err = e; }
}
function LCB_make(S, files) {
    var ru = app.preferences.rulerUnits, dd = app.displayDialogs;
    app.preferences.rulerUnits = Units.PIXELS;
    app.displayDialogs = DialogModes.NO;
    try {
        var doc = S.useActive ? app.activeDocument
            : app.documents.add(UnitValue(S.w, "px"), UnitValue(S.h, "px"), S.dpi, "Kolaj", NewDocumentMode.RGB, DocumentFill.TRANSPARENT);
        LCB.job = { doc: doc, S: S, files: files, err: null, failed: [] };
        doc.suspendHistory("Kolaj Oluştur", "LCB_run()");
        if (LCB.job.err) { throw LCB.job.err; }
        return LCB.job.failed;
    } finally {
        app.preferences.rulerUnits = ru;
        app.displayDialogs = dd;
    }
}

/* ---------- Ayarlar ---------- */
LCB.PRE = [["Instagram Kare 1080×1080", 1080, 1080, 72], ["Instagram Portre 1080×1350", 1080, 1350, 72], ["Hikaye / Reels 1080×1920", 1080, 1920, 72],
    ["Full HD 1920×1080", 1920, 1080, 72], ["A4 Dikey 300 dpi", 2480, 3508, 300], ["A4 Yatay 300 dpi", 3508, 2480, 300], ["10×15 cm 300 dpi", 1181, 1772, 300], ["Özel", 0, 0, 0]];
// [arka plan, ikinci renk, yazı, süs]
LCB.PAL = [["DDD6EE", "B9C6EA", "6B4A63", "FFFFFF"], ["F3D9CF", "E8B7A6", "6E3B2C", "FFFFFF"], ["8F6240", "5E3B24", "FFFFFF", "E9D8C6"], ["DACBB7", "C4AF94", "B5562F", "FFFFFF"],
    ["1B2430", "34495E", "E6EDF5", "5C7A99"], ["E3EFE8", "B5D3C4", "24503F", "FFFFFF"], ["FFFFFF", "E4E8EE", "2B2F36", "C7CED8"], ["F6E4EC", "E2B4CB", "7A2B52", "FFFFFF"],
    ["DCEBF7", "A9CBE8", "1F4E79", "FFFFFF"], ["2A1A2E", "5B2A50", "F3D9E6", "8C5A80"], ["101010", "3A3A3A", "F2F2F2", "6A6A6A"], ["E7E1D8", "B8B5AA", "3C4A40", "FFFFFF"]];
LCB.DEF = {
    preset: 1, w: 1080, h: 1350, dpi: 72, useActive: false, tpl: 0, seed: 1, rows: 3, cols: 3, mode: 0, fit: 0, shuffle: false,
    margin: 80, gap: 10, radius: 16, rot: 0, bgMode: 0, bg: "DDD6EE", bg2: "B9C6EA", decor: 0, dcColor: "FFFFFF", dcOp: 60,
    textPos: 1, title: "PHOTO FRAMES", sub: "", txColor: "6B4A63", textSize: 9, font: 0, tracking: 300,
    shOn: true, shOp: 35, shDist: 10, shBlur: 24, shColor: "000000", angle: 120,
    bvOn: false, bvStyle: 0, bvDepth: 100, bvSize: 8, bvOp: 55, inOn: false, inOp: 40, inBlur: 18,
    stOn: false, stSize: 6, stColor: "FFFFFF", glOn: false, glBlur: 25, glColor: "FFFFFF",
    ver: 0, subR: 1, subC: 1, edge: 0, edgeAmt: 30, edgeSoft: 4, paper: "FFFFFF", splat: true,
    lkT: false, lkC: false, lkE: false, lkX: true
};
// Sayı alanlarının sınırları
LCB.LIM = {
    w: [100, 30000], h: [100, 30000], dpi: [30, 1200], seed: [1, 99999], rows: [1, 20], cols: [1, 20], subR: [1, 6], subC: [1, 6], edgeAmt: [0, 300], edgeSoft: [0, 250], margin: [0, 400], gap: [0, 200], radius: [0, 500],
    rot: [-180, 180], dcOp: [0, 100], textSize: [3, 30], tracking: [-100, 1500], shOp: [0, 100], shDist: [0, 200], shBlur: [0, 200], angle: [-180, 180],
    bvDepth: [1, 1000], bvSize: [1, 150], bvOp: [0, 100], inOp: [0, 100], inBlur: [0, 200], stSize: [1, 100], glBlur: [0, 200]
};
function LCB_copy(o) { var r = {}, k; for (k in o) { if (o.hasOwnProperty(k)) { r[k] = o[k]; } } return r; }
function LCB_load() {
    var s = LCB_copy(LCB.DEF);
    try {
        var a = app.getCustomOptions(LCB.KEY).getString(sID("settings")).split("\n"), i, p, k, v;
        for (i = 0; i < a.length; i++) {
            p = a[i].indexOf("="); k = a[i].substr(0, p); v = a[i].substr(p + 1);
            if (p < 1 || !LCB.DEF.hasOwnProperty(k)) { continue; }
            if (typeof LCB.DEF[k] === "boolean") { s[k] = (v === "true"); }
            else if (typeof LCB.DEF[k] === "number") { s[k] = LCB.LIM[k] ? LCB_num(v, LCB.DEF[k], LCB.LIM[k][0], LCB.LIM[k][1]) : LCB_num(v, LCB.DEF[k], 0, 1e6); }
            else { s[k] = v; }
        }
    } catch (e) { }
    if (s.tpl >= LCB.T.length) { s.tpl = 0; }
    return s;
}
function LCB_save(S) {
    try {
        var d = new ActionDescriptor(), a = [], k;
        for (k in S) { if (S.hasOwnProperty(k)) { a.push(k + "=" + S[k]); } }
        d.putString(sID("settings"), a.join("\n"));
        app.putCustomOptions(LCB.KEY, d, true);
    } catch (e) { }
}
// RASGELE: kilitlenmeyen her şeyi yeniden tasarlar
function LCB_random(S) {
    var R = Math.random, o = LCB_copy(S), n = LCB.T.length;
    function ri(a, b) { return a + Math.floor(R() * (b - a + 1)); }
    if (!S.lkT) {
        if (R() < 0.3) { o.tpl = n - 1; } else { do { o.tpl = ri(0, n - 4); } while (o.tpl === S.tpl); }
        o.seed = ri(1, 99999);
        o.margin = ri(50, 130); o.gap = [4, 8, 12, 18, 28][ri(0, 4)]; o.radius = [0, 0, 12, 24, 48][ri(0, 4)];
        o.rot = (R() < 0.15) ? ri(-15, 15) : 0;
        o.ver = (R() < 0.5) ? 0 : ri(1, 4); o.rows = ri(2, 5); o.cols = ri(2, 5); o.subR = 1; o.subC = 1;
        if (R() < 0.2) { o.subR = ri(1, 2); o.subC = ri(1, 2); }
        o.decor = (R() < 0.45) ? 0 : ri(1, 5);
        o.textPos = ri(1, 4); o.textSize = ri(6, 12); o.font = ri(0, LCB.FONTS.length - 1); o.tracking = [100, 200, 300, 500][ri(0, 3)];
    }
    if (!S.lkC) {
        var p = LCB.PAL[ri(0, LCB.PAL.length - 1)];
        o.bg = p[0]; o.bg2 = p[1]; o.txColor = p[2]; o.dcColor = p[3];
        o.bgMode = (R() < 0.5) ? 0 : 1; o.dcOp = ri(25, 60);
    }
    if (!S.lkE) {
        o.shOn = R() < 0.75; o.shOp = ri(20, 55); o.shDist = ri(4, 22); o.shBlur = ri(12, 48); o.angle = [45, 90, 120, 135][ri(0, 3)];
        o.bvOn = R() < 0.45; o.bvStyle = ri(0, 2); o.bvDepth = ri(60, 180); o.bvSize = ri(4, 16); o.bvOp = ri(35, 70);
        o.inOn = R() < 0.25; o.inOp = ri(25, 50); o.inBlur = ri(8, 30);
        o.stOn = R() < 0.35; o.stSize = ri(3, 12); o.stColor = "FFFFFF";
        o.glOn = R() < 0.15; o.glBlur = ri(15, 45);
        if (!o.shOn && !o.bvOn && !o.stOn) { o.shOn = true; }
        o.edge = (R() < 0.5) ? 0 : ri(1, LCB.EDGES.length - 1);
        o.edgeAmt = (o.edge <= 2) ? ri(20, 60) : ri(10, 30); o.edgeSoft = ri(1, 6);
    }
    if (!S.lkX) {
        var tt = ["PHOTO FRAMES", "MEMORIES", "GOLDEN HOUR", "SUMMER", "JOURNEY", "ANILAR", "YOLCULUK", "COLLECTION"];
        o.title = tt[ri(0, tt.length - 1)];
    }
    return o;
}

/* ---------- Arayüz ---------- */
function LCB_dialog(S) {
    var files = [], C = {}, undo = [], busy = false, hasDoc = app.documents.length > 0, i;
    var dlg = new Window("dialog", "Layout & Collage Builder " + LCB.VERSION);
    dlg.orientation = "row"; dlg.alignChildren = ["fill", "top"];
    var left = dlg.add("group"); left.orientation = "column"; left.alignChildren = ["fill", "top"];
    var right = dlg.add("group"); right.orientation = "column"; right.alignChildren = ["fill", "top"];

    function redraw() { if (!busy) { view.hide(); view.show(); } }
    function changed() { if (!busy) { read(); redraw(); } }
    function row(p) { var g = p.add("group"); g.alignment = ["left", "top"]; g.spacing = 5; return g; }
    function lab(p, t) { if (t) { p.add("statictext", undefined, t); } }
    function num(p, k, t) {
        lab(p, t);
        var e = p.add("edittext", undefined, ""); e.characters = 5; e.onChange = changed; e.onChanging = changed; C[k] = e;
    }
    function str(p, k, t, n) { lab(p, t); var e = p.add("edittext", undefined, ""); e.characters = n; e.onChanging = changed; C[k] = e; }
    function chk(p, k, t) { var c = p.add("checkbox", undefined, t); c.onClick = changed; C[k] = c; return c; }
    function dd(p, k, t, a, w) {
        lab(p, t);
        var d = p.add("dropdownlist", undefined, a); if (w) { d.preferredSize.width = w; } d.onChange = changed; C[k] = d; return d;
    }
    function col(p, k, t) {
        lab(p, t);
        var e = p.add("edittext", undefined, ""); e.characters = 7; e.onChanging = changed; C[k] = e;
        var b = p.add("button", undefined, "…"); b.preferredSize = [28, 24];
        b.onClick = function () {
            var old = app.foregroundColor;
            app.foregroundColor = LCB_color(e.text);
            try { if (app.showColorPicker()) { e.text = app.foregroundColor.rgb.hexValue; } } finally { app.foregroundColor = old; }
            changed();
        };
    }
    function push() {
        busy = true;
        for (var k in C) {
            if (!C.hasOwnProperty(k)) { continue; }
            if (C[k].type === "checkbox") { C[k].value = S[k]; }
            else if (C[k].type === "dropdownlist") { C[k].selection = S[k]; }
            else { C[k].text = String(S[k]); }
        }
        busy = false;
    }
    function read() {
        for (var k in C) {
            if (!C.hasOwnProperty(k)) { continue; }
            if (C[k].type === "checkbox") { S[k] = C[k].value; }
            else if (C[k].type === "dropdownlist") { if (C[k].selection) { S[k] = C[k].selection.index; } }
            else if (LCB.LIM[k]) { S[k] = LCB_num(C[k].text, LCB.DEF[k], LCB.LIM[k][0], LCB.LIM[k][1]); }
            else if (typeof LCB.DEF[k] === "string" && LCB_hex(LCB.DEF[k])) { S[k] = LCB_hex(C[k].text) || S[k]; }
            else { S[k] = C[k].text; }
        }
        S.rows = Math.round(S.rows); S.cols = Math.round(S.cols); S.seed = Math.round(S.seed); S.w = Math.round(S.w); S.h = Math.round(S.h);
        if (!hasDoc) { S.useActive = false; }
    }

    // Görseller
    var p = left.add("panel", undefined, "Görseller"); p.alignChildren = ["fill", "top"];
    var list = p.add("listbox", undefined, [], { multiselect: true }); list.preferredSize = [420, 80];
    var g = row(p);
    function btn(par, t, w, fn) { var b = par.add("button", undefined, t); b.preferredSize.width = w; b.onClick = fn; return b; }
    function fill() {
        list.removeAll();
        for (var k = 0; k < files.length; k++) { list.add("item", decodeURI(files[k].name)); }
        redraw();
    }
    function add(a) {
        for (var k = 0; k < a.length; k++) { if (a[k] instanceof File && LCB.IMG.test(a[k].name)) { files.push(a[k]); } }
        fill();
    }
    function sel() {
        var out = [];
        for (var k = 0; k < list.items.length; k++) { if (list.items[k].selected) { out.push(k); } }
        return out;
    }
    function shift(dir) {
        var a = sel(); if (a.length !== 1) { return; }
        var f = a[0], t = f + dir; if (t < 0 || t >= files.length) { return; }
        var x = files[f]; files[f] = files[t]; files[t] = x; fill(); list.items[t].selected = true;
    }
    btn(g, "Dosya…", 70, function () {
        var flt = ($.os.indexOf("Windows") >= 0) ? "Görseller:*.jpg;*.jpeg;*.png;*.tif;*.tiff;*.psd;*.psb;*.webp;*.heic;*.avif;*.bmp,Tümü:*.*"
            : function (f) { return (f instanceof Folder) || LCB.IMG.test(f.name); };
        var a = File.openDialog("Görselleri seçin", flt, true);
        if (a) { add((a instanceof Array) ? a : [a]); }
    });
    btn(g, "Klasör…", 70, function () {
        var f = Folder.selectDialog("Klasör seçin");
        if (f) { add(f.getFiles()); }
    });
    btn(g, "▲", 34, function () { shift(-1); });
    btn(g, "▼", 34, function () { shift(1); });
    btn(g, "Kaldır", 60, function () { var a = sel(); for (var k = a.length - 1; k >= 0; k--) { files.splice(a[k], 1); } fill(); });
    btn(g, "Temizle", 64, function () { files = []; fill(); });
    g = row(p);
    dd(g, "mode", "Dağıtım:", ["Otomatik (tek görselse tüm karelere yay)", "Tek görseli tüm karelere yay", "Her kareye ayrı, gerekirse tekrarla", "Her kareye ayrı, kalan boş"], 300);
    g = row(p);
    dd(g, "fit", "Sığdırma:", ["Doldur (kırp)", "Tamamı görünsün"]); chk(g, "shuffle", "Görsel sırasını karıştır");

    // Tuval
    p = left.add("panel", undefined, "Tuval"); p.alignChildren = ["left", "top"];
    var names = [];
    for (i = 0; i < LCB.PRE.length; i++) { names.push(LCB.PRE[i][0]); }
    g = row(p);
    dd(g, "preset", "", names, 210).onChange = function () {
        if (busy || !this.selection) { return; }
        var q = LCB.PRE[this.selection.index];
        if (q[1]) { busy = true; C.w.text = q[1]; C.h.text = q[2]; C.dpi.text = q[3]; busy = false; }
        changed();
    };
    chk(g, "useActive", "Açık belgeye kur").enabled = hasDoc;
    g = row(p);
    num(g, "w", "Gen:"); num(g, "h", "Yük:"); num(g, "dpi", "DPI:");

    // Sekmeler
    var tabs = left.add("tabbedpanel"); tabs.alignChildren = ["fill", "top"]; tabs.preferredSize = [440, 250];
    function tab(t) { var x = tabs.add("tab", undefined, t); x.alignChildren = ["left", "top"]; x.margins = 10; return x; }
    var t = tab("Şablon");
    names = [];
    for (i = 0; i < LCB.T.length; i++) { names.push((i + 1) + ". " + LCB.T[i].name); }
    function stepTpl(d) { var c = C.tpl.selection ? C.tpl.selection.index : 0; C.tpl.selection = (c + d + names.length) % names.length; changed(); }
    function stepper(par, k, txt) {
        lab(par, txt);
        btn(par, "−", 26, function () { C[k].text = Math.max(LCB.LIM[k][0], LCB_num(C[k].text, 1, -999, 999) - 1); changed(); });
        num(par, k, ""); C[k].characters = 3;
        btn(par, "+", 26, function () { C[k].text = Math.min(LCB.LIM[k][1], LCB_num(C[k].text, 1, -999, 999) + 1); changed(); });
    }
    g = row(t); dd(g, "tpl", "", names, 290);
    btn(g, "◀", 30, function () { stepTpl(-1); }); btn(g, "▶", 30, function () { stepTpl(1); });
    g = row(t); dd(g, "ver", "Versiyon:", ["Normal", "Yatay ayna", "Dikey ayna", "90° döndür", "90° + ayna"]); num(g, "seed", "Tohum:");
    g = row(t); stepper(g, "rows", "Satır:"); stepper(g, "cols", "Sütun:");
    g = row(t); stepper(g, "subR", "Her kareyi böl:"); stepper(g, "subC", "×");
    g = row(t); num(g, "margin", "Kenar:"); num(g, "gap", "Boşluk:"); num(g, "radius", "Köşe:"); num(g, "rot", "Açı:");
    lab(row(t), "Satır/Sütun: mozaik, halka, spiral, ızgara gibi üretilen şablonlarda.");

    t = tab("Kenar");
    g = row(t); dd(g, "edge", "Fotoğraf kenarı:", LCB.EDGES, 200);
    g = row(t); num(g, "edgeAmt", "Miktar (px):"); num(g, "edgeSoft", "Yumuşaklık (px):");
    g = row(t); chk(g, "splat", "Mürekkep sıçraması"); col(g, "paper", "Kağıt rengi:");
    lab(row(t), "Blur ve oval: Miktar = yumuşatma genişliği.");
    lab(row(t), "Mürekkep, yırtık, dalga, zikzak: Miktar = kenar derinliği.");
    lab(row(t), "Yumuşaklık sonradan Photoshop Özellikler panelinden de değişir.");

    t = tab("Renk ve süs");
    g = row(t); dd(g, "bgMode", "Arka plan:", ["Düz renk", "Degrade", "Yok (şeffaf)"]);
    g = row(t); col(g, "bg", "Renk 1:"); col(g, "bg2", "Renk 2:");
    g = row(t); dd(g, "decor", "Süs:", ["Yok", "Çapraz çizgiler", "İnce çerçeve", "Noktalar", "Büyük daire", "Arka kart"]); num(g, "dcOp", "Opaklık %:");
    g = row(t); col(g, "dcColor", "Süs rengi:");

    t = tab("Efektler");
    g = row(t); chk(g, "shOn", "Gölge"); num(g, "shOp", "%"); num(g, "shDist", "Mesafe"); num(g, "shBlur", "Yumuşak");
    g = row(t); col(g, "shColor", "Gölge rengi:"); num(g, "angle", "Işık açısı:");
    g = row(t); chk(g, "bvOn", "Kabartma"); dd(g, "bvStyle", "", ["İç eğim", "Kabartma", "Yastık"]); num(g, "bvSize", "Boyut"); 
    g = row(t); num(g, "bvDepth", "Kabartma derinliği %:"); num(g, "bvOp", "Opaklık %:");
    g = row(t); chk(g, "inOn", "İç gölge"); num(g, "inOp", "%"); num(g, "inBlur", "Yumuşak");
    g = row(t); chk(g, "stOn", "Kontur"); num(g, "stSize", "px"); col(g, "stColor", "");
    g = row(t); chk(g, "glOn", "Dış ışıma"); num(g, "glBlur", "px"); col(g, "glColor", "");

    t = tab("Yazı");
    g = row(t); dd(g, "textPos", "Konum:", ["Yazı yok", "Üst", "Alt", "Sol dikey", "Sağ dikey"]); dd(g, "font", "Font:", LCB.FONTS);
    str(row(t), "title", "Başlık:", 32); str(row(t), "sub", "Alt yazı:", 32);
    g = row(t); num(g, "textSize", "Alan %:"); num(g, "tracking", "Harf aralığı:");
    col(row(t), "txColor", "Renk:");

    // Önizleme + Rasgele
    p = right.add("panel", undefined, "Önizleme"); p.alignChildren = ["fill", "top"];
    var view = p.add("button", undefined, ""); view.preferredSize = [360, 430];
    var info = p.add("statictext", undefined, " "); info.preferredSize = [360, 18];
    var rnd = btn(p, "RASGELE TASARIM", 360, function () {
        read(); undo.push(LCB_copy(S)); S = LCB_random(S); push(); redraw();
    });
    rnd.preferredSize.height = 40;
    btn(p, "Önceki tasarıma dön", 360, function () { if (undo.length) { S = undo.pop(); push(); redraw(); } });
    g = row(p); lab(g, "Kilitle:");
    chk(g, "lkT", "Şablon"); chk(g, "lkC", "Renk"); chk(g, "lkE", "Efekt"); chk(g, "lkX", "Başlık");

    view.onDraw = function () {
        var G = this.graphics, VW = this.size[0], VH = this.size[1];
        function path(pts, dx, dy) {
            G.newPath(); G.moveTo(pts[0][0] * sc + ox + dx, pts[0][1] * sc + oy + dy);
            for (var k = 1; k < pts.length; k++) { G.lineTo(pts[k][0] * sc + ox + dx, pts[k][1] * sc + oy + dy); }
            G.closePath();
        }
        function fillP(pts, c, dx, dy) { path(pts, dx, dy); G.fillPath(G.newBrush(G.BrushType.SOLID_COLOR, c)); }
        function line(pts, c, w, dx, dy) { path(pts, dx, dy); G.strokePath(G.newPen(G.PenType.SOLID_COLOR, c, w)); }
        var sc = 1, ox = 0, oy = 0, k, n;
        try {
            fillP([[0, 0], [VW, 0], [VW, VH], [0, VH]], [0.2, 0.2, 0.22, 1], 0, 0);
            var cw = S.w, ch = S.h;
            if (S.useActive && hasDoc) { cw = app.activeDocument.width.as("px"); ch = app.activeDocument.height.as("px"); }
            sc = Math.min((VW - 12) / cw, (VH - 12) / ch); ox = (VW - cw * sc) / 2; oy = (VH - ch * sc) / 2;
            var page = [[0, 0], [cw, 0], [cw, ch], [0, ch]];
            fillP(page, (S.bgMode === 2) ? [0.6, 0.6, 0.6, 1] : LCB_c4(S.bg, 1), 0, 0);
            if (S.bgMode === 1) {
                for (k = 0; k < 24; k++) {
                    fillP([[0, ch * k / 24], [cw, ch * k / 24], [cw, ch], [0, ch]], LCB_c4(S.bg2, 1 / (25 - k)), 0, 0);
                }
            }
            var spread = (S.mode === 1) || (S.mode === 0 && files.length === 1);
            n = (files.length === 0 || spread) ? 6 : files.length;
            var L = LCB_layout(S, cw, ch, n), D = LCB_decor(S, cw, ch, L), a = S.angle * Math.PI / 180;
            for (k = 0; k < D.length; k++) { fillP(D[k], LCB_c4(S.dcColor, S.dcOp / 100), 0, 0); }
            var bgc = (S.bgMode === 2) ? [0.6, 0.6, 0.6] : LCB_c4(S.bg, 1), z;
            for (k = 0; k < L.polys.length; k++) {
                var P = L.polys[k], E = LCB_edge(S, P, k, L.u), M = E.mask, d = S.shDist * L.u * sc, b = L.box, m = LCB_box(P);
                var f = ((m.t + m.h / 2) - b.t) / Math.max(1, b.h), top = E.paper ? [E.paper] : M;
                if (S.glOn) { line(top[0], LCB_c4(S.glColor, 0.4), Math.max(2, S.glBlur * L.u * sc / 2), 0, 0); }
                if (S.shOn) { for (z = 0; z < top.length; z++) { fillP(top[z], LCB_c4(S.shColor, S.shOp / 150), -Math.cos(a) * d, Math.sin(a) * d); } }
                if (E.paper) { fillP(E.paper, LCB_c4(S.paper, 1), 0, 0); }
                for (z = 0; z < M.length; z++) { fillP(M[z], [0.48 + 0.3 * (1 - f), 0.56 - 0.12 * f, 0.68 - 0.2 * f, 1], 0, 0); }
                if (E.feather > 0.5) {
                    var fw = E.feather * sc;
                    line(M[0], [bgc[0], bgc[1], bgc[2], 0.3], fw * 1.6, 0, 0);
                    line(M[0], [bgc[0], bgc[1], bgc[2], 0.45], fw * 0.9, 0, 0);
                    line(M[0], [bgc[0], bgc[1], bgc[2], 0.6], fw * 0.35, 0, 0);
                }
                if (S.inOn) { line(M[0], [0, 0, 0, S.inOp / 200], Math.max(2, S.inBlur * L.u * sc / 2), 0, 0); }
                if (S.bvOn) { line(top[0], [0, 0, 0, 0.4], 1.5, 1, 1); line(top[0], [1, 1, 1, 0.7], 1.5, 0, 0); }
                if (S.stOn) { line(top[0], LCB_c4(S.stColor, 1), Math.max(1, S.stSize * L.u * sc), 0, 0); }
            }
            if (L.text) {
                var T = L.text, v = S.textPos > 2;
                fillP(v ? [[T.l + T.w * 0.25, T.t + T.h * 0.15], [T.l + T.w * 0.6, T.t + T.h * 0.15], [T.l + T.w * 0.6, T.t + T.h * 0.85], [T.l + T.w * 0.25, T.t + T.h * 0.85]]
                        : [[T.l + T.w * 0.15, T.t + T.h * 0.25], [T.l + T.w * 0.85, T.t + T.h * 0.25], [T.l + T.w * 0.85, T.t + T.h * 0.6], [T.l + T.w * 0.15, T.t + T.h * 0.6]], LCB_c4(S.txColor, 0.55), 0, 0);
            }
            info.text = L.polys.length + " kare, " + files.length + " görsel" + ((L.polys.length > 40) ? "  (çok kare: oluşturma uzun sürer)" : "");
        } catch (e) { info.text = "Önizleme: " + e.message; }
    };
    g = right.add("group"); g.alignment = ["right", "top"];
    var no = btn(g, "İptal", 90, function () { dlg.close(2); });
    btn(g, "Kolajı Oluştur", 150, function () {
        read();
        if (!files.length) { alert("Önce en az bir görsel ekleyin."); return; }
        dlg.close(1);
    });
    dlg.cancelElement = no;
    push(); tabs.selection = 0;
    LCB.ui = { dlg: dlg, rnd: rnd, tabs: tabs, info: info, add: add };
    if (LCB.onReady) { dlg.onShow = LCB.onReady; }
    var ok = dlg.show();
    read();
    return { ok: ok === 1, S: S, files: files };
}
function LCB_main() {
    var r = LCB_dialog(LCB_load());
    LCB_save(r.S);
    if (!r.ok) { return; }
    try {
        var f = LCB_make(r.S, r.files);
        if (f.length) { alert("Açılamayan dosyalar:\n" + f.join("\n")); }
    } catch (e) { alert("Kolaj oluşturulamadı:\n" + e.message + "\nSatır: " + e.line); }
}

LCB_main();
