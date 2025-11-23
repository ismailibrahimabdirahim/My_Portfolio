// Portfolio Data - Easy to edit
const portfolioData = {
    skills: [
      {
        category: "web",
        title: "Web Development",
        icon: "fas fa-code",
        skills: ["JavaScript", "HTML", "CSS", "PHP", "Python"]
      },
      {
        category: "mobile",
        title: "Mobile Development",
        icon: "fas fa-mobile-alt",
        skills: ["React Native", "Expo"]
      },
      {
        category: "database",
        title: "Databases & Tools",
        icon: "fas fa-database",
        skills: ["Oracle", "MySQL", "Git", "GitHub"]
      },
      {
        category: "design",
        title: "Design & Graphics",
        icon: "fas fa-palette",
        skills: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Motion Graphics"]
      }
    ],
    projects: [
      {
        id: 1,
        title: "Expense Tracker",
        description: "A comprehensive PHP-based application to track personal expenses with detailed reporting features, category management, and financial insights.",
        tech: ["PHP", "MySQL", "JavaScript", "CSS", "Bootstrap"],
        category: "web",
        github: "https://github.com/ismailibrahimabdirahim/Expense-manager-Tracker",
        image: "Expense.png",
        status: "completed"
      },
      {
        id: 2,
        title: "Weather App",
        description: "A beautiful JavaScript application that displays current weather conditions and 7-day forecasts with interactive maps and location-based services.",
        tech: ["JavaScript", "HTML", "CSS", "API", "Chart.js"],
        category: "web",
        github: "https://github.com/ismailibrahimabdirahim/weather-app",
        image: "Weather.png",
        status: "completed"
      },
      {
        id: 3,
        title: "Wedding Planner System",
        description: "A complete Python application to help plan and manage wedding events with vendor management, guest lists, and budget tracking.",
        tech: ["Python", "Tkinter", "SQLite", "Pandas"],
        category: "other",
        github: "https://github.com/ismailibrahimabdirahim/Simple_wedding_plannerSystem",
        image: "Wedding.png",
        status: "completed"
      },
      {
        id: 4,
        title: "Minimart Project",
        description: "A complete point-of-sale system for small retail stores with inventory management, sales tracking, and customer management features.",
        tech: ["Java", "MySQL", "Swing", "Jasper Reports"],
        category: "other",
        github: "https://github.com/ismailibrahimabdirahim/Minimart-Project",
        image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        status: "completed"
      },
      {
        id: 5,
        title: "Image Processing",
        description: "Advanced application for image manipulation and filtering with support for various formats and real-time preview features.",
        tech: ["Python", "OpenCV", "NumPy", "Matplotlib"],
        category: "other",
        github: "https://github.com/ismailibrahimabdirahim/image-and-video-processing",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        status: "completed"
      },
      {
        id: 6,
        title: "Hand-Tracking Project",
        description: "Computer vision application for real-time hand gesture recognition and tracking with machine learning capabilities.",
        tech: ["Python", "OpenCV", "MediaPipe", "TensorFlow"],
        category: "other",
        github: "https://github.com/ismailibrahimabdirahim/Hand-Tracking",
        image: "HandTracking.png",
        status: "completed"
      },
      {
        id: 7,
        title: "ToDo List App",
        description: "A feature-rich React Native mobile application for task management with categories, reminders, and synchronization.",
        tech: ["React Native", "Expo", "JavaScript", "AsyncStorage"],
        category: "mobile",
        github: "https://github.com/ismailibrahimabdirahim/Todo-list-app",
        image: "Todo.png",
        status: "completed"
      },
      {
        id: 8,
        title: "Note Taking App",
        description: "Modern mobile application for creating, organizing, and sharing notes with rich text editing and cloud backup.",
        tech: ["React Native", "Expo", "Firebase", "Redux"],
        category: "mobile",
        github: "#",
        image: "notetaking.png",
        status: "completed"
      },
      {
        id: 9,
        title: "Ju Hub",
        description: "Comprehensive university resource system for students and faculty with course management, announcements, and collaboration tools.",
        tech: ["Node.js (Express / NestJS)", "MySQL", "TypeScript", "jQuery", "Tailwind CSS"],
        category: "web",
        github: "#",
        image: "ju.jpeg",
        status: "in-progress"
      },
      {
        id: 10,
        title: "BMI Calculator",
        description: "A sleek mobile app to calculate Body Mass Index with personalized health recommendations and progress tracking.",
        tech: ["React Native", "Expo", "JavaScript", "Chart.js"],
        category: "mobile",
        github: "https://github.com/ismailibrahimabdirahim/BMI-calculator-app",
        image: "BMI.png",
        status: "completed"
      },
      {
        id: 11,
        title: "Contact-Management System",
        description: "A robust C# application for managing personal and business contacts with advanced search and grouping capabilities.",
        tech: ["C#", ".NET", "SQL Server", "Entity Framework"],
        category: "other",
        github: "https://github.com/ismailibrahimabdirahim/Contact-management-system",
        image: "Contact.png",
        status: "completed"
      },
      {
        id: 12,
        title: "JU Lab Student Problem Feedback System",
        description: "Efficient system for students to report and track lab-related issues with automated notifications and resolution tracking.",
        tech: ["Node.js (Express / NestJS)", "MySQL", "TypeScript", "jQuery", "Tailwind CSS"],
        category: "web",
        github: "#",
        image: "Lab.jpg",
        status: "in-progress"
      },
      {
        id: 13,
        title: "Hotel Database Project",
        description: "Comprehensive Oracle database system for hotel management with room booking, guest services, and billing modules.",
        tech: ["Oracle", "SQL", "PL/SQL", "Forms", "Reports"],
        category: "other",
        github: "https://github.com/ismailibrahimabdirahim/Hotel_Database",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        status: "completed"
      },
      {
        id: 14,
        title: "Maslah Arts System Project",
        description: "Comprehensive Php  system for Arts management I am part of the development team working on the Maslah Arts System, contributing to both its design and core functionality ",
        tech: ["PHP", "MSQL", "HTML", "CSS", "JS"],
        category: "other",
        github: "#",
        image: "MaslahArts.jpg",
        status: "completed"
      }
    ]
  };
  
  // DOM Elements
  const navMenu = document.getElementById('nav-menu');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelectorAll('.nav-link');
  const themeToggle = document.getElementById('theme-toggle');
  const skillsContainer = document.querySelector('.skills-container');
  const skillsFilterBtns = document.querySelectorAll('.skills-filter .filter-btn');
  const projectsGrid = document.querySelector('.projects-grid');
  const projectsFilterBtns = document.querySelectorAll('.projects-filter .filter-btn');
  const contactForm = document.getElementById('contact-form');
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBody = document.querySelector('.modal-body');
  const toast = document.getElementById('toast');
  const currentYear = document.getElementById('current-year');
  
  // Current Year
  currentYear.textContent = new Date().getFullYear();
  
  // Theme Toggle - DARK MODE DEFAULT
  function initTheme() {
    // Set dark mode as default
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  }
  
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  }
  
  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
  }
  
  // Mobile Navigation
  function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  }
  
  function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  // Active Navigation Link
  function setActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }
  
  // Counting Animation
  function startCountingAnimation() {
    const stats = document.querySelectorAll('.stat h3');
    
    stats.forEach(stat => {
      const target = parseInt(stat.textContent);
      const duration = 2000; // 2 seconds
      const step = target / (duration / 16); // 60fps
      let current = 0;
      
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        stat.textContent = Math.floor(current);
      }, 16);
    });
  }
  
  // Skills Filtering
  function filterSkills(category) {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  }
  
  // Projects Filtering
  function filterProjects(category) {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category || 
          (category === 'in-progress' && card.dataset.status === 'in-progress')) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  }
  
  // Render Skills
  function renderSkills() {
    skillsContainer.innerHTML = '';
    
    portfolioData.skills.forEach(skill => {
      const skillCard = document.createElement('div');
      skillCard.className = 'skill-card fade-in';
      skillCard.dataset.category = skill.category;
      
      const skillTags = skill.skills.map(tag => 
        `<span class="skill-tag">${tag}</span>`
      ).join('');
      
      skillCard.innerHTML = `
        <div class="skill-header">
          <i class="${skill.icon} skill-icon"></i>
          <h3>${skill.title}</h3>
        </div>
        <div class="skill-tags">
          ${skillTags}
        </div>
      `;
      
      skillsContainer.appendChild(skillCard);
    });
    
    // Initialize fade-in animations for skills
    initScrollAnimations();
  }
  
  // Render Projects
  function renderProjects() {
    projectsGrid.innerHTML = '';
    
    portfolioData.projects.forEach(project => {
      const projectCard = document.createElement('div');
      projectCard.className = 'project-card fade-in';
      projectCard.dataset.category = project.category;
      projectCard.dataset.status = project.status;
      
      const techTags = project.tech.map(tech => 
        `<span class="project-tag">${tech}</span>`
      ).join('');
      
      const badges = project.status === 'in-progress' ? 
        '<div class="project-badges"><div class="badge badge-in-progress">In Progress</div></div>' : '';
      
      projectCard.innerHTML = `
        <div class="project-image">
          <img src="${project.image}" alt="${project.title}" loading="lazy">
        </div>
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-tags">
            ${techTags}
          </div>
          ${badges}
          <div class="project-actions">
            <button class="btn btn-primary view-project" data-id="${project.id}">View</button>
            <a href="${project.github}" class="btn btn-secondary" target="_blank" ${project.github === '#' ? 'style="pointer-events: none; opacity: 0.6;"' : ''}>GitHub</a>
          </div>
        </div>
      `;
      
      projectsGrid.appendChild(projectCard);
    });
    
    // Add event listeners to view buttons
    document.querySelectorAll('.view-project').forEach(button => {
      button.addEventListener('click', () => {
        const projectId = parseInt(button.dataset.id);
        openProjectModal(projectId);
      });
    });
    
    // Initialize fade-in animations for projects
    initScrollAnimations();
  }
  
  // Open Project Modal
  function openProjectModal(projectId) {
    const project = portfolioData.projects.find(p => p.id === projectId);
    
    if (!project) return;
    
    const techTags = project.tech.map(tech => 
      `<span class="project-tag">${tech}</span>`
    ).join('');
    
    const badges = project.status === 'in-progress' ? 
      '<div class="badge badge-in-progress">In Progress</div>' : '';
    
    modalBody.innerHTML = `
      <div class="modal-image">
        <img src="${project.image}" alt="${project.title}">
      </div>
      <h2 class="modal-title">${project.title}</h2>
      ${badges}
      <p class="modal-description">${project.description}</p>
      <div class="modal-tech">
        ${techTags}
      </div>
      <div class="modal-actions">
        <a href="${project.github}" class="btn btn-primary" target="_blank" ${project.github === '#' ? 'style="pointer-events: none; opacity: 0.6;"' : ''}>View on GitHub</a>
        <button class="btn btn-secondary" id="modal-close-btn">Close</button>
      </div>
    `;
    
    // Set modal attributes for accessibility
    projectModal.setAttribute('aria-hidden', 'false');
    projectModal.setAttribute('aria-modal', 'true');
    
    // Show modal
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add event listener to close button inside modal
    document.getElementById('modal-close-btn').addEventListener('click', closeProjectModal);
    
    // Trap focus inside modal
    trapFocus(projectModal);
  }
  
  // Close Project Modal
  function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset modal attributes for accessibility
    projectModal.setAttribute('aria-hidden', 'true');
    projectModal.setAttribute('aria-modal', 'false');
  }
  
  // Focus trap for modal
  function trapFocus(modal) {
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    function handleTabKey(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    }
    
    modal.addEventListener('keydown', handleTabKey);
    firstElement.focus();
    
    // Remove event listener when modal is closed
    return () => modal.removeEventListener('keydown', handleTabKey);
  }
  
  // Form Validation
  function validateForm() {
    const fields = [
      { id: 'name', errorId: 'name-error', message: 'Name is required' },
      { id: 'email', errorId: 'email-error', message: 'Email is required' },
      { id: 'subject', errorId: 'subject-error', message: 'Subject is required' },
      { id: 'message', errorId: 'message-error', message: 'Message is required' }
    ];
    
    // Reset previous errors
    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = document.getElementById(field.errorId);
      const formGroup = input.closest('.form-group');
      
      formGroup.classList.remove('error');
      error.textContent = '';
    });
    
    // Validate fields in order
    for (const field of fields) {
      const input = document.getElementById(field.id);
      const value = input.value.trim();
      
      if (!value) {
        const error = document.getElementById(field.errorId);
        const formGroup = input.closest('.form-group');
        
        formGroup.classList.add('error');
        error.textContent = field.message;
        input.focus();
        
        // Add shake animation
        input.style.animation = 'none';
        setTimeout(() => {
          input.style.animation = 'shake 0.5s ease-in-out';
        }, 10);
        
        return false;
      }
      
      // Additional email validation
      if (field.id === 'email' && !isValidEmail(value)) {
        const error = document.getElementById(field.errorId);
        const formGroup = input.closest('.form-group');
        
        formGroup.classList.add('error');
        error.textContent = 'Please enter a valid email address';
        input.focus();
        
        // Add shake animation
        input.style.animation = 'none';
        setTimeout(() => {
          input.style.animation = 'shake 0.5s ease-in-out';
        }, 10);
        
        return false;
      }
    }
    
    return true;
  }
  
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // Form Submission - WhatsApp Integration
  function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };
    
    // Create WhatsApp message
    const whatsappMessage = `*New Contact Form Submission*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone || 'Not provided'}%0A*Subject:* ${formData.subject}%0A%0A*Message:*%0A${formData.message}`;
    
    // Your WhatsApp number (international format without +)
    const whatsappNumber = '252615825058';
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Show success toast
    showToast('Redirecting to WhatsApp...');
    
    // Reset form
    contactForm.reset();
  }
  
  // Show Toast
  function showToast(message) {
    const toastMessage = toast.querySelector('.toast-message');
    toastMessage.textContent = message;
    
    toast.classList.add('active');
    
    setTimeout(() => {
      toast.classList.remove('active');
    }, 4000);
  }
  
  // Scroll Animations
  function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Start counting animation when about section is visible
          if (entry.target.closest('#about')) {
            setTimeout(() => {
              startCountingAnimation();
            }, 500);
          }
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
      observer.observe(element);
    });
  }
  
  // Event Listeners
  document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme - DARK MODE DEFAULT
    initTheme();
    
    // Render dynamic content
    renderSkills();
    renderProjects();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Skills filtering
    skillsFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        skillsFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterSkills(btn.dataset.filter);
      });
    });
    
    // Projects filtering
    projectsFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        projectsFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterProjects(btn.dataset.filter);
      });
    });
    
    // Form submission
    contactForm.addEventListener('submit', handleFormSubmit);
    
    // Modal close
    modalClose.addEventListener('click', closeProjectModal);
    
    // Close modal on outside click
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeProjectModal();
      }
    });
    
    // Active nav link on scroll
    window.addEventListener('scroll', setActiveNavLink);
    
    // Start counting animation when page loads
    setTimeout(() => {
      startCountingAnimation();
    }, 1000);
  });