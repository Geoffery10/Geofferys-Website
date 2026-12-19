const characterBtns = all(".cast button"),
  sets6 = all(".varset"),
  expVideo = $("#expVideo"),
  large6 = $("#large6"),
  current6 = $("#current6"),
  rails6 = all(".rail6"),
  viewer6 = $("#viewer6"),
  modalArt = $("#modalArt");
let person6 = 0,
  tab6 = 0,
  shot6 = 0,
  dialogMode = "";
function pickPerson(i) {
  person6 = i;
  choose(".cast button", i);
  sets6.forEach((el, j) => {
    el.hidden = j !== i;
  });
  $("#who6").textContent = " / " + characterBtns[i].textContent;
  activate(sets6[i]);
}
wire(".cast button", pickPerson);
pickPerson(0);
function still6(i) {
  const rail = rails6[tab6 - 1],
    items = [...rail.children];
  shot6 = (i + items.length) % items.length;
  const el = items[shot6];
  current6.src = el.firstElementChild.src;
  current6.alt = el.dataset.caption;
  $("#position6").textContent =
    all(".gameTabs button")[tab6].textContent + " / " + (shot6 + 1) + " of " + items.length;
  $("#caption6").textContent = el.dataset.caption;
  items.forEach((b, j) => b.setAttribute("aria-pressed", String(j === shot6)));
  activate(current6);
}
function gameTab(i) {
  tab6 = i;
  choose(".gameTabs button", i);
  $("#expVideo").hidden = $(".expInfo").hidden = !!i;
  large6.hidden = $(".stillInfo").hidden = !i;
  rails6.forEach((r, k) => (r.hidden = k !== i - 1));
  if (i) {
    expVideo.pause();
    still6(0);
  }
}
wire(".gameTabs button", gameTab);
rails6.forEach((r) => [...r.children].forEach((b, j) => (b.onclick = () => still6(j))));
$("#prev6").onclick = () => still6(shot6 - 1);
$("#next6").onclick = () => still6(shot6 + 1);
wire(".marks6 button", (i) => {
  expVideo.pause();
  const time = Number(all(".marks6 button")[i].dataset.time);
  choose(".marks6 button", i);
  if (expVideo.readyState >= 1) {
    expVideo.currentTime = time;
  } else {
    expVideo.onloadedmetadata = () => {
      expVideo.onloadedmetadata = null;
      if (all(".marks6 button")[i].getAttribute("aria-pressed") === "true") expVideo.currentTime = time;
    };
    expVideo.load();
  }
});
expVideo.onplay = () => choose(".marks6 button", -1);
$("#play6").onclick = () => {
  expVideo.currentTime = 0;
  expVideo.play().catch(() => expVideo.focus());
};
function openArt(type, index) {
  dialogMode = type;
  const source = type === "sprite" ? sets6[person6] : rails6[tab6 - 1],
    choices = [...source.children];
  const n = (index + choices.length) % choices.length,
    el = choices[n];
  viewer6.dataset.pick = n;
  viewer6.classList.toggle("pixel6", type === "sprite");
  $("#modalLabel").textContent = el.dataset.caption;
  modalArt.src = el.firstElementChild.src;
  modalArt.alt = el.dataset.caption;
  if (type === "shot" && shot6 !== n) still6(n);
  if (!viewer6.open) {
    expVideo.pause();
    viewer6.showModal();
  }
}
sets6.forEach((row) => [...row.children].forEach((b, i) => (b.onclick = () => openArt("sprite", i))));
large6.onclick = () => openArt("shot", shot6);
$("#dismiss6").onclick = () => viewer6.close();
viewer6.addEventListener("click", (e) => {
  if (e.target === viewer6 && e.clientX !== 0) {
    let r = viewer6.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      viewer6.close();
  }
});
function stepArt(d) {
  openArt(dialogMode, +viewer6.dataset.pick + d);
}
wire("#viewer6 .nav6 button", (i) => stepArt(i ? 1 : -1));
viewer6.onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    stepArt(e.key === "ArrowRight" ? 1 : -1);
  }
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) expVideo.pause();
});
