const TYPES = [
  { value: 'top', label: 'Parte superior' },
  { value: 'bottom', label: 'Parte inferior' },
  { value: 'shoes', label: 'Calzado' },
  { value: 'outerwear', label: 'Chaqueta / abrigo' },
  { value: 'accessory', label: 'Accesorio' }
];
const STYLES = ['Casual', 'Elegante', 'Deportivo', 'Urbano', 'Trabajo', 'Fiesta'];
const COLORS = ['Negro', 'Blanco', 'Gris', 'Azul', 'Beige', 'Marrón', 'Verde', 'Rojo', 'Rosado', 'Amarillo', 'Otro'];
const compatibleColors = {
  Negro: ['Blanco','Gris','Azul','Beige','Rojo','Verde','Rosado','Amarillo','Marrón','Negro'],
  Blanco: COLORS,
  Gris: ['Negro','Blanco','Azul','Beige','Rojo','Verde','Rosado','Gris'],
  Azul: ['Blanco','Gris','Beige','Marrón','Negro','Azul'],
  Beige: ['Blanco','Negro','Azul','Marrón','Verde','Beige'],
  Marrón: ['Blanco','Beige','Azul','Verde','Marrón'],
  Verde: ['Blanco','Negro','Beige','Marrón','Gris','Verde'],
  Rojo: ['Negro','Blanco','Gris','Beige','Rojo'],
  Rosado: ['Blanco','Gris','Beige','Azul','Negro','Rosado'],
  Amarillo: ['Negro','Blanco','Azul','Gris','Amarillo'],
  Otro: COLORS
};

const state = { items: [], photo: '', outfit: [] };
const $ = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));

function fillSelect(id, values, mapper = value => ({ value, label: value })) {
  $(id).innerHTML = values.map(value => { const item = mapper(value); return `<option value="${escapeHtml(item.value)}">${escapeHtml(item.label)}</option>`; }).join('');
}
function notify(message) {
  $('notice').textContent = message;
  $('notice').classList.remove('hidden');
}
function save() {
  try { localStorage.setItem('closet-items-v1', JSON.stringify(state.items)); }
  catch { notify('El almacenamiento está lleno. Elimina alguna prenda o usa fotos más livianas.'); }
}
function load() {
  try { state.items = JSON.parse(localStorage.getItem('closet-items-v1') || '[]'); }
  catch { state.items = []; }
}
function randomItem(items) { return items[Math.floor(Math.random() * items.length)]; }
function scorePair(a, b, selectedStyle) {
  let score = 0;
  if (a.style === selectedStyle) score += 3;
  if (b.style === selectedStyle) score += 3;
  if (a.style === b.style) score += 2;
  if ((compatibleColors[a.color] || COLORS).includes(b.color)) score += 3;
  return score + Math.random();
}
function bestMatch(base, list, selectedStyle) {
  return [...list].sort((a, b) => scorePair(base, a, selectedStyle) - scorePair(base, b, selectedStyle)).at(-1);
}
function render() {
  $('item-count').textContent = state.items.length;
  $('category-counts').innerHTML = TYPES.map(type => `<span>${type.label}: ${state.items.filter(i => i.type === type.value).length}</span>`).join('');
  if (!state.items.length) {
    $('wardrobe').innerHTML = '<div class="empty-wardrobe">Tu armario está vacío. Agrega tu primera foto para comenzar.</div>';
  } else {
    $('wardrobe').innerHTML = `<div class="wardrobe-grid">${state.items.map(item => `
      <article class="garment-card">
        <img src="${item.photo}" alt="${escapeHtml(item.name)}" />
        <div class="garment-info"><b>${escapeHtml(item.name)}</b><span>${escapeHtml(TYPES.find(t => t.value === item.type)?.label || item.type)}</span><small>${escapeHtml(item.style)} · ${escapeHtml(item.color)}</small></div>
        <button type="button" class="delete" data-delete="${item.id}" aria-label="Eliminar ${escapeHtml(item.name)}">×</button>
      </article>`).join('')}</div>`;
  }
  renderOutfit();
}
function renderOutfit() {
  if (!state.outfit.length) {
    $('outfit-grid').innerHTML = '<div class="empty-state"><span>✦</span><p>Tu combinación aparecerá aquí.</p></div>';
    return;
  }
  $('outfit-grid').innerHTML = state.outfit.map(item => `<article class="outfit-card"><img src="${item.photo}" alt="${escapeHtml(item.name)}" /><div><b>${escapeHtml(item.name)}</b><span>${escapeHtml(item.style)} · ${escapeHtml(item.color)}</span></div></article>`).join('');
}

fillSelect('type', TYPES, value => value);
fillSelect('style', STYLES);
fillSelect('selected-style', STYLES);
fillSelect('color', COLORS);
load();
render();

$('photo-input').addEventListener('change', event => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) return notify('Selecciona una imagen válida.');
  if (file.size > 4 * 1024 * 1024) return notify('La foto pesa más de 4 MB. Usa una imagen más liviana.');
  const reader = new FileReader();
  reader.onload = () => {
    state.photo = String(reader.result);
    $('photo-preview').src = state.photo;
    $('photo-preview').classList.remove('hidden');
    $('upload-placeholder').classList.add('hidden');
  };
  reader.readAsDataURL(file);
});

$('garment-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!state.photo) return notify('Primero debes seleccionar una foto.');
  const type = $('type').value;
  state.items.unshift({
    id: crypto.randomUUID(),
    name: $('name').value.trim() || TYPES.find(entry => entry.value === type)?.label || 'Prenda',
    type,
    style: $('style').value,
    color: $('color').value,
    photo: state.photo
  });
  state.photo = '';
  $('name').value = '';
  $('photo-input').value = '';
  $('photo-preview').src = '';
  $('photo-preview').classList.add('hidden');
  $('upload-placeholder').classList.remove('hidden');
  save();
  render();
  notify('Prenda agregada correctamente.');
});

$('wardrobe').addEventListener('click', event => {
  const id = event.target.dataset.delete;
  if (!id) return;
  state.items = state.items.filter(item => item.id !== id);
  state.outfit = state.outfit.filter(item => item.id !== id);
  save();
  render();
});

$('generate-outfit').addEventListener('click', () => {
  const selectedStyle = $('selected-style').value;
  const tops = state.items.filter(item => item.type === 'top');
  const bottoms = state.items.filter(item => item.type === 'bottom');
  const shoesList = state.items.filter(item => item.type === 'shoes');
  if (!tops.length || !bottoms.length || !shoesList.length) return notify('Necesitas al menos una parte superior, una inferior y un calzado.');
  const top = randomItem(tops);
  const bottom = bestMatch(top, bottoms, selectedStyle);
  const shoes = bestMatch(bottom, shoesList, selectedStyle);
  const result = [top, bottom, shoes];
  const outerwear = state.items.filter(item => item.type === 'outerwear');
  const accessories = state.items.filter(item => item.type === 'accessory');
  if (outerwear.length) result.push(bestMatch(top, outerwear, selectedStyle));
  if (accessories.length) result.push(bestMatch(shoes, accessories, selectedStyle));
  state.outfit = result;
  renderOutfit();
  notify('Combinación creada según estilo y compatibilidad de color.');
});
