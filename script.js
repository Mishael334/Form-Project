const form = document.querySelector('form');
const alertDiv = document.querySelector('.allert');

form.onsubmit = e => {
  e.preventDefault();
  const f = document.getElementById('firstname');
  const l = document.getElementById('lastname');
  const em = document.getElementById('email');
  const a = document.getElementById('address');

  [f, l, em, a].forEach(i => i.style.border = '1px solid #ccc');

  if (!f.value.trim()) { f.style.border='2px solid red'; f.focus(); return; }
  if (!l.value.trim()) { l.style.border='2px solid red'; l.focus(); return; }
  if (!em.value.trim() || !em.value.includes('@') || !em.value.includes('.')) { em.style.border='2px solid red'; em.focus(); return; }
  if (!a.value.trim()) { a.style.border='2px solid red'; a.focus(); return; }

  alertDiv.innerHTML = `First Name: ${f.value}<br>Last Name: ${l.value}<br>Email: ${em.value}<br>Address: ${a.value}`;
  alertDiv.style.display = 'block';
};
