// Smooth scrolling for navigation links
const navLinks = document.querySelectorAll('.nav_link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Smooth scrolling for "Contact Me" button
const contactButton = document.querySelector('.button');

contactButton.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = contactButton.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
});

// Contact form submission
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    console.log('Form submitted:', { name, email, message });

    // Clear the form
    contactForm.reset();
});

// Dynamically load project data
const projectsContainer = document.querySelector('.projects_container');

fetch('projects.json')
    .then(response => response.json())
    .then(data => {
        data.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.classList.add('project_card');

            projectCard.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="project_img">
                <h3 class="project_title">${project.title}</h3>
                <p class="project_description">${project.description}</p>
                <a href="${project.viewLink}" class="project_link">View Project</a>
                <a href="${project.sourceLink}" class="project_link">Source Code</a>
            `;

            projectsContainer.appendChild(projectCard);
        });
    });

// Animate sections on scroll
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => {
    observer.observe(section);
});
