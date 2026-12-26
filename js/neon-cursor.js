document.addEventListener('DOMContentLoaded', function() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  var style = document.createElement('style');
  style.textContent = '.cursor-neon-glow{position:fixed;top:0;left:0;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.015) 45%,rgba(255,255,255,0) 75%);pointer-events:none;transform:translate(-50%,-50%);z-index:9999;transition:opacity 0.3s ease;opacity:0;}';
  document.head.appendChild(style);

  var glow = document.createElement('div');
  glow.className = 'cursor-neon-glow';
  document.body.appendChild(glow);

  document.addEventListener('mousemove', function(e) {
    glow.style.opacity = '1';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  document.addEventListener('mouseleave', function() {
    glow.style.opacity = '0';
  });
});
