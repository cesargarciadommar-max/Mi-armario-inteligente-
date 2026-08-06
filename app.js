const TYPES = [
  { value: 'top', label: 'Parte superior' },
  { value: 'bottom', label: 'Parte inferior' },
  { value: 'dress', label: 'Vestido / enterizo' },
  { value: 'shoes', label: 'Calzado' },
  { value: 'outerwear', label: 'Chaqueta / abrigo' },
  { value: 'accessory', label: 'Accesorio' }
];
const STYLES = ['Casual', 'Elegante', 'Deportivo', 'Urbano', 'Trabajo', 'Fiesta'];
const OCCASIONS = ['Diario', 'Trabajo', 'Cena', 'Fiesta', 'Evento formal', 'Fin de semana'];
const COLORS = ['Negro', 'Blanco', 'Gris', 'Azul', 'Beige', 'Marrón', 'Verde', 'Rojo', 'Rosado', 'Amarillo', 'Otro'];
const SHAPES = [
  { value: 'straight', label: 'Recto / clásico' },
  { value: 'fitted', label: 'Entallado' },
  { value: 'relaxed', label: 'Holgado' },
  { value: 'high-waist', label: 'Tiro alto' },
  { value: 'wide-leg', label: 'Pierna ancha' },
  { value: 'slim', label: 'Slim / estrecho' },
  { value: 'cropped', label: 'Corto / cropped' },
  { value: 'structured', label: 'Estructurado' },
  { value: 'flowy', label: 'Fluido' }
];
const FEATURES = [
  { value: 'neutral', label: 'Neutro / básico' },
  { value: 'vertical', label: 'Líneas verticales' },
  { value: 'waist', label: 'Marca la cintura' },
  { value: 'shoulders', label: 'Da volumen a hombros' },
  { value: 'hips', label: 'Da volumen a cadera' },
  { value: 'vneck', label: 'Escote en V / cuello abierto' },
  { value: 'monochrome', label: 'Favorece look monocromático' },
  { value: 'volume', label: 'Aporta volumen general' }
];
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

const BODY_RULES = {
  neutral: {
    title: 'Recomendación personalizada por objetivos',
    advice: 'La app priorizará tus preferencias de ajuste, estatura y objetivo sin asignarte una etiqueta corporal.',
    good: ['vertical','waist','monochrome','neutral'],
    tips: ['Busca equilibrio entre prendas ajustadas y holgadas.', 'Repite un color en dos partes del outfit para crear armonía.', 'Elige el corte según cómo quieres sentirte, no por reglas rígidas.']
  },
  rectangle: {
    title: 'Crear definición y movimiento',
    advice: 'Suelen favorecer las prendas que aportan estructura, capas o definición visual en la cintura.',
    good: ['waist','shoulders','hips','structured'],
    tips: ['Chaquetas estructuradas o con cinturón.', 'Pantalones de tiro alto y cortes que definan la cintura.', 'Capas, texturas y contrastes para crear dimensión.']
  },
  triangle: {
    title: 'Equilibrar hombros y cadera',
    advice: 'La app dará mayor puntuación a prendas que atraigan la mirada hacia la parte superior y mantengan líneas limpias abajo.',
    good: ['shoulders','vneck','structured','vertical'],
    tips: ['Colores claros o detalles en la parte superior.', 'Chaquetas con hombros definidos.', 'Pantalones rectos, oscuros o de caída limpia.']
  },
  inverted: {
    title: 'Suavizar hombros y dar equilibrio inferior',
    advice: 'Se priorizarán partes superiores simples y prendas inferiores con movimiento, amplitud o detalles.',
    good: ['hips','flowy','wide-leg','vneck'],
    tips: ['Pantalones de pierna ancha o con textura.', 'Escotes en V y líneas superiores sencillas.', 'Evita exceso de volumen rígido en hombros cuando busques equilibrio.']
  },
  oval: {
    title: 'Crear líneas continuas y verticales',
    advice: 'La app favorecerá prendas de buena caída, líneas verticales y conjuntos visualmente continuos.',
    good: ['vertical','vneck','monochrome','flowy'],
    tips: ['Chaquetas abiertas y líneas verticales.', 'Escotes en V y prendas con buena caída.', 'Looks monocromáticos o de bajo contraste para alargar visualmente.']
  },
  hourglass: {
    title: 'Acompañar y definir la cintura',
    advice: 'Se priorizarán prendas que sigan la silueta sin añadir volumen excesivo y que mantengan la cintura visible.',
    good: ['waist','fitted','high-waist','vneck'],
    tips: ['Cortes entallados y prendas cruzadas.', 'Tiro alto para acompañar la proporción natural.', 'Evita ocultar totalmente la cintura cuando quieras resaltarla.']
  }
};

