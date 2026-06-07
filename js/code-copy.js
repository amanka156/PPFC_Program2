// ===== Code Copy Functionality =====

document.addEventListener('DOMContentLoaded', function() {
  // Add copy buttons to all pre blocks
  document.querySelectorAll('pre').forEach(function(pre) {
    const btn = document.createElement('button');
    btn.className = 'code-copy-btn';
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path></svg>';
    btn.title = 'Копіювати код';
    
    btn.addEventListener('click', function() {
      const code = pre.querySelector('code');
      const text = code ? code.textContent : pre.textContent;
      
      navigator.clipboard.writeText(text).then(function() {
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        btn.style.color = 'var(--accent-green)';
        
        setTimeout(function() {
          btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path></svg>';
          btn.style.color = '';
        }, 2000);
      }).catch(function(err) {
        console.error('Failed to copy:', err);
      });
    });
    
    pre.style.position = 'relative';
    pre.appendChild(btn);
  });
});

// ===== Solution Toggle =====
function toggleSolution(btn) {
  const content = btn.nextElementSibling;
  if (content && content.classList.contains('solution-content')) {
    content.classList.toggle('show');
    btn.textContent = content.classList.contains('show') ? 'Приховати розв\'язок' : 'Показати розв\'язок';
  }
}
