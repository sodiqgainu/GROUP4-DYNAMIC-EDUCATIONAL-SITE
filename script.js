// Course Data Structure
const coursesData = [
  {
    id: 1,
    title: 'JavaScript Fundamentals',
    category: 'programming',
    subcategory: 'web-development',
    level: 'beginner',
    duration: 'short',
    description:
      'Learn the basics of JavaScript programming, from variables and functions to DOM manipulation.',
    instructor: 'John Smith',
    rating: 4.8,
    students: 12500,
    price: 49.99,
    image: 'fa-js',
    topics: [
      'Variables',
      'Functions',
      'Arrays',
      'Objects',
      'DOM Manipulation',
      'Events',
    ],
    prerequisites: 'Basic HTML knowledge',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-15',
  },
  {
    id: 2,
    title: 'Python for Data Science',
    category: 'data-science',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'medium',
    description:
      'Master Python programming for data analysis, visualization, and machine learning.',
    instructor: 'Sarah Johnson',
    rating: 4.9,
    students: 8900,
    price: 89.99,
    image: 'fa-python',
    topics: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Data Analysis',
      'Machine Learning Basics',
    ],
    prerequisites: 'Basic programming knowledge',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-20',
  },
  {
    id: 3,
    title: 'React.js Complete Guide',
    category: 'web-development',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'medium',
    description:
      'Build modern web applications with React.js, including hooks, state management, and routing.',
    instructor: 'Mike Chen',
    rating: 4.7,
    students: 15600,
    price: 79.99,
    image: 'fa-react',
    topics: [
      'Components',
      'Hooks',
      'State Management',
      'Routing',
      'Redux',
      'Testing',
    ],
    prerequisites: 'JavaScript knowledge',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-18',
  },
  {
    id: 4,
    title: 'Algorithms and Data Structures',
    category: 'computer-science',
    subcategory: 'programming',
    level: 'advanced',
    duration: 'long',
    description:
      'Deep dive into algorithms, data structures, and problem-solving techniques for technical interviews.',
    instructor: 'Dr. Emily Brown',
    rating: 4.9,
    students: 7200,
    price: 99.99,
    image: 'fa-project-diagram',
    topics: [
      'Arrays',
      'Linked Lists',
      'Trees',
      'Graphs',
      'Sorting',
      'Dynamic Programming',
    ],
    prerequisites: 'Strong programming foundation',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-22',
  },
  {
    id: 5,
    title: 'HTML & CSS Bootcamp',
    category: 'web-development',
    subcategory: 'programming',
    level: 'beginner',
    duration: 'short',
    description:
      'Start your web development journey with HTML5, CSS3, and responsive design principles.',
    instructor: 'Alex Wilson',
    rating: 4.6,
    students: 18900,
    price: 39.99,
    image: 'fa-html5',
    topics: [
      'HTML5',
      'CSS3',
      'Responsive Design',
      'Flexbox',
      'Grid',
      'Animations',
    ],
    prerequisites: 'None',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-12',
  },
  {
    id: 6,
    title: 'Machine Learning Fundamentals',
    category: 'data-science',
    subcategory: 'computer-science',
    level: 'intermediate',
    duration: 'long',
    description:
      'Understand the core concepts of machine learning and build predictive models.',
    instructor: 'Dr. Robert Lee',
    rating: 4.8,
    students: 6800,
    price: 119.99,
    image: 'fa-brain',
    topics: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Neural Networks',
      'Deep Learning',
      'Model Evaluation',
    ],
    prerequisites: 'Python and statistics knowledge',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-25',
  },
  {
    id: 7,
    title: 'Node.js Backend Development',
    category: 'web-development',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'medium',
    description:
      'Build scalable backend applications with Node.js, Express, and MongoDB.',
    instructor: 'David Martinez',
    rating: 4.7,
    students: 9200,
    price: 69.99,
    image: 'fa-node-js',
    topics: [
      'Node.js',
      'Express',
      'MongoDB',
      'REST APIs',
      'Authentication',
      'Deployment',
    ],
    prerequisites: 'JavaScript knowledge',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-19',
  },
  {
    id: 8,
    title: 'Database Design and SQL',
    category: 'computer-science',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'medium',
    description:
      'Master database design principles and SQL for efficient data management.',
    instructor: 'Lisa Anderson',
    rating: 4.8,
    students: 7800,
    price: 59.99,
    image: 'fa-database',
    topics: [
      'Database Design',
      'SQL',
      'Normalization',
      'Indexes',
      'Transactions',
      'NoSQL',
    ],
    prerequisites: 'Basic programming knowledge',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-21',
  },
  {
    id: 9,
    title: 'iOS Development with Swift',
    category: 'mobile-development',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'long',
    description: 'Create native iOS applications using Swift and SwiftUI.',
    instructor: 'Tom Harris',
    rating: 4.6,
    students: 5400,
    price: 89.99,
    image: 'fa-apple',
    topics: [
      'Swift',
      'SwiftUI',
      'iOS Architecture',
      'Core Data',
      'Networking',
      'App Store Deployment',
    ],
    prerequisites: 'Programming experience',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-23',
  },
  {
    id: 10,
    title: 'Android Development with Kotlin',
    category: 'mobile-development',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'long',
    description: 'Build modern Android apps using Kotlin and Jetpack Compose.',
    instructor: 'Jennifer White',
    rating: 4.7,
    students: 6100,
    price: 84.99,
    image: 'fa-android',
    topics: [
      'Kotlin',
      'Jetpack Compose',
      'Android Architecture',
      'Room Database',
      'Retrofit',
      'Material Design',
    ],
    prerequisites: 'Programming experience',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-24',
  },
  {
    id: 11,
    title: 'Computer Science Fundamentals',
    category: 'computer-science',
    subcategory: 'theory',
    level: 'beginner',
    duration: 'medium',
    description:
      'Explore the fundamental concepts of computer science, from binary to algorithms.',
    instructor: 'Dr. James Taylor',
    rating: 4.9,
    students: 11200,
    price: 54.99,
    image: 'fa-laptop-code',
    topics: [
      'Binary Systems',
      'Logic Gates',
      'Computer Architecture',
      'Operating Systems',
      'Networks',
      'Security',
    ],
    prerequisites: 'None',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-16',
  },
  {
    id: 12,
    title: 'Web Security and Ethical Hacking',
    category: 'computer-science',
    subcategory: 'security',
    level: 'advanced',
    duration: 'medium',
    description:
      'Learn web security principles and ethical hacking techniques to protect applications.',
    instructor: 'Chris Roberts',
    rating: 4.8,
    students: 4500,
    price: 94.99,
    image: 'fa-shield-alt',
    topics: [
      'OWASP Top 10',
      'XSS',
      'SQL Injection',
      'Authentication',
      'Encryption',
      'Penetration Testing',
    ],
    prerequisites: 'Web development experience',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-26',
  },
  {
    id: 13,
    title: 'Vue.js 3 Complete Course',
    category: 'web-development',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'medium',
    description:
      'Master Vue.js 3 including Composition API, Vuex, and modern Vue development practices.',
    instructor: 'Anna Kowalski',
    rating: 4.7,
    students: 7800,
    price: 74.99,
    image: 'fa-vuejs',
    topics: [
      'Vue 3 Fundamentals',
      'Composition API',
      'Vuex',
      'Vue Router',
      'Testing',
      'Deployment',
    ],
    prerequisites: 'JavaScript knowledge',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-27',
  },
  {
    id: 14,
    title: 'Blockchain Development',
    category: 'programming',
    subcategory: 'emerging-tech',
    level: 'advanced',
    duration: 'long',
    description:
      'Build decentralized applications and smart contracts using Ethereum and Solidity.',
    instructor: 'Marcus Chen',
    rating: 4.6,
    students: 3200,
    price: 129.99,
    image: 'fa-link',
    topics: [
      'Blockchain Basics',
      'Solidity Programming',
      'Smart Contracts',
      'DApps',
      'Web3.js',
      'DeFi',
    ],
    prerequisites: 'Strong programming background',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-28',
  },
  {
    id: 15,
    title: 'UI/UX Design Fundamentals',
    category: 'design',
    subcategory: 'web-development',
    level: 'beginner',
    duration: 'short',
    description:
      'Learn the principles of user interface and user experience design for modern applications.',
    instructor: 'Sophie Turner',
    rating: 4.8,
    students: 9600,
    price: 54.99,
    image: 'fa-palette',
    topics: [
      'Design Principles',
      'Color Theory',
      'Typography',
      'Wireframing',
      'Prototyping',
      'User Research',
    ],
    prerequisites: 'None',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-29',
  },
  {
    id: 16,
    title: 'Docker and Kubernetes',
    category: 'computer-science',
    subcategory: 'devops',
    level: 'advanced',
    duration: 'medium',
    description:
      'Master containerization and orchestration for modern application deployment.',
    instructor: 'David Park',
    rating: 4.9,
    students: 5400,
    price: 109.99,
    image: 'fa-docker',
    topics: [
      'Docker Fundamentals',
      'Container Management',
      'Kubernetes Basics',
      'Service Mesh',
      'CI/CD',
      'Monitoring',
    ],
    prerequisites: 'Linux and command line experience',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-30',
  },
  {
    id: 17,
    title: 'TypeScript Masterclass',
    category: 'programming',
    subcategory: 'web-development',
    level: 'intermediate',
    duration: 'short',
    description:
      "Level up your JavaScript with TypeScript's powerful type system and modern features.",
    instructor: 'Rachel Green',
    rating: 4.7,
    students: 11200,
    price: 64.99,
    image: 'fa-code',
    topics: [
      'Type System',
      'Interfaces',
      'Generics',
      'Decorators',
      'Advanced Types',
      'Project Setup',
    ],
    prerequisites: 'JavaScript proficiency',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-01-31',
  },
  {
    id: 18,
    title: 'Flutter Mobile Development',
    category: 'mobile-development',
    subcategory: 'programming',
    level: 'intermediate',
    duration: 'medium',
    description:
      'Build beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.',
    instructor: 'James Wilson',
    rating: 4.8,
    students: 6800,
    price: 79.99,
    image: 'fa-mobile-alt',
    topics: [
      'Dart Programming',
      'Flutter Widgets',
      'State Management',
      'Navigation',
      'API Integration',
      'Deployment',
    ],
    prerequisites: 'Programming experience',
    certificate: true,
    language: 'English',
    lastUpdated: '2024-02-01',
  },
];