const state = {
  items: [], photo: '', outfit: [],
  profile: { bodyType: 'neutral', height: 'average', goal: 'balance', fit: 'balanced' }
};
const $ = id => document.getElementById(id);
const escapeHtml = value => String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));

function fillSelect(id, values, mapper = value => ({ value, label: value })) {
  $(id).innerHTML = values.map(value => { const item = mapper(value); return `<option value="${escapeHtml(item.value)}">${escapeHtml(item.label)}</option>`; }).join('');
}
function notify(message) {
  $('notice').textContent = message;
  $('notice').classList.remove('hidden');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => $('notice').classList.add('hidden'), 4500);
}
function save() {
  try {
    localStorage.setItem('closet-items-v2', JSON.stringify(state.items));
    localStorage.setItem('closet-profile-v2', JSON.stringify(state.profile));
  } catch {
    notify('El almacenamiento está lleno. Elimina alguna prenda o usa fotos más livianas.');
  }
}
function load() {
  try {
    const oldItems = JSON.parse(localStorage.getItem('closet-items-v1') || '[]');
    state.items = JSON.parse(localStorage.getItem('closet-items-v2') || JSON.stringify(oldItems)).map(item => ({ shape:'straight', feature:'neutral', ...item }));
    state.profile = { ...state.profile, ...JSON.parse(localStorage.getItem('closet-profile-v2') || '{}') };
  } catch { state.items = []; }
}
function randomItem(items) { return items[Math.floor(Math.random() * items.length)]; }
function bodyRule() { return BODY_RULES[state.profile.bodyType] || BODY_RULES.neutral; }
function bodyScore(item) {
  const rule = bodyRule();
  let score = 0;
  if (rule.good.includes(item.feature)) score += 4;
  if (rule.good.includes(item.shape)) score += 3;
  if (state.profile.goal === 'lengthen' && ['vertical','monochrome','high-waist'].includes(item.feature) || state.profile.goal === 'lengthen' && ['high-waist','straight'].includes(item.shape)) score += 3;
  if (state.profile.goal === 'define' && (item.feature === 'waist' || item.shape === 'fitted')) score += 3;
  if (state.profile.goal === 'highlight-top' && ['top','outerwear'].includes(item.type) && ['shoulders','vneck','structured'].includes(item.feature)) score += 3;
  if (state.profile.goal === 'highlight-bottom' && item.type === 'bottom' && ['hips','volume'].includes(item.feature)) score += 3;
  if (state.profile.fit === 'fitted' && item.shape === 'fitted') score += 2;
  if (state.profile.fit === 'relaxed' && ['relaxed','flowy','wide-leg'].includes(item.shape)) score += 2;
  if (state.profile.height === 'short' && ['high-waist','cropped','vertical'].includes(item.shape) || state.profile.height === 'short' && item.feature === 'vertical') score += 2;
  if (state.profile.height === 'tall' && ['wide-leg','relaxed','volume'].includes(item.shape) || state.profile.height === 'tall' && item.feature === 'volume') score += 1.5;
  return score;
}
function occasionScore(item, occasion) {
  const map = {
    'Trabajo': ['Trabajo','Elegante'], 'Cena': ['Elegante','Fiesta','Casual'],
    'Fiesta': ['Fiesta','Elegante'], 'Evento formal': ['Elegante','Trabajo'],
    'Fin de semana': ['Casual','Urbano','Deportivo'], 'Diario': ['Casual','Urbano','Deportivo','Trabajo']
  };
  return (map[occasion] || []).includes(item.style) ? 2 : 0;
}
function scorePair(a, b, selectedStyle, occasion) {
  let score = bodyScore(b) + occasionScore(b, occasion);
  if (a.style === selectedStyle) score += 2;
  if (b.style === selectedStyle) score += 3;
  if (a.style === b.style) score += 2;
  if ((compatibleColors[a.color] || COLORS).includes(b.color)) score += 3;
  return score + Math.random() * .5;
}
function bestMatch(base, list, selectedStyle, occasion) {
  return [...list].sort((a,b) => scorePair(base,a,selectedStyle,occasion) - scorePair(base,b,selectedStyle,occasion)).at(-1);
}
function bestStarter(list, selectedStyle, occasion) {
  return [...list].sort((a,b) => (bodyScore(a)+occasionScore(a,occasion)+(a.style===selectedStyle?3:0)) - (bodyScore(b)+occasionScore(b,occasion)+(b.style===selectedStyle?3:0))).at(-1);
}
function renderProfile() {
  $('body-type').value = state.profile.bodyType;
  $('height-profile').value = state.profile.height;
  $('goal').value = state.profile.goal;
  $('fit-preference').value = state.profile.fit;
  $('profile-status').textContent = state.profile.bodyType === 'neutral' ? 'Perfil por objetivos' : 'Perfil configurado';
  const rule = bodyRule();
  $('profile-advice').innerHTML = `<strong>${escapeHtml(rule.title)}</strong><p>${escapeHtml(rule.advice)}</p><ul>${rule.tips.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>`;
}
function renderRecommendations() {
  const rule = bodyRule();
  const recommendations = [
    { icon:'◎', title:'Silueta', text:rule.tips[0] },
    { icon:'↕', title:'Proporción', text:rule.tips[1] },
    { icon:'✦', title:'Estilo', text:rule.tips[2] }
  ];
  if (state.profile.height === 'short') recommendations.push({ icon:'↑', title:'Estatura', text:'Tiro alto, líneas verticales y largos definidos pueden ayudar a estilizar visualmente.' });
  if (state.profile.height === 'tall') recommendations.push({ icon:'↔', title:'Estatura', text:'Las capas, cortes amplios y contrastes pueden aprovechar muy bien una silueta alta.' });
  $('recommendations').innerHTML = recommendations.map(r => `<article class="recommendation-card"><span>${r.icon}</span><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.text)}</p></article>`).join('');
}
function render() {
  $('item-count').textContent = state.items.length;
  $('category-counts').innerHTML = TYPES.map(type => `<span>${type.label}: ${state.items.filter(i => i.type === type.value).length}</span>`).join('');
  if (!state.items.length) $('wardrobe').innerHTML = '<div class="empty-wardrobe">Tu armario está vacío. Agrega tu primera foto para comenzar.</div>';
  else $('wardrobe').innerHTML = `<div class="wardrobe-grid">${state.items.map(item => `
    <article class="garment-card">
      <img src="${item.photo}" alt="${escapeHtml(item.name)}" />
      <div class="garment-info"><b>${escapeHtml(item.name)}</b><span>${escapeHtml(TYPES.find(t=>t.value===item.type)?.label || item.type)}</span><small>${escapeHtml(item.style)} · ${escapeHtml(item.color)}</small><em>${escapeHtml(SHAPES.find(s=>s.value===item.shape)?.label || '')}</em></div>
      <button type="button" class="delete" data-delete="${item.id}" aria-label="Eliminar ${escapeHtml(item.name)}">×</button>
    </article>`).join('')}</div>`;
  renderOutfit(); renderProfile(); renderRecommendations();
}
function renderOutfit() {
  if (!state.outfit.length) {
    $('outfit-grid').innerHTML = '<div class="empty-state"><span>✦</span><p>Tu combinación personalizada aparecerá aquí.</p></div>';
    $('outfit-summary').classList.add('hidden'); return;
  }
  const avg = Math.round(state.outfit.reduce((sum,item)=>sum+bodyScore(item),0) / state.outfit.length);
  $('outfit-summary').innerHTML = `<strong>Por qué funciona:</strong> combina colores compatibles y contiene ${state.outfit.filter(i=>bodyScore(i)>1).length} prenda(s) alineadas con tu perfil. Nivel de afinidad corporal: ${Math.min(100,55+avg*7)}%.`;
  $('outfit-summary').classList.remove('hidden');
  $('outfit-grid').innerHTML = state.outfit.map(item => `<article class="outfit-card"><img src="${item.photo}" alt="${escapeHtml(item.name)}" /><div><b>${escapeHtml(item.name)}</b><span>${escapeHtml(item.style)} · ${escapeHtml(item.color)}</span><small>${bodyScore(item)>1?'Favorece tu perfil':'Complementa el conjunto'}</small></div></article>`).join('');
}

