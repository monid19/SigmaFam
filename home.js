const input = document.getElementById('file-input');
const memory = document.getElementById('memory-image');
const status = document.getElementById('memory-status');
try { const saved = localStorage.getItem('sigmafam-memory'); if (saved) memory.src = saved; } catch (_) { /* The default photo remains available. */ }
document.getElementById('add-memory').addEventListener('click', () => input.click());
input.addEventListener('change', () => {
  const file = input.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { status.textContent = 'Please choose an image file.'; return; }
  const reader = new FileReader();
  reader.onerror = () => { status.textContent = 'Could not read that photo. Please try another.'; };
  reader.onload = () => {
    memory.src = reader.result;
    try { localStorage.setItem('sigmafam-memory', reader.result); status.textContent = 'Photo saved in this browser.'; }
    catch (_) { status.textContent = 'Photo shown for now, but it could not be saved in this browser. Try a smaller image.'; }
  };
  reader.readAsDataURL(file);
  input.value = '';
});