// Global variables
let currentCourses = [...coursesData];
let filteredCourses = [...coursesData];
let displayedCourses = 6;

// DOM Elements
const coursesGrid = document.getElementById('courses-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const levelFilter = document.getElementById('level-filter');
const durationFilter = document.getElementById('duration-filter');
const courseModal = document.getElementById('course-modal');
const modalBody = document.getElementById('modal-body');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
  renderCourses(currentCourses.slice(0, displayedCourses));
  setupEventListeners();
  addScrollEffects();
  setupGestures();
  setupScrollAnimations();
  addInteractiveElements();
  setupCountUpAnimations();
});

// Setup event listeners
function setupEventListeners() {
  // Mobile menu toggle
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Search functionality - typing only filters, doesn't scroll
  searchInput.addEventListener('input', debounce(performSearch, 300));
  searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      performSearch();
    }
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Modal close on outside click
  window.addEventListener('click', function (e) {
    if (e.target === courseModal) {
      closeModal();
    }
  });

  // Escape key to close modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && courseModal.style.display === 'block') {
      closeModal();
    }
  });
}

// Render courses
function renderCourses(courses) {
  coursesGrid.innerHTML = '';

  if (courses.length === 0) {
    coursesGrid.innerHTML = `
            <div class="no-courses">
                <i class="fas fa-search"></i>
                <h3>No courses found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
    return;
  }

  courses.forEach((course, index) => {
    const courseCard = createCourseCard(course, index);
    coursesGrid.appendChild(courseCard);
  });
}

// Create course card element
function createCourseCard(course, index) {
  const card = document.createElement('div');
  card.className = 'course-card';
  card.style.animationDelay = `${index * 0.1}s`;
  card.onclick = () => showCourseDetails(course);

  card.innerHTML = `
        <div class="course-image">
            <i class="fab ${course.image}"></i>
        </div>
        <div class="course-content">
            <span class="course-category">${formatCategory(course.category)}</span>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span class="course-duration">
                    <i class="fas fa-clock"></i>
                    ${formatDuration(course.duration)}
                </span>
                <span class="course-level">
                    <i class="fas fa-signal"></i>
                    ${capitalizeFirst(course.level)}
                </span>
            </div>
            <div class="course-rating">
                <div class="stars">
                    ${generateStars(course.rating)}
                </div>
                <span>${course.rating} (${course.students.toLocaleString()} students)</span>
            </div>
            <div class="course-price">
                <strong>$${course.price}</strong>
                ${course.certificate ? '<i class="fas fa-certificate" title="Certificate Available"></i>' : ''}
            </div>
        </div>
    `;

  return card;
}

// Show course details in modal
function showCourseDetails(course) {
  modalBody.innerHTML = `
        <div class="course-detail">
            <div class="course-header">
                <div class="course-icon">
                    <i class="fab ${course.image}"></i>
                </div>
                <div class="course-info">
                    <h2>${course.title}</h2>
                    <div class="course-meta-detail">
                        <span class="course-category">${formatCategory(course.category)}</span>
                        <span class="course-level">
                            <i class="fas fa-signal"></i>
                            ${capitalizeFirst(course.level)}
                        </span>
                        <span class="course-duration">
                            <i class="fas fa-clock"></i>
                            ${formatDuration(course.duration)}
                        </span>
                    </div>
                </div>
            </div>
            
            <div class="course-stats">
                <div class="stat">
                    <i class="fas fa-star"></i>
                    <div>
                        <strong>${course.rating}</strong>
                        <span>Rating</span>
                    </div>
                </div>
                <div class="stat">
                    <i class="fas fa-users"></i>
                    <div>
                        <strong>${course.students.toLocaleString()}</strong>
                        <span>Students</span>
                    </div>
                </div>
                <div class="stat">
                    <i class="fas fa-dollar-sign"></i>
                    <div>
                        <strong>$${course.price}</strong>
                        <span>Price</span>
                    </div>
                </div>
                ${
                  course.certificate
                    ? `
                <div class="stat">
                    <i class="fas fa-certificate"></i>
                    <div>
                        <strong>Yes</strong>
                        <span>Certificate</span>
                    </div>
                </div>
                `
                    : ''
                }
            </div>
            
            <div class="course-description-full">
                <h3>About this course</h3>
                <p>${course.description}</p>
            </div>
            
            <div class="course-topics">
                <h3>What you'll learn</h3>
                <ul>
                    ${course.topics.map((topic) => `<li><i class="fas fa-check"></i> ${topic}</li>`).join('')}
                </ul>
            </div>
            
            <div class="course-instructor">
                <h3>Instructor</h3>
                <div class="instructor-info">
                    <div class="instructor-avatar">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <div>
                        <strong>${course.instructor}</strong>
                        <p>Expert in ${course.category}</p>
                    </div>
                </div>
            </div>
            
            <div class="course-details">
                <div class="detail-item">
                    <strong>Prerequisites:</strong>
                    <span>${course.prerequisites}</span>
                </div>
                <div class="detail-item">
                    <strong>Language:</strong>
                    <span>${course.language}</span>
                </div>
                <div class="detail-item">
                    <strong>Last Updated:</strong>
                    <span>${formatDate(course.lastUpdated)}</span>
                </div>
            </div>
            
            <div class="course-actions">
                <button class="btn btn-primary" onclick="enrollCourse(${course.id})">
                    <i class="fas fa-shopping-cart"></i> Enroll Now
                </button>
                <button class="btn btn-secondary" onclick="addToWishlist(${course.id})">
                    <i class="fas fa-heart"></i> Add to Wishlist
                </button>
            </div>
        </div>
    `;

  courseModal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
  courseModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Search functionality
function performSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === '') {
    filteredCourses = [...coursesData];
  } else {
    filteredCourses = coursesData.filter(
      (course) =>
        course.title.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm) ||
        course.instructor.toLowerCase().includes(searchTerm) ||
        course.topics.some((topic) => topic.toLowerCase().includes(searchTerm)),
    );
  }

  applyFilters();
}

// Search and scroll function - only for search button click
function searchAndScroll() {
  performSearch();
  document
    .getElementById('courses')
    .scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Filter courses
function filterCourses() {
  applyFilters();
}

// Apply all filters
function applyFilters() {
  let filtered = [...filteredCourses];

  // Category filter
  const categoryValue = categoryFilter.value;
  if (categoryValue !== 'all') {
    filtered = filtered.filter((course) => course.category === categoryValue);
  }

  // Level filter
  const levelValue = levelFilter.value;
  if (levelValue !== 'all') {
    filtered = filtered.filter((course) => course.level === levelValue);
  }

  // Duration filter
  const durationValue = durationFilter.value;
  if (durationValue !== 'all') {
    filtered = filtered.filter((course) => course.duration === durationValue);
  }

  currentCourses = filtered;
  renderCourses(currentCourses.slice(0, displayedCourses));
}

// Load more courses
function loadMoreCourses() {
  displayedCourses += 6;
  renderCourses(currentCourses.slice(0, displayedCourses));

  if (displayedCourses >= currentCourses.length) {
    document.querySelector('.load-more-container').style.display = 'none';
  }
}

// Utility functions
function formatCategory(category) {
  return category
    .split('-')
    .map((word) => capitalizeFirst(word))
    .join(' ');
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDuration(duration) {
  const durations = {
    short: '1-4 weeks',
    medium: '5-12 weeks',
    long: '13+ weeks',
  };
  return durations[duration] || duration;
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  let stars = '';

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }

  if (halfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }

  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return stars;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Scroll effects
function addScrollEffects() {
  const header = document.querySelector('.header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
      header.style.background = 'rgba(255, 255, 255, 0.85)';
      header.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
    } else {
      header.style.background = 'rgba(255, 255, 255, 0.75)';
      header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
    }
  });
}

// Gesture support
function setupGestures() {
  let touchStartX = 0;
  let touchEndX = 0;

  // Swipe gestures for modal
  courseModal.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  });

  courseModal.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
      closeModal(); // Swipe left to close
    }
  }

  // Hover effects for course cards
  document.addEventListener('mouseover', function (e) {
    if (e.target.closest('.course-card')) {
      e.target.closest('.course-card').style.transform =
        'translateY(-8px) scale(1.02)';
    }
  });

  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('.course-card')) {
      e.target.closest('.course-card').style.transform =
        'translateY(0) scale(1)';
    }
  });
}

// Navigation functions
function scrollToCourses() {
  document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
}

function showSearch() {
  // Scroll to search section
  document
    .getElementById('search-section')
    .scrollIntoView({ behavior: 'smooth', block: 'center' });
  // Focus on the search input after scrolling
  setTimeout(() => {
    document.getElementById('search-input').focus();
  }, 500);
}

// Course actions (placeholder functions)
function enrollCourse(courseId) {
  const course = coursesData.find((c) => c.id === courseId);
  showNotification(`Successfully enrolled in ${course.title}!`, 'success');
  closeModal();
}

function addToWishlist(courseId) {
  const course = coursesData.find((c) => c.id === courseId);
  showNotification(`${course.title} added to wishlist!`, 'info');
}

// Contact form handler
function handleContactForm(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);

  // Simulate form submission
  showNotification(
    "Your message has been sent successfully! We'll get back to you soon.",
    'success',
  );
  form.reset();
}

// Newsletter form handler
function handleNewsletter(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.querySelector('input[type="email"]').value;

  // Simulate newsletter subscription
  showNotification(
    `Thank you for subscribing with ${email}! You'll receive our latest updates.`,
    'success',
  );
  form.reset();
}

