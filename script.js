// Basic interactions: mobile nav + project modal + year
document.addEventListener('DOMContentLoaded', function() {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    // toggle visibility
    if (!expanded) {
      primaryNav.style.display = 'block';
    } else {
      primaryNav.style.display = '';
    }
  });

  // Project modal
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  function openModal(projectData){
    modalTitle.textContent = projectData.title || 'Project';
    // build body
    modalBody.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = projectData.desc || '';
    modalBody.appendChild(p);

    if (Array.isArray(projectData.tools)){
      const tools = document.createElement('p');
      tools.innerHTML = '<strong>Tools:</strong> ' + projectData.tools.join(', ');
      modalBody.appendChild(tools);
    }

    if (Array.isArray(projectData.images) && projectData.images.length){
      const img = document.createElement('img');
      img.src = projectData.images[0];
      img.alt = projectData.title + ' image';
      img.style.maxWidth='100%';
      img.style.marginTop='12px';
      modalBody.appendChild(img);
    }

    modal.setAttribute('aria-hidden','false');
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modalTitle.textContent = '';
    modalBody.innerHTML = '';
  }

  // wire up view buttons
  document.querySelectorAll('.project-card .view-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      const raw = card.getAttribute('data-project');
      try {
        const data = JSON.parse(raw);
        openModal(data);
      } catch(err){
        console.error('Invalid project data', err);
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Simple accessibility: close on Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });
});