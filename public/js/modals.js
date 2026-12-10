// ═══════════════════════════════════════════
//  modals.js — Works modal (gallery), Blog modal, Cert accordion
// ═══════════════════════════════════════════

// ────────────────────────────────────────────
//  WORKS / PROJECT MODAL
// ────────────────────────────────────────────
let galImages = [];
let galIdx = 0;

function openModal(i) {
  const p = PROJECTS[i];

  // Graphic design → go to full gallery page
  if (p.tab === 'graphic') {
    openGalleryPage(i);
    return;
  }

  // Video editing → go to full video page
  if (p.tab === 'video') {
    openVideoPage(i);
    return;
  }

  // Web and UI/UX → use the modal
  document.getElementById('mCat').textContent = p.cat;
  document.getElementById('mTitle').textContent = p.title;
  document.getElementById('mSub').textContent = p.subtitle || '';
  document.getElementById('mDesc').textContent = p.desc;
  document.getElementById('mSections').innerHTML = buildModalSections(p.sections);
  document.getElementById('mTags').innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');

  // Live link — only for web projects
  const linkEl = document.getElementById('mLiveLink');
  if (p.tab === 'web' && linkEl) {
    if (p.link) {
      linkEl.innerHTML = `<a href="${p.link}" target="_blank" rel="noopener" class="modal-live-btn">
        View Live
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" stroke="currentColor"
          stroke-width="2.5" viewBox="0 0 24 24">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </a>`;
    } else {
      linkEl.innerHTML = `<span class="modal-live-unavailable">🔒 Not available to public</span>`;
    }
  } else if (linkEl && p.links) {
    linkEl.innerHTML = `<div class="modal-links">${p.links.map(l => {
      const ext = l.url && l.url !== '#' ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${l.url}"${ext} class="modal-live-btn">${l.label}</a>`;
    }).join('')}</div>`;
  } else if (linkEl) {
    linkEl.innerHTML = ''; // hide for uiux
  }

  galImages = p.images.length ? p.images : [''];
  galIdx = 0;
  updateGallery();

  document.getElementById('worksModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ── Builds optional detail sections (heading + text / list / screenshots)
function buildModalSections(sections) {
  if (!sections || !sections.length) return '';
  return sections.map(s => {
    let body = '';
    if (s.text) body += `<p class="modal-section-text">${s.text}</p>`;
    if (s.list) body += `<ul class="modal-section-list">${s.list.map(li => `<li>${li}</li>`).join('')}</ul>`;
    if (s.figures) body += s.figures.map(f => `
      <figure class="modal-figure">
        <div class="modal-figure-img">
          <img src="${f.src}" alt="${f.caption}" loading="lazy"
            onerror="this.parentElement.innerHTML='<div class=work-img-placeholder>✦</div>'">
        </div>
        <figcaption>${f.caption}</figcaption>
      </figure>`).join('');
    return `<div class="modal-section"><h4 class="modal-section-heading">${s.heading}</h4>${body}</div>`;
  }).join('');
}

// ── Opens the graphic design full gallery page
function openGalleryPage(i) {
  const p = PROJECTS[i];
  document.getElementById('graphicTitle').textContent = p.title;
  document.getElementById('graphicDesc').textContent = p.desc;
  document.getElementById('graphicTags').innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');

  const grid = document.getElementById('graphicGallery');
  lbImages = p.images;
  grid.innerHTML = p.images.map((src, n) => `
    <div class="gallery-page-item" onclick="openLightbox(${n})">
      <img src="${src}" alt="${p.title}" loading="lazy"
        onerror="this.parentElement.innerHTML='<div class=gallery-page-placeholder>✦</div>'">
    </div>
  `).join('');

  go('graphic');
}

// ── Opens the video editing full page
function openVideoPage(i) {
  const p = PROJECTS[i];
  document.getElementById('videoTitle').textContent = p.title;
  document.getElementById('videoDesc').textContent = p.desc;
  document.getElementById('videoTags').innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');

  const grid = document.getElementById('videoGallery');
  // Thumbnail + play button first; the YouTube player only loads on click
  grid.innerHTML = p.videoUrl ?
    `<div class="gallery-page-video-wrap video-facade" onclick="playVideo(this, '${p.videoUrl}')">
        ${p.coverImage ? `<img src="${p.coverImage}" alt="${p.title}">` : ''}
        <span class="video-play-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
            <polygon points="7 4 20 12 7 20"/>
          </svg>
        </span>
      </div>` :
    `<div class="gallery-page-placeholder" style="height:300px">
        🎬 Video coming soon
      </div>`;

  go('video');
}

// ── Swaps a video thumbnail for the real embedded player
function playVideo(wrap, url) {
  const sep = url.includes('?') ? '&' : '?';
  wrap.classList.remove('video-facade');
  wrap.onclick = null;
  wrap.innerHTML = `<iframe src="${url}${sep}autoplay=1&rel=0" frameborder="0" allowfullscreen
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
    </iframe>`;
}

// ────────────────────────────────────────────
//  GRAPHIC DESIGN LIGHTBOX
// ────────────────────────────────────────────
let lbImages = [];
let lbIdx = 0;

function openGraphicLightbox(n) {
  lbImages = GRAPHICS.map(g => g.src);
  openLightbox(n);
}

function openLightbox(n) {
  lbIdx = n;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightbox() {
  document.getElementById('lightboxImg').src = lbImages[lbIdx];
  document.getElementById('lbCount').textContent = (lbIdx + 1) + '/' + lbImages.length;
  const multi = lbImages.length > 1 ? 'flex' : 'none';
  document.getElementById('lbPrev').style.display = multi;
  document.getElementById('lbNext').style.display = multi;
}

function stepLightbox(d) {
  lbIdx = (lbIdx + d + lbImages.length) % lbImages.length;
  updateLightbox();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('open')) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

function initLightbox() {
  document.getElementById('lbPrev').addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1); });
  document.getElementById('lbNext').addEventListener('click', e => { e.stopPropagation(); stepLightbox(1); });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox')) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

function updateGallery() {
  const img = document.getElementById('modalImg');
  const ph = document.getElementById('modalImgPlaceholder');
  const src = galImages[galIdx];

  if (!src) {
    img.style.display = 'none';
    ph.style.display = 'none';
  } else {
    img.style.display = 'block';
    ph.style.display = 'none';
    img.onerror = () => {
      img.style.display = 'none';
      ph.style.display = 'flex';
    };
    img.src = src;
  }

  document.getElementById('galCount').textContent = (galIdx + 1) + '/' + galImages.length;
  document.getElementById('galPrev').style.display = galImages.length > 1 ? 'flex' : 'none';
  document.getElementById('galNext').style.display = galImages.length > 1 ? 'flex' : 'none';
}

function closeWorksModal() {
  document.getElementById('worksModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initWorksModal() {
  document.getElementById('galPrev').addEventListener('click', e => {
    e.stopPropagation();
    galIdx = (galIdx - 1 + galImages.length) % galImages.length;
    updateGallery();
  });

  document.getElementById('galNext').addEventListener('click', e => {
    e.stopPropagation();
    galIdx = (galIdx + 1) % galImages.length;
    updateGallery();
  });

  document.getElementById('worksModalClose').addEventListener('click', closeWorksModal);

  document.getElementById('worksModal').addEventListener('click', e => {
    if (e.target === document.getElementById('worksModal')) closeWorksModal();
  });
}

// ────────────────────────────────────────────
//  BLOG MODAL
// ────────────────────────────────────────────
function openBlog(i) {
  const b = BLOGS[i];

  document.getElementById('bmTag').textContent = b.tag;
  document.getElementById('bmDate').textContent = b.date;
  document.getElementById('bmTitle').textContent = b.title;
  document.getElementById('bmContent').innerHTML = b.content;

  document.getElementById('blogModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBlogModal() {
  document.getElementById('blogModal').classList.remove('open');
  document.body.style.overflow = '';
}

function initBlogModal() {
  document.getElementById('blogModalClose').addEventListener('click', closeBlogModal);

  document.getElementById('blogModal').addEventListener('click', e => {
    if (e.target === document.getElementById('blogModal')) closeBlogModal();
  });
}

// ────────────────────────────────────────────
//  CERT ACCORDION (acts like an inline modal)
// ────────────────────────────────────────────
function toggleCert(i) {
  const body = document.getElementById('cb' + i);
  const arrow = document.getElementById('ca' + i);
  const isOpen = body.classList.contains('open');

  // Close all first
  document.querySelectorAll('.cert-body').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.cert-arrow').forEach(a => a.classList.remove('open'));

  // Open clicked one if it wasn't already open
  if (!isOpen) {
    body.classList.add('open');
    arrow.classList.add('open');
  }
}

// ────────────────────────────────────────────
//  GLOBAL KEYBOARD ESCAPE
// ────────────────────────────────────────────
function initKeyboardEscape() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeWorksModal();
      closeBlogModal();
      closeLightbox();
    }
  });
}