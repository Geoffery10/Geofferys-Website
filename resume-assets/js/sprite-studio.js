// Render the uploaded layers at 1:1 before pixelated display scaling.
const editor = $("#edit"),
  mirrors = all(".out canvas"),
  link = $("#link"),
  maskView = $("#maskView"),
  parts = all("#parts img");
const nativeLayer = (image) => {
  const c = document.createElement("canvas");
  c.width = image.naturalWidth;
  c.height = image.naturalHeight;
  const g = c.getContext("2d");
  g.drawImage(image, 0, 0);
  return g.getImageData(0, 0, c.width, c.height);
};
const home = [18, 16],
  startOffset = [-6, -6];
let tint = 0,
  dx = 0,
  dy = 0,
  layers,
  equal,
  face,
  selection,
  sourceSelection;
function tintLayer(kind) {
  const c = document.createElement("canvas");
  c.width = face.width;
  c.height = face.height;
  const g = c.getContext("2d"),
    out = new ImageData(new Uint8ClampedArray(face.data), face.width, face.height);
  for (let i = 0; i < selection.length; i++) {
    if (!selection[i] || kind === 0) continue;
    const j = i * 4,
      [r, v, b] = face.data.subarray(j, j + 3);
    const value = Math.max(0, Math.min(1, (0.299 * r + 0.587 * v + 0.114 * b - 39) / 18));
    const shade = kind === 1 ? Math.round(142 + value * 85) : Math.round(36 + value * 50);
    out.data.set([shade, shade, shade], j);
  }
  g.putImageData(out, 0, 0);
  return c;
}
function paint(canvas, x, y, layer) {
  const g = canvas.getContext("2d");
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, 48, 48);
  g.drawImage(parts[0], 0, 0);
  g.drawImage(layer, home[0] + x, home[1] + y);
}
let originals;
function moveHead(x, y) {
  if (!layers) return;
  dx = Math.max(-10, Math.min(10, x));
  dy = Math.max(-7, Math.min(7, y));
  paint(editor, dx, dy, layers[tint]);
  let count = 0;
  mirrors.forEach((c, i) => {
    const share = i === 0 || (equal[i] && link.checked);
    if (share) count++;
    paint(c, share ? dx : 0, share ? dy : 0, share ? layers[tint] : originals[i]);
  });
  $("#coord").textContent = "X " + (home[0] + dx) + "  Y " + (home[1] + dy);
  $("#linked").textContent = count + " of 3 follow";
  $(".out:nth-child(3) small").textContent = link.checked ? "Linked" : "Separate";
  choose(".tints button", tint);
}
function refreshMask() {
  layers = [0, 1, 2].map(tintLayer);
  $("#maskSummary").textContent = selection.filter(Boolean).length + " hair pixels";
  all("#maskGrid button").forEach((b, i) => b.setAttribute("aria-pressed", String(selection[i])));
  moveHead(dx, dy);
}
function restoreMask() {
  selection = sourceSelection.slice();
  refreshMask();
}
function toggleMask() {
  $(".maskedit").hidden = !maskView.checked;
}
function resetSprite() {
  link.checked = true;
  maskView.checked = false;
  toggleMask();
  tint = 0;
  [dx, dy] = startOffset;
  restoreMask();
}
const spriteReady = Promise.all(parts.map((image) => image.decode())).then(() => {
  face = nativeLayer(parts[2]);
  const mask = nativeLayer(parts[1]);
  sourceSelection = Array.from({ length: face.width * face.height }, (_, i) => {
    const j = i * 4,
      [r, g, b, a] = face.data.subarray(j, j + 4);
    const redHair = r > 65 && r > g * 2 && r > b * 2;
    return Boolean(a && (mask.data[j] > 127 || redHair));
  });
  sourceSelection.forEach((_, i) => {
    const [r, g, b, a] = face.data.subarray(i * 4, i * 4 + 4),
      btn = document.createElement("button");
    btn.type = "button";
    btn.disabled = !a;
    btn.style.setProperty("--px", a ? `rgb(${r},${g},${b})` : "white");
    btn.setAttribute("aria-label", `Pixel ${(i % face.width) + 1}, ${Math.floor(i / face.width) + 1}`);
    btn.onclick = () => {
      selection[i] = !selection[i];
      if (tint === 0) tint = 1;
      refreshMask();
    };
    $("#maskGrid").append(btn);
  });
  selection = sourceSelection.slice();
  originals = [0, 0, 1].map(tintLayer);
  const baseSets = originals.map((layer) => {
    const c = document.createElement("canvas");
    c.width = c.height = 48;
    paint(c, 0, 0, layer);
    return c.getContext("2d").getImageData(0, 0, 48, 48).data;
  });
  equal = baseSets.map((p) => p.every((v, i) => v === baseSets[0][i]));
  resetSprite();
});
wire(".tints button", (i) => {
  tint = i;
  moveHead(dx, dy);
});
maskView.onchange = toggleMask;
$("#restoreMask").onclick = restoreMask;
const steps = { ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowRight: [1, 0] };
function jog([a, b]) {
  moveHead(dx + a, dy + b);
}
wire(".nudge div button", (i) => jog(Object.values(steps)[i]));
editor.onkeydown = (e) => {
  if (steps[e.key]) {
    e.preventDefault();
    jog(steps[e.key]);
  }
};
link.onchange = () => moveHead(dx, dy);
$("#snap").onclick = () => moveHead(0, 0);
$("#reset").onclick = resetSprite;
let drag;
editor.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY, dx, dy, e.pointerId];
  editor.setPointerCapture(e.pointerId);
};
editor.onpointermove = (e) => {
  if (!drag || e.pointerId !== drag[4] || !e.buttons) return;
  const scale = 48 / editor.getBoundingClientRect().width;
  moveHead(
    drag[2] + Math.round((e.clientX - drag[0]) * scale),
    drag[3] + Math.round((e.clientY - drag[1]) * scale),
  );
};
editor.onpointerup = editor.onpointercancel = editor.onlostpointercapture = () => (drag = null);
