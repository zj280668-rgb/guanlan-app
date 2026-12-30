(() => {
  const panel = document.getElementById("panel-ziwei");
  if (!panel || document.getElementById("ziweiHead")) return;
  const head = document.createElement("header");
  head.id = "ziweiHead";
  head.innerHTML = '<img src="assets/ziwei2/bg-top.webp" alt="紫微斗数">';
  panel.prepend(head);
})();
