async function loadInto(id, file) {
  const el = document.getElementById(id);
  if (!el) return;
  const res = await fetch(file);
  if (res.ok) el.innerHTML = await res.text();
}
loadInto("site-header", "header.html");
loadInto("site-footer", "footer.html");