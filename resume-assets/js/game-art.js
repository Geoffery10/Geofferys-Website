const motion = $("#motion"),
  watch = $("#watch"),
  lb = $(".lightbox"),
  still = $("#look");
let n = 0;
let nearStage = false,
  manualPause = false,
  clipToken = 0;
function stopClip() {
  clipToken++;
  motion.pause();
  watch.textContent = "Play clip";
}
async function playClip() {
  if (!still.src) {
    manualPause = false;
    still.src = $(".looklist img").src;
  }
  if (n !== 0 || active !== 0 || document.hidden) return;
  const token = ++clipToken;
  motion.muted = true;
  motion.hidden = false;
  try {
    await motion.play();
    if (token !== clipToken) return;
    still.hidden = true;
    watch.textContent = "Pause";
  } catch {
    if (token === clipToken) {
      motion.hidden = true;
      still.hidden = false;
      watch.textContent = "Play clip";
    }
  }
}
function autoClip() {
  if (nearStage && !reduce.matches && !manualPause && n === 0 && active === 0 && !document.hidden)
    return playClip();
}
function look(i) {
  const pics = all(".looklist img");
  n = (i + pics.length) % pics.length;
  choose(".looklist button", n);
  stopClip();
  const chosen = pics[n];
  still.src = chosen.src;
  still.alt = chosen.alt;
  still.hidden = false;
  motion.hidden = true;
  watch.hidden = n !== 0;
  lb.style.setProperty("--photo", 'url("' + chosen.src + '")');
  $("#lookcount").textContent = String(n + 1).padStart(2, "0") + " / 08 · " + chosen.dataset.label;
  activate(still);
  return autoClip();
}
watch.onclick = () => {
  if (!motion.paused) {
    manualPause = true;
    return stopClip();
  }
  manualPause = false;
  return playClip();
};
wire(".looklist button", look);
$("#back").onclick = () => look(n - 1);
$("#forward").onclick = () => look(n + 1);
let start;
lb.onpointerdown = (e) => {
  if (e.target !== lb) return;
  start = [e.clientX, e.pointerId];
  lb.setPointerCapture(e.pointerId);
};
lb.onpointerup = (e) => {
  if (start && start[1] === e.pointerId && Math.abs(e.clientX - start[0]) > 34)
    look(n + Math.sign(start[0] - e.clientX));
  start = null;
};
lb.onpointercancel = lb.onlostpointercapture = () => (start = null);
wire(".pins button", (i) => {
  choose(".pins button", i);
  const pic = $(".shot img");
  pic.style.transformOrigin = ["50% 50%", "48% 43%", "19% 69%"][i];
  pic.style.transform = ["none", "scale(1.85)", "scale(2.1)"][i];
  $("#annotation").textContent = [
    "Full scene / Unity",
    "Dark shape against a bright base",
    "Violet spill across the pavement",
  ][i];
});
const gif = $("#loop"),
  ctx = $("#canvas").getContext("2d"),
  play = $("#play"),
  scrub = $("#scrub");
let decoder,
  init,
  frameNo = 0,
  timer = null,
  serial = 0,
  fallback = false,
  active = 0;
function freeze() {
  clearInterval(timer);
  timer = null;
  play.textContent = "Play";
  gif.hidden = true;
  $("#canvas").hidden = false;
}
function native() {
  freeze();
  fallback = true;
  scrub.hidden = $("#counter").hidden = true;
  $("#scrubnote").textContent =
    "A 50-frame illustration loop. Play the original animated artwork or return to its first frame.";
  if (gif.naturalWidth) ctx.drawImage(gif, 0, 0);
}
async function prepare() {
  try {
    gif.loading = "eager";
    await gif.decode();
    ctx.drawImage(gif, 0, 0);
    if (!window.ImageDecoder) return native();
    const response = await fetch(gif.currentSrc || gif.src);
    if (!response.ok) throw Error("Illustration unavailable");
    const data = await response.arrayBuffer();
    decoder = new ImageDecoder({ data, type: "image/webp", preferAnimation: true });
    await decoder.tracks.ready;
    if (decoder.tracks.selectedTrack.frameCount !== 50) throw Error("unsupported");
    await show(0);
  } catch {
    native();
  }
}
async function show(i) {
  frameNo = i;
  const token = ++serial;
  scrub.value = i + 1;
  $("#counter").textContent = String(i + 1).padStart(2, "0") + " / 50";
  try {
    const { image } = await decoder.decode({ frameIndex: i });
    if (token === serial) {
      ctx.clearRect(0, 0, 800, 601);
      ctx.drawImage(image, 0, 0);
    }
    image.close();
  } catch {
    native();
  }
}
function run() {
  if (active !== 2) return;
  freeze();
  play.textContent = fallback ? "Still" : "Pause";
  if (fallback) {
    gif.hidden = false;
    $("#canvas").hidden = true;
    return;
  }
  timer = setInterval(() => show((frameNo + 1) % 50), 100);
}
play.onclick = () => (timer !== null || !gif.hidden ? freeze() : run());
scrub.oninput = () => {
  freeze();
  show(+scrub.value - 1);
};
async function studio(i) {
  active = i;
  freeze();
  stopClip();
  choose(".seg button", i);
  all(".artboard").forEach((el, j) => {
    el.hidden = i !== j;
    if (i === j) activate(el);
  });
  if (i === 0) await autoClip();
  if (i === 2) {
    play.disabled = scrub.disabled = true;
    await (init ??= prepare());
    play.disabled = scrub.disabled = false;
    if (!reduce.matches && active === 2) run();
  }
}
wire(".seg button", studio);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    freeze();
    stopClip();
  } else autoClip();
});
reduce.addEventListener("change", (e) => {
  if (e.matches) {
    freeze();
    stopClip();
  } else autoClip();
});

// Delay the muted loop until the avatar approaches the screen. A user pause wins.
const stageObserver = new IntersectionObserver(
  ([entry]) => {
    nearStage = entry.isIntersecting;
    if (!nearStage) stopClip();
    else if (!still.src) look(0);
    else autoClip();
  },
  { rootMargin: "240px 0px" },
);
stageObserver.observe($("#studio"));
