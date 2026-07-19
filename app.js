// View Switching
function showPage(pageId) {
  document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
  document.getElementById(`page-${pageId}`).classList.add('active');
  window.scrollTo(0, 0);
}

// Configurator State
let state = {
  device: { name: 'PS5 DualSense', price: 69.99 },
  baseColor: { name: 'Obsidian Black', hex: '#111', price: 0 },
  accentColor: { name: 'Neon Edge', hex: '#00f0ff', price: 0 },
  engraving: ''
};

// Selection Functions
function selectDevice(type, price, el) {
  // UI Update
  document.querySelectorAll('.option-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  
  // State Update
  state.device.name = type === 'ps5' ? 'PS5 DualSense' : 'PS4 DualShock';
  state.device.price = price;
  
  updatePreview();
}

function selectBaseColor(name, hex, price, el) {
  // UI Update
  el.parentElement.querySelectorAll('.color-swatch').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('base-color-label').innerText = `${name} (+$${price.toFixed(2)})`;
  
  // State Update
  state.baseColor = { name, hex, price };
  updatePreview();
}

function selectAccentColor(name, hex, price, el) {
  // UI Update
  el.parentElement.querySelectorAll('.color-swatch').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('accent-color-label').innerText = `${name} (+$${price.toFixed(2)})`;
  
  // State Update
  state.accentColor = { name, hex, price };
  updatePreview();
}

// Preview & Calculation Update
function updatePreview() {
  // Update Engraving State
  state.engraving = document.getElementById('engraving-input').value;
  
  // Update Visual Preview Box
  document.getElementById('preview-base').style.background = state.baseColor.hex;
  document.getElementById('preview-accent').style.borderColor = state.accentColor.hex;
  document.getElementById('preview-accent').style.filter = `drop-shadow(0 0 10px ${state.accentColor.hex})`;
  document.getElementById('preview-text').innerText = state.device.name.split(' ')[0]; // PS5 or PS4
  document.getElementById('preview-engraving').innerText = state.engraving;
  
  // Update Price Summary UI
  document.getElementById('summary-device').innerText = state.device.name;
  document.getElementById('price-device').innerText = `$${state.device.price.toFixed(2)}`;
  
  document.getElementById('summary-base').innerText = `Base: ${state.baseColor.name}`;
  document.getElementById('price-base').innerText = `+$${state.baseColor.price.toFixed(2)}`;
  
  document.getElementById('summary-accent').innerText = `Accents: ${state.accentColor.name}`;
  document.getElementById('price-accent').innerText = `+$${state.accentColor.price.toFixed(2)}`;
  
  const engravingRow = document.getElementById('summary-engraving-row');
  if (state.engraving.trim() !== '') {
    engravingRow.style.display = 'flex';
  } else {
    engravingRow.style.display = 'none';
  }

  // Calculate Total
  let total = state.device.price + state.baseColor.price + state.accentColor.price;
  if (state.engraving.trim() !== '') total += 20;
  
  document.getElementById('total-price').innerText = `$${total.toFixed(2)}`;
}

// Initial calculation
updatePreview();