fillSelect('type', TYPES, value=>value);
fillSelect('style', STYLES);
fillSelect('selected-style', STYLES);
fillSelect('occasion', OCCASIONS);
fillSelect('color', COLORS);
fillSelect('shape', SHAPES, value=>value);
fillSelect('feature', FEATURES, value=>value);
load(); render();

$('profile-form').addEventListener('submit', event => {
  event.preventDefault();
  state.profile = { bodyType:$('body-type').value, height:$('height-profile').value, goal:$('goal').value, fit:$('fit-preference').value };
  save(); renderProfile(); renderRecommendations();
  notify('Perfil guardado. Las próximas combinaciones tendrán en cuenta estas preferencias.');
});
$('photo-input').addEventListener('change', event => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) return notify('Selecciona una imagen válida.');
  if (file.size > 4*1024*1024) return notify('La foto pesa más de 4 MB. Usa una imagen más liviana.');
  const reader = new FileReader();
  reader.onload = () => { state.photo=String(reader.result); $('photo-preview').src=state.photo; $('photo-preview').classList.remove('hidden'); $('upload-placeholder').classList.add('hidden'); };
  reader.readAsDataURL(file);
});
$('garment-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!state.photo) return notify('Primero debes seleccionar una foto.');
  const type=$('type').value;
  state.items.unshift({ id:crypto.randomUUID(), name:$('name').value.trim() || TYPES.find(e=>e.value===type)?.label || 'Prenda', type, style:$('style').value, color:$('color').value, shape:$('shape').value, feature:$('feature').value, photo:state.photo });
  state.photo=''; $('name').value=''; $('photo-input').value=''; $('photo-preview').src=''; $('photo-preview').classList.add('hidden'); $('upload-placeholder').classList.remove('hidden');
  save(); render(); notify('Prenda agregada y evaluada según tu perfil.');
});
$('wardrobe').addEventListener('click', event => {
  const id=event.target.dataset.delete; if(!id) return;
  state.items=state.items.filter(i=>i.id!==id); state.outfit=state.outfit.filter(i=>i.id!==id); save(); render();
});
$('generate-outfit').addEventListener('click', () => {
  const selectedStyle=$('selected-style').value, occasion=$('occasion').value;
  const dresses=state.items.filter(i=>i.type==='dress');
  const tops=state.items.filter(i=>i.type==='top'), bottoms=state.items.filter(i=>i.type==='bottom'), shoesList=state.items.filter(i=>i.type==='shoes');
  if (!shoesList.length) return notify('Necesitas al menos un calzado para completar el outfit.');
  let result=[];
  const useDress=dresses.length && (!tops.length || !bottoms.length || Math.random()>.65);
  if (useDress) {
    const dress=bestStarter(dresses,selectedStyle,occasion); result=[dress,bestMatch(dress,shoesList,selectedStyle,occasion)];
  } else {
    if(!tops.length || !bottoms.length) return notify('Necesitas una parte superior y una inferior, o un vestido/enterizo.');
    const top=bestStarter(tops,selectedStyle,occasion), bottom=bestMatch(top,bottoms,selectedStyle,occasion), shoes=bestMatch(bottom,shoesList,selectedStyle,occasion); result=[top,bottom,shoes];
  }
  const outerwear=state.items.filter(i=>i.type==='outerwear'), accessories=state.items.filter(i=>i.type==='accessory');
  if(outerwear.length) result.push(bestMatch(result[0],outerwear,selectedStyle,occasion));
  if(accessories.length) result.push(bestMatch(result.at(-1),accessories,selectedStyle,occasion));
  state.outfit=result; renderOutfit(); notify('Outfit creado según estilo, ocasión, color y perfil corporal.');
});
