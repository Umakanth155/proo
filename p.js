// Utility: Create loading spinner
function createSpinner() {
  const spinner = document.createElement('div');
  spinner.className = 'spinner';
  return spinner;
}
 
// Utility: Create error message
function createError(msg) {
  const div = document.createElement('div');
  div.className = 'card-meta';
  div.style.color = '#fc5c7d';
  div.style.textAlign = 'center';
  div.style.margin = '1.5rem 0';
  div.textContent = msg;
  return div;
}
 
// Utility: Create search bar
function createSearchBar(placeholder, onInput) {
  const bar = document.createElement('div');
  bar.className = 'search-bar';
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = placeholder;
  input.addEventListener('input', e => onInput(e.target.value));
  bar.appendChild(input);
  return bar;
}
 
// Card generator (show all fields)
function createCard(item) {
  const card = document.createElement('div');
  card.className = 'card';
  // Title
  if (item.title) {
    const titleEl = document.createElement('div');
    titleEl.className = 'card-title';
    titleEl.textContent = item.title;
    card.appendChild(titleEl);
  }
  // Company Name (for jobs)
  if (item.extra && item.extra['Company']) {
    const companyEl = document.createElement('div');
    companyEl.className = 'card-meta';
    companyEl.innerHTML = `<b>Company:</b> ${item.extra['Company']}`;
    card.appendChild(companyEl);
  }
  // Description
  if (item.desc) {
    const descEl = document.createElement('div');
    descEl.className = 'card-desc';
    descEl.textContent = item.desc;
    card.appendChild(descEl);
  }
  // Show all meta fields
  if (item.meta && Array.isArray(item.meta)) {
    item.meta.forEach(m => {
      if (m) {
        const metaEl = document.createElement('div');
        metaEl.className = 'card-meta';
        metaEl.textContent = m;
        card.appendChild(metaEl);
      }
    });
  }
  // Show extra fields (object)
  if (item.extra && typeof item.extra === 'object') {
    Object.entries(item.extra).forEach(([k, v]) => {
      if (v) {
        const metaEl = document.createElement('div');
        metaEl.className = 'card-meta';
        metaEl.innerHTML = `<b>${k}:</b> ${v}`;
        card.appendChild(metaEl);
      }
    });
  }
  // Link
  if (item.link) {
    const linkEl = document.createElement('a');
    linkEl.className = 'card-link';
    linkEl.href = item.link;
    linkEl.target = '_blank';
    linkEl.rel = 'noopener noreferrer';
    linkEl.textContent = 'View Details';
    card.appendChild(linkEl);
  }
  return card;
}
 
// Section handler
function handleSection({ sectionId, apiUrl, parseFn, searchPlaceholder, imageUrl, sectionDesc }) {
  const section = document.getElementById(sectionId);
  const container = section.querySelector('.card-container');
  let allData = [];
 
  // Add section image and description if provided
  if (imageUrl || sectionDesc) {
    let infoDiv = section.querySelector('.section-info');
    if (!infoDiv) {
      infoDiv = document.createElement('div');
      infoDiv.className = 'section-info';
      if (imageUrl) {
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = sectionDesc || '';
        img.className = 'section-img';
        infoDiv.appendChild(img);
      }
      if (sectionDesc) {
        const desc = document.createElement('div');
        desc.className = 'section-desc';
        desc.textContent = sectionDesc;
        infoDiv.appendChild(desc);
      }
      section.insertBefore(infoDiv, section.querySelector('h2').nextSibling);
    }
  }
 
  // Search bar
  const searchBar = createSearchBar(searchPlaceholder, filterData);
  section.insertBefore(searchBar, container);
 
  // Show spinner
  container.innerHTML = '';
  container.appendChild(createSpinner());
 
  // Fetch data
  console.log(`Fetching data from: ${apiUrl}`);
  fetch(apiUrl)
    .then(res => {
      console.log(`Response status: ${res.status} for ${apiUrl}`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      return res.json();
    })
    .then(data => {
      console.log(`Data received from ${apiUrl}:`, data);
      allData = parseFn(data);
      console.log(`Parsed data:`, allData);
      if (allData.length === 0) {
        container.innerHTML = '';
        container.appendChild(createError('No data available at the moment.'));
      } else {
        render(allData);
      }
    })
    .catch(error => {
      console.error(`Error fetching data from ${apiUrl}:`, error);
      container.innerHTML = '';
      container.appendChild(createError(`Failed to load data: ${error.message}. Please try again later.`));
    });
 
  function render(data) {
    container.innerHTML = '';
    if (!data.length) {
      container.appendChild(createError('No results found.'));
      return;
    }
    data.forEach(item => container.appendChild(createCard(item)));
  }
 
  function filterData(query) {
    query = query.trim().toLowerCase();
    if (!query) return render(allData);
    const filtered = allData.filter(item =>
      (item.title && item.title.toLowerCase().includes(query)) ||
      (item.desc && item.desc.toLowerCase().includes(query))
    );
    render(filtered);
  }
}
 
// Navigation functionality
function initNavigation() {
  // Handle hero card clicks
  document.querySelectorAll('.hero-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = btn.getAttribute('data-section');
      showSection(sectionId);
    });
  });

  // Handle back to home buttons
  document.querySelectorAll('.back-home').forEach(btn => {
    btn.addEventListener('click', () => {
      showSection('home');
    });
  });
}

