(function () {
  var BASE_URL = 'https://haxportfolio.netlify.app';

  // Defer JSON-LD injection until DOM ready
  function injectJSONLD() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    var pageName = path.replace('.html', '');
    if (pageName === '' || pageName === 'index') pageName = 'home';

    var pageTitles = {
      home: 'Harshil HAX | Front-End Developer & AI Engineer - Rajkot, Gujarat',
      about: 'About Harshil HAX - AI Engineer, Front-End Developer & Builder',
      work: 'Projects & Case Studies | Harshil HAX Portfolio',
      skills: 'Web Development Services | Harshil HAX - Front-End & AI Engineering',
      experience: 'Experience & Timeline | Harshil HAX - AI Engineer & Developer',
      contact: 'Contact Harshil HAX | Freelance Web Developer & AI Engineer'
    };

    var title = pageTitles[pageName] || pageTitles.home;

    // Person Schema
    var personSchema = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Harshil HAX (Visapara)",
      "alternateName": "Harshil HAX",
      "givenName": "Harshil",
      "familyName": "Visapara",
      "honorificSuffix": "HAX",
      "url": BASE_URL,
      "sameAs": [
        "https://github.com/haxdev07",
        "https://www.instagram.com/hax.dev07",
        "https://www.linkedin.com/in/harshil-hax", 
        "https://whatsapp.com/channel/0029Vb6aNp13bbV2AABXIw25",
        "https://veda-hax-dev.blogspot.com"
      ],
      "jobTitle": "Front-End Developer & AI Engineer",
      "description": "Computer Science Engineering student, AI Engineer, and builder from Rajkot, Gujarat, India. Building clean, modern web interfaces and intelligent systems.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Rajkot",
        "addressRegion": "Gujarat",
        "addressCountry": "India"
      },
      "email": "hax.dev07@gmail.com",
      "knowsAbout": ["Front-End Development", "Artificial Intelligence", "Web Development", "UI/UX Design", "Python", "JavaScript", "HTML", "CSS", "Flask", "React"],
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "SLTIET, Rajkot"
      },
      "birthPlace": {
        "@type": "City",
        "name": "Rajkot"
      },
      "mainEntityOfPage": BASE_URL,
      "image": BASE_URL + "/assets/images/harshil.jpeg"
    };

    // WebSite Schema
    var websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Harshil HAX Portfolio",
      "alternateName": "HAX Portfolio",
      "url": BASE_URL,
      "description": "Professional portfolio of Harshil HAX — Front-End Developer, AI Engineer, and builder from Rajkot, Gujarat.",
      "author": {
        "@type": "Person",
        "name": "Harshil HAX"
      },
      "about": {
        "@type": "Thing",
        "name": "Web Development & Artificial Intelligence"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": BASE_URL + "/?s={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    };

    // BreadcrumbList
    var breadcrumbItems = [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL }
    ];
    var displayNames = {
      about: 'About Me',
      work: 'Projects',
      skills: 'Services',
      experience: 'Experience',
      contact: 'Contact'
    };
    if (pageName !== 'home' && displayNames[pageName]) {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": displayNames[pageName],
        "item": BASE_URL + '/' + path
      });
    }
    var breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbItems
    };

    var schemas = [personSchema, websiteSchema, breadcrumbSchema];

    // Add Service schema on services page
    if (pageName === 'skills') {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "HAX Web Development Services",
        "url": BASE_URL + "/skills.html",
        "provider": {
          "@type": "Person",
          "name": "Harshil HAX"
        },
        "description": "Professional front-end development, UI/UX design, responsive web design, web application interfaces, creative visuals, and deployment services.",
        "areaServed": "Worldwide",
        "serviceType": ["Frontend Development", "UI/UX Design", "Responsive Design", "Web App Interfaces", "Creative Visuals", "Deployment & Hosting"]
      });
    }

    schemas.forEach(function (s) {
      var script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(s);
      document.head.appendChild(script);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectJSONLD);
  } else {
    injectJSONLD();
  }
})();
