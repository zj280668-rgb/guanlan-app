(() => {
  const panel = document.getElementById("panel-mine");
  if (!panel) return;
  const head = document.createElement("header");
  head.id = "archiveHead";
  head.innerHTML = '<img src="assets/archive2/bg-top.webp" alt="八字存档">';
  const profiles = document.getElementById("profiles27");
  profiles.before(head);
  const add = document.createElement("button");
  add.id = "archiveAdd";
  add.type = "button";
  add.innerHTML = '<img src="assets/archive2/add.webp" alt="新增档案">';
  add.onclick = () => document.getElementById("new27").click();
  profiles.after(add);
  document.getElementById("dock").addEventListener("click", (e) => {
    const k = e.target.closest("button")?.dataset.key;
    if (k) document.body.classList.toggle("archive-mode", k === "archive");
  }, true);
})();
