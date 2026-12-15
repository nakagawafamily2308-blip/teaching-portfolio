const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  const closeMenu = (returnFocus = false) => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (returnFocus) menuButton.focus();
  };

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });
}

const lessonAreas = document.querySelector('.skill-area-grid');
if (lessonAreas) {
  lessonAreas.querySelectorAll('.skill-area-panel').forEach((panel) => {
    const content = panel.querySelector('.skill-area-content');
    const summary = panel.querySelector(':scope > summary');
    if (!content || !summary) return;

    let backButton = content.querySelector('.lesson-area-back');
    if (!backButton) {
      backButton = document.createElement('button');
      backButton.type = 'button';
      backButton.className = 'lesson-area-back';
      backButton.textContent = 'Back to skill areas ↑';
      content.append(backButton);
    }
    backButton.addEventListener('click', () => {
      panel.open = false;
      summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
      summary.focus({ preventScroll: true });
    });
  });
}

const philosophyPage = document.querySelector('.philosophy-page');
if (philosophyPage) {
  philosophyPage.querySelectorAll('.philosophy-pillar, .philosophy-skill-grid .skill-area-panel').forEach((panel) => {
    const content = panel.querySelector('.pillar-content, .skill-area-content');
    const summary = panel.querySelector(':scope > summary');
    if (!content || !summary) return;

    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'lesson-area-back';
    backButton.textContent = 'Back to philosophy areas ↑';
    backButton.addEventListener('click', () => {
      panel.open = false;
      summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
      summary.focus({ preventScroll: true });
    });
    content.append(backButton);
  });
}

const searchForm = document.querySelector('#site-search-form');
if (searchForm) {
  const input = document.querySelector('#site-search-input');
  const results = document.querySelector('#search-results');
  const status = document.querySelector('#search-status');
  const pages = [
    { title: 'Home', url: 'index.html', terms: 'Maiki Nakagawa Pierce TESOL portfolio English language teaching reading instruction lessons teaching research', summary: 'Portfolio overview and featured teaching work.' },
    { title: 'About Me', url: 'about.html', terms: 'biography education background BYU Hawaii Japan autumn portrait', summary: 'Background, education, and personal introduction.' },
    { title: 'Teaching Philosophy', url: 'teaching-philosophy.html', terms: 'teaching philosophy meaningful language teaching individual student needs needs assessment productive challenge L2 scaffolding methods materials lifelong learning reading speaking writing listening vocabulary jigsaw information gap curriculum critical thinking', summary: 'Core teaching philosophy and separate philosophy areas for reading, speaking, writing, and listening.' },
    { title: 'Lessons', url: 'lessons.html', terms: 'lesson plans materials vocabulary review activity sample definitions synonyms example sentences Foundation B FB Reading Intermediate Low intonation book club discussion cause effect students PDF slides reflection feedback SQ3R introduction practice jigsaw reading', summary: 'Reading lesson plans including SQ3R Introduction, SQ3R Practice, and SQ3R + Jigsaw Reading, a vocabulary review sample, slides, and reflections.' },
    { title: 'Teaching Videos', url: 'video.html', terms: 'video YouTube listening speaking reading writing skill areas lesson plan slides slide PDF intonation cause effect camera angle', summary: 'Browse teaching videos with lesson plan and slide PDFs for each Reading lesson.' },
    { title: 'Teaching & Research Experience', url: 'experience.html', terms: 'experience Foundation B Reading English Language Center ELC fNIRS research AI human tutoring internship Elite Tokyo BYU Hawaii graduation commencement', summary: 'Teaching and research roles, Elite Tokyo internship, and BYU–Hawaii graduation.' },
    { title: 'Résumé and Certifications', url: 'resume.html', terms: 'resume résumé CV Bachelor Arts TESOL education Summa Cum Laude BYU Hawaii CRLA College Reading Learning Association Master Tutor Level III certification PDF', summary: 'Résumé details, PDF, degree diploma, and CRLA tutor certification.' },
    { title: 'Contact', url: 'contact.html', terms: 'contact email message comment form send notify Maiki', summary: 'Send Maiki a message through the contact form.' }
  ];
  const renderResults = (query, updateAddress = true) => {
    const normalized = query.trim().toLocaleLowerCase();
    results.replaceChildren();
    if (updateAddress) history.replaceState(null, '', normalized ? `?q=${encodeURIComponent(query.trim())}` : location.pathname);
    if (!normalized) {
      status.textContent = 'Enter a word or phrase to search.';
      return;
    }
    const words = normalized.split(/\s+/).filter(Boolean);
    const matches = pages.filter((page) => {
      const searchableText = `${page.title} ${page.terms} ${page.summary}`.toLocaleLowerCase();
      return words.every((word) => searchableText.includes(word));
    });
    status.textContent = matches.length ? `${matches.length} result${matches.length === 1 ? '' : 's'} found.` : 'No matching pages found. Try another search term.';
    for (const page of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = page.url;
      link.textContent = page.title;
      const description = document.createElement('p');
      description.textContent = page.summary;
      item.append(link, description);
      results.append(item);
    }
  };
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    renderResults(input.value);
  });
  const initialQuery = new URLSearchParams(location.search).get('q') || '';
  if (initialQuery) {
    input.value = initialQuery;
    renderResults(initialQuery, false);
  }
}

document.querySelectorAll('.lesson-inline-video-toggle').forEach((button) => {
  const player = button.nextElementSibling;
  const frame = player?.querySelector('iframe');
  if (!player || !frame) return;

  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      frame.src = 'about:blank';
      player.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      button.textContent = 'Play lesson video here';
    } else {
      frame.src = `https://www.youtube.com/embed/${button.dataset.youtubeId}?autoplay=1`;
      frame.title = button.dataset.videoTitle || 'Lesson video';
      player.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      button.textContent = 'Close lesson video';
    }
  });
});

document.querySelectorAll('.video-plan-card').forEach((card) => {
  const preview = card.querySelector('.resource-preview-frame');
  const prompt = card.querySelector('.resource-preview-prompt');
  const openLink = card.querySelector('.resource-preview-link a');
  card.querySelectorAll('.lesson-resource-icon[data-resource-url]').forEach((button) => {
    button.addEventListener('click', () => {
      const url = button.dataset.resourceUrl;
      const title = button.dataset.resourceTitle || 'Lesson resource PDF';
      preview.src = url;
      preview.title = title;
      preview.hidden = false;
      prompt.hidden = true;
      openLink.href = url;
      openLink.textContent = `Open ${title} in a new tab ↗`;
      openLink.closest('.resource-preview-link').hidden = false;
      card.querySelectorAll('.lesson-resource-icon[data-resource-url]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      card.querySelector('.resource-preview-column > h4').textContent = title;
    });
  });
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const status = document.querySelector('#contact-form-status');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    submitButton.disabled = true;
    status.textContent = 'Sending your message…';
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(contactForm).entries()))
      });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error(result.message || 'Unable to send your message.');
      contactForm.reset();
      status.textContent = 'Your message has been sent. Thank you for reaching out!';
    } catch (error) {
      status.textContent = 'We could not send your message. Please try again later.';
    } finally {
      submitButton.disabled = false;
    }
  });
}
