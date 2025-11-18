const output = document.getElementById('output');
const btnFull = document.getElementById('btn-full');
const btnVeg = document.getElementById('btn-veg');
const btnCats = document.getElementById('btn-cats');

btnFull.addEventListener('click', async () => {
  try {
    const res = await fetch('/menu');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    showMenu(data);
  } catch (err) {
    showError(err);
  }
});

btnVeg.addEventListener('click', async () => {
  try {
    const res = await fetch('/menu/vegetarian');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    showMenu(data);
  } catch (err) {
    showError(err);
  }
});

btnCats.addEventListener('click', async () => {
  try {
    const res = await fetch('/menu/categories');
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    showCategories(data.categories || []);
  } catch (err) {
    showError(err);
  }
});

function showMenu(items) {
  if (!items || items.length === 0) {
    output.innerHTML = '<p>No menu items found.</p>';
    return;
  }
  const container = document.createElement('div');
  container.className = 'menu-grid';
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${escapeHtml(item.name)} ${item.isVegetarian ? '<span class="badge veg">Veg</span>' : ''}</h3>
      <div class="category">${escapeHtml(item.category)}</div>
      <p>${escapeHtml(item.description)}</p>
      <div class="price">₹ ${item.price}</div>
    `;
    container.appendChild(card);
  });
  output.innerHTML = '';
  output.appendChild(container);
}

function showCategories(categories) {
  if (!categories || categories.length === 0) {
    output.innerHTML = '<p>No categories found.</p>';
    return;
  }
  const ul = document.createElement('ul');
  ul.className = 'cat-list';
  categories.forEach(c => {
    const li = document.createElement('li');
    li.textContent = `${c.name} — ${c.itemCount} item(s)`;
    ul.appendChild(li);
  });
  output.innerHTML = '';
  output.appendChild(ul);
}

function showError(err) {
  output.innerHTML = '<p style="color:crimson">Error: ' + escapeHtml(err.message) + '</p>';
}

// minimal HTML escaping
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