function showSection(sectionId) {
  // Hide all main sections
  document.querySelectorAll('.main-section').forEach(section => {
    section.style.display = 'none';
  });
  
  // Hide/show hero section
  const heroSection = document.querySelector('.hero-intro');
  
  if (sectionId === 'home') {
    heroSection.style.display = 'block';
  } else {
    heroSection.style.display = 'none';
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.style.display = 'block';
    }
  }
}

// Background image slider for body
(function() {
  const bgImages = [
    'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&w=1200&q=80', // Jobs
    'https://images.pexels.com/photos/1679825/pexels-photo-1679825.jpeg?auto=compress&w=1200&q=80', // Events
    'https://images.pexels.com/photos/1679826/pexels-photo-1679826.jpeg?auto=compress&w=1200&q=80', // Parties
    'https://images.pexels.com/photos/1267358/pexels-photo-1267358.jpeg?auto=compress&w=1200&q=80' // Beer
  ];
  let idx = 0;
  const bgDiv = document.querySelector('.background-slider');
  function setBg() {
    if (bgDiv) {
      bgDiv.style.backgroundImage = `url('${bgImages[idx]}')`;
      idx = (idx + 1) % bgImages.length;
    }
  }
  setBg();
  setInterval(setBg, 1000);
})();
 
// 1. Fresher Jobs (using FakeJobs-Api)
handleSection({
  sectionId: 'jobs-section',
  apiUrl: 'https://fresher-jobs-1.onrender.com/scrape-jobs',
  searchPlaceholder: 'Search jobs...',
  imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80',
  sectionDesc: 'Find the latest fresher jobs in Goa. Browse opportunities, company details, and apply directly!',
  parseFn: data => (Array.isArray(data) ? data : data.jobs || []).map(job => ({
    title: job.title || 'No Title',
    desc: job.description || '',
    meta: [job.type, job.location, job.salary],
    link: job.link || job.url || (job.company && job.company.contactEmail ? `mailto:${job.company.contactEmail}` : ''),
    extra: {
      'Company': job.company && job.company.name,
      'Company Description': job.company && job.company.description,
      'Contact Email': job.company && job.company.contactEmail,
      'Contact Phone': job.company && job.company.contactPhone
    }
  }))
});
      
// 2. Goa Events
handleSection({
  sectionId: 'events-section',
  apiUrl: 'https://goa-events-api.onrender.com/api/events',
  searchPlaceholder: 'Search events...',
  imageUrl: 'https://bizbracket.in/wp-content/uploads/2025/01/Events-in-Goa.jpg',
  sectionDesc: 'Discover upcoming events in Goa. Music, culture, and more! All details and links included.',
  parseFn: data => (Array.isArray(data) ? data : data.events || []).map(ev => ({
    title: ev.name || 'No Name',
    desc: '',
    meta: [ev.date, ev.location || ev.venue],
    link: ev.url || ev.link,
    extra: ev.price ? { 'Price': ev.price } : {}
  }))
});
 
// 3. Goa Beer Prices (was Food Trends)
handleSection({
  sectionId: 'food-section',
  apiUrl: 'https://nbgbgip8s1.execute-api.ap-south-1.amazonaws.com/goa',
  searchPlaceholder: 'Search parties...',
  imageUrl: 'https://th.bing.com/th/id/OIP.oaVIsqzvTqYbWxLkuDOz7AHaE7?w=260&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  sectionDesc: 'Get ready for the hottest parties in Goa! Find details about venues, timings, artists, and everything you need for an unforgettable night out.',
  parseFn: data => (Array.isArray(data) ? data : data.events || []).map(ev => ({
    title: ev.name || 'No Name',
    desc: '',
    meta: [ev.date, ev.location || ev.venue],
    link: ev.url || ev.link,
    extra: ev.price ? { 'Price': ev.price } : {}
  }))
});
 
// 4. Goa Parties (show all fields)
handleSection({
  sectionId: 'parties-section',
  apiUrl: 'https://gxsmq33rec.execute-api.eu-north-1.amazonaws.com/goa',
  searchPlaceholder: 'Search beer prices...',
  imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.NwdPVT9bKyWLbIpcmhbaTQHaEO?w=306&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  sectionDesc: 'Explore the latest trending beer prices in Goa. Find your favorite brands, bottle sizes, and prices for your next chill session!',
  parseFn: data => (Array.isArray(data) ? data : data.parties || []).map(pt => {
    const { name, title, description, desc, price, volume, link, url, ...rest } = pt;
    // Compose extra fields with all remaining API fields and commonly used ones
    const extra = { ...rest };
    if (price) extra['Price'] = price;
    if (volume) extra['Volume'] = volume;
    return {
      title: name || title || 'No Name',
      desc: description || desc || '',
      meta: [],
      link: link || url,
      extra
    };
  })
});

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing navigation...');
  initNavigation();
  
  // Initially show home section
  showSection('home');
  
  console.log('Axzora Live Data Portal initialized successfully!');
});