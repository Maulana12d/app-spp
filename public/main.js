// ...existing code...

window.addEventListener('beforeunload', function () {
  document.getElementById('loading').style.display = 'flex';
});

window.addEventListener('DOMContentLoaded', function () {
  document.getElementById('loading').style.display = 'none';
});

// ...existing code...