// Notification system
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => notification.classList.add('show'), 100);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(400px);
        transition: transform 0.3s ease-out;
        max-width: 350px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        border-left: 4px solid #10b981;
        color: #059669;
    }
    
    .notification-info {
        border-left: 4px solid #3b82f6;
        color: #1d4ed8;
    }
    
    .course-detail {
        max-width: 100%;
    }
    
    .course-header {
        display: flex;
        gap: 20px;
        margin-bottom: 30px;
        align-items: center;
    }
    
    .course-icon {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        border-radius: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 2rem;
    }
    
    .course-info h2 {
        margin: 0 0 10px 0;
        color: var(--text-dark);
    }
    
    .course-meta-detail {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
    }
    
    .course-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
        padding: 20px;
        background: var(--bg-light);
        border-radius: 10px;
    }
    
    .stat {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .stat i {
        font-size: 1.5rem;
        color: var(--primary-color);
    }
    
    .stat div {
        display: flex;
        flex-direction: column;
    }
    
    .stat strong {
        font-size: 1.2rem;
        color: var(--text-dark);
    }
    
    .stat span {
        font-size: 0.9rem;
        color: var(--text-light);
    }
    
    .course-description-full,
    .course-topics,
    .course-instructor,
    .course-details {
        margin-bottom: 30px;
    }
    
    .course-description-full h3,
    .course-topics h3,
    .course-instructor h3 {
        margin-bottom: 15px;
        color: var(--text-dark);
    }
    
    .course-topics ul {
        list-style: none;
        padding: 0;
    }
    
    .course-topics li {
        padding: 8px 0;
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .course-topics li i {
        color: #10b981;
    }
    
    .instructor-info {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .instructor-avatar {
        width: 50px;
        height: 50px;
        background: var(--bg-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-light);
    }
    
    .course-details {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    
    .detail-item {
        display: flex;
        gap: 10px;
    }
    
    .detail-item strong {
        min-width: 120px;
        color: var(--text-dark);
    }
    
    .course-actions {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
        padding-top: 20px;
        border-top: 1px solid var(--border-color);
    }
    
    .course-price {
        margin-top: 15px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 1.2rem;
        color: var(--text-dark);
    }
    
    .course-price i {
        color: #10b981;
    }
    
    .no-courses {
        text-align: center;
        padding: 60px 20px;
        color: var(--text-light);
    }
    
    .no-courses i {
        font-size: 4rem;
        margin-bottom: 20px;
        opacity: 0.5;
    }
    
    .no-courses h3 {
        margin-bottom: 10px;
        color: var(--text-dark);
    }
`;

// Scroll animations setup
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all elements with scroll-animate class
  document.querySelectorAll('.scroll-animate').forEach((el) => {
    observer.observe(el);
  });

  // Add scroll-animate class to relevant elements
  document
    .querySelectorAll(
      '.course-card, .feature, .testimonial, .stat-item, .contact-item',
    )
    .forEach((el) => {
      el.classList.add('scroll-animate');
    });
}

// Add interactive elements
function addInteractiveElements() {
  // Add interactive class to buttons and links
  document.querySelectorAll('.btn, .nav-link, .course-card').forEach((el) => {
    el.classList.add('interactive');
  });

  // Add stagger animation classes
  document.querySelectorAll('.course-card').forEach((el, index) => {
    el.classList.add('stagger-item');
  });

  // Add glow effect to primary buttons
  document.querySelectorAll('.btn-primary').forEach((el) => {
    el.classList.add('glow-effect');
  });
}

// Countup Animation
function setupCountUpAnimations() {
  const countUpElements = document.querySelectorAll('.countup');

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px',
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const target = parseInt(element.getAttribute('data-target'));
        const suffix = element.getAttribute('data-suffix') || '';

        animateCountUp(element, target, suffix);
        observer.unobserve(element);
      }
    });
  }, observerOptions);

  countUpElements.forEach((el) => observer.observe(el));
}

function animateCountUp(element, target, suffix) {
  const duration = 2000; // 2 seconds
  const startTime = performance.now();
  const startValue = 0;

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function for smooth animation
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);

    const currentValue = Math.floor(
      startValue + (target - startValue) * easeOutQuart,
    );

    // Format large numbers with commas
    const formattedValue = currentValue.toLocaleString();
    element.textContent = formattedValue + suffix;

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      element.textContent = target.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(updateCount);
}

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
