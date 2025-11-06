const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
const body = document.body;

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', !expanded);
  nav.setAttribute('aria-expanded', !expanded);
});


document.addEventListener('click', (e) => {
  if (nav?.classList.contains('show') && 
      !nav.contains(e.target) && 
      !toggle.contains(e.target)) {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('show');
    body.style.overflow = '';
  }
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if(id && id !== '#'){
      e.preventDefault();
      const target = document.querySelector(id);
      if (target) {
        
        if (nav?.classList.contains('show')) {
          toggle.setAttribute('aria-expanded','false');
          nav.classList.remove('show');
          body.style.overflow = '';
        }
        
        
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});


document.querySelector('.contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  
  
  const inputs = e.target.querySelectorAll('input, textarea');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#ff4757';
      isValid = false;
      
      
      setTimeout(() => {
        input.style.borderColor = '';
      }, 3000);
    }
  });
  
  if (isValid) {

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Gönderildi';
    submitBtn.disabled = true;
    
   
    setTimeout(() => {
      e.target.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 3000);
  }
});



const appData = {
  services: [
    {
      id: 1,
      icon: "fas fa-laptop-code",
      title: "Kurumsal Web Site Tasarımı",
      description: "Kurumlara özel, hızlı ve SEO dostu web siteleri.",
 
    },
    {
      id: 2,
      icon: "fas fa-mobile-alt",
      title: "Mobil Uygulama Geliştirme",
      description: "iOS/Android için performanslı mobil uygulamalar.",
  
    },
    {
      id: 3,
      icon: "fas fa-cogs",
      title: "Özel Yazılım Geliştirme",
      description: "İş süreçlerinize uygun çözümler ve otomasyonlar.",
    
    },
    {
      id: 4,
      icon: "fas fa-chart-line",
      title: "Dijital Pazarlama & Google Ads",
      description: "Sosyal medya yönetimi ve reklam kampanyaları.",
   
    },
    {
      id: 5,
      icon: "fas fa-palette",
      title: "Markalaşma & Grafik Tasarım",
      description: "Logo, grafik tasarım ve marka tescili çözümleri.",
 
    },
    {
      id: 6,
      icon: "fas fa-shopping-cart",
      title: "E-Ticaret Çözümleri",
      description: "Online satış ve ürün yönetim sistemleri.",
    
    },
    {
      id: 7,
      icon: "fas fa-gamepad",
      title: "Unity Oyun Geliştirme",
      description: "3D/2D oyun geliştirme ve yayınlama çözümleri.",
     
    }
  ],
  references: [
    {
      id: 1,
      name: "Firma 1",
      image: ""
    },
    {
      id: 2,
      name: "Firma 2",
      image: ""
    },
    {
      id: 3,
      name: "Firma 3",
      image: ""
    },
    {
      id: 4,
      name: "Firma 4",
      image: ""
    },
    {
      id: 5,
      name: "Firma 5",
      image: ""
    },
    {
      id: 6,
      name: "Firma 6",
      image: ""
    },
    {
      id: 7,
      name: "Firma 7",
      image: ""
    },
    {
      id: 8,
      name: "Firma 8",
      image: ""
    },
    {
      id: 9,
      name: "Firma 9",
      image: ""
    },
    {
      id: 10,
      name: "Firma 10",
      image: ""
    }
  ],
  projects: [
    { 
      id: 1,
      name: "AES Yapı ve Tasarım", 
      image: "./assets/images/e-ticaret-cozumleri.png",
      services: ["Web Tasarım", "Kurumsal Web Site"], 
      description: "Kurumsal web sitesi ve web tasarım alanında yaratıcı ve hareketli bir hizmet.", 
      link: "#" 
    },
    { 
      id: 2,
      name: "Su-Fi Lojistik", 
      image: "./assets/images/e-ticaret-cozumleri.png", 
      services: ["Web Tasarım", "Kurumsal Web Site"], 
      description: "Müşterimizin ihtiyaç ve istekleri doğrultusunda tasarlanmış bir kurumsal web sitesi.", 
      link: "#" 
    },
    { 
      id: 3,
      name: "Kaktüs Yazılım", 
      image: "./assets/images/e-ticaret-cozumleri.png", 
      services: ["Web Tasarım", "Dijital Pazarlama"], 
      description: "Kendi firmamızın örnek projeleri ve referans çalışmaları.", 
      link: "#" 
    },
    { 
      id: 4,
      name: "Sosyal Medya Yönetimi", 
      image: "./assets/images/e-ticaret-cozumleri.png", 
      services: ["Dijital Pazarlama"], 
      description: "Sosyal medya yönetimi.", 
      link: "#" 
    },
    { 
      id: 5,
      name: "Mobil Uygulama Geliştirme", 
      image: "./assets/images/e-ticaret-cozumleri.png",
      services: ["Mobil App"], 
      description: "iOS ve Android uygulamalar.", 
      link: "#" 
    }
  ],
      blogPosts : [
            {
                id: 1,
                title: "Web Geliştirmede 2023 Trendleri",
                date: "15 Ekim 2025",
                excerpt: "2025'te web geliştirme dünyasında öne çıkan trendleri ve teknolojileri inceledik.",
                image: "./assets/images/blog-sitesi-nedir.jpg",
                
                content: "Web geliştirme her geçen gün evrim geçiriyor. 2023'te özellikle Jamstack mimarisi, serverless fonksiyonlar ve yapay zeka entegrasyonları öne çıkıyor. Bu makalede, bu trendleri detaylıca inceliyoruz."
            },
            {
                id: 2,
                title: "Yapay Zeka ve Etik",
                date: "12 Ekim 2025",
                excerpt: "Yapay zeka teknolojilerinin gelişimiyle birlikte ortaya çıkan etik sorunları ele alıyoruz.",
                image: "./assets/images/blog-sitesi-nedir.jpg",
              
                content: "Yapay zeka teknolojileri hızla gelişirken, bu teknolojilerin etik kullanımı da giderek daha önemli hale geliyor. Bu yazıda, yapay zeka etiği konusunda dünyadaki gelişmeleri ve tartışmaları ele alıyoruz."
            },
            {
                id: 3,
                title: "React Native ile Mobil Geliştirme",
                date: "8 Ekim 2025",
                excerpt: "React Native kullanarak nasıl daha verimli mobil uygulamalar geliştirebileceğinizi anlatıyoruz.",
                image: "./assets/images/blog-sitesi-nedir.jpg",
                
                content: "React Native, cross-platform mobil uygulama geliştirme için en popüler framework'lerden biri. Bu makalede, React Native'in avantajlarını ve nasıl daha verimli kullanılabileceğini inceliyoruz."
            },
            {
                id: 4,
                title: "JavaScript'te Yeni Özellikler",
                date: "5 Ekim 2025",
                excerpt: "ES2022 ve sonrasında JavaScript'e eklenen yeni özelliklere göz atıyoruz.",
                image: "./assets/images/blog-sitesi-nedir.jpg",
                
                content: "JavaScript her yıl yeni özelliklerle güncellenmeye devam ediyor. Bu yazıda, son dönemde eklenen en kullanışlı özellikleri ve nasıl kullanıldıklarını örneklerle açıklıyoruz."
            },
            {
                id: 5,
                title: "Makine Öğrenmesi için Python",
                date: "1 Ekim 2025",
                excerpt: "Python, makine öğrenmesi ve veri bilimi için neden bu kadar popüler?",
                image: "./assets/images/blog-sitesi-nedir.jpg",
            
                content: "Python, makine öğrenmesi ve veri bilimi alanlarında en çok kullanılan programlama dillerinden biri. Bu makalede, Python'un bu alanlardaki popülerliğinin nedenlerini ve en çok kullanılan kütüphaneleri inceliyoruz."
            },
            {
                id: 6,
                title: "Flutter vs React Native",
                date: "28 Eylül 2025",
                excerpt: "İki popüler cross-platform framework'ü karşılaştırdık.",
                image: "./assets/images/blog-sitesi-nedir.jpg",
               
                content: "Cross-platform mobil geliştirme için iki popüler seçenek olan Flutter ve React Native'i performans, geliştirici deneyimi, topluluk desteği ve daha birçok açıdan karşılaştırdığımız bu yazıyı kaçırmayın."
            }
        ]
};


function loadServices() {
  const servicesContainer = document.getElementById('services-container');
  
  if (!servicesContainer) return;
  
  servicesContainer.innerHTML = appData.services.map(service => `
    <article class="card" data-service-id="${service.id}">
      <div class="card-icon">
        <i class="${service.icon}"></i>
      </div>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <a href="#iletisim" class="card-link">Teklif Al <i class="fas fa-arrow-right"></i></a>
    </article>
  `).join('');
}


function loadReferences() {
  const referencesContainer = document.getElementById('references-container');
  
  if (!referencesContainer) return;
  
  referencesContainer.innerHTML = appData.references.map(ref => `
    <div class="reference-card" data-reference-id="${ref.id}">
      <img src="${ref.image}" alt="${ref.name}">
    </div>
  `).join('');
}


function loadProjects() {
  const carouselContainer = document.querySelector('.projects-carousel');
  
  if (!carouselContainer) return;
  
  carouselContainer.innerHTML = appData.projects.map(project => `
    <div class="carousel-cell" data-project-id="${project.id}">
      <div class="project-card">
        <img src="${project.image}" alt="${project.name}">
        <div class="content">
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="services">${project.services.join(' / ')}</div>
          <a href="${project.link}" target="_blank" class="btn btn-primary">Web Sitesini Gör</a>
        </div>
      </div>
    </div>
  `).join('');

 
  if (typeof Flickity !== 'undefined') {
    new Flickity(carouselContainer, {
      cellAlign: 'left',
      contain: true,
      pageDots: true,
      wrapAround: true,
      autoPlay: 4000,
      prevNextButtons: true,
      imagesLoaded: true
    });
  }
}

  function loadBlogPosts() {
  const blogContainer = document.getElementById('blog-container');
  
  if (!blogContainer) return;
  
  blogContainer.innerHTML = appData.blogPosts.map(post => `
    <div class="carousel-cell" data-blog-id="${post.id}">
      <div class="blog-card">
        <img src="${post.image}" alt="${post.title}">
        <div class="content">
          <h3>${post.title}</h3>
          <p class="date">${post.date}</p>
          <p class="excerpt">${post.excerpt}</p>
          <button class="btn btn-primary read-more">Devamını Oku</button>
        </div>
      </div>
    </div>
  `).join('');
  
  
  if (typeof Flickity !== 'undefined') {
    const blogCarousel = new Flickity(blogContainer, {
      cellAlign: 'left',
      contain: true,
      pageDots: true,
      wrapAround: true,
      autoPlay: 4500,
      prevNextButtons: true,
      imagesLoaded: true
    });
  }
}
  
  document.querySelectorAll('.read-more').forEach(btn => {
    btn.addEventListener('click', function() {
      const blogId = this.closest('.carousel-cell').getAttribute('data-blog-id');
      const post = appData.blogPosts.find(p => p.id == blogId);
      
      if (post) {
       
        showBlogDetail(post);
      }
    });
  });


function showBlogDetail(post) {
  
  const modal = document.createElement('div');
  modal.className = 'blog-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close-modal">&times;</span>
      <img src="${post.image}" alt="${post.title}">
      <h2>${post.title}</h2>
      <p class="date">${post.date}</p>
      <div class="blog-content">${post.content}</div>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  
 
  modal.querySelector('.close-modal').addEventListener('click', () => {
    document.body.removeChild(modal);
    document.body.style.overflow = '';
  });
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
      document.body.style.overflow = '';
    }
  });
}

  
  

  



document.addEventListener("DOMContentLoaded", () => {

  loadServices();
  loadReferences();
  loadProjects();
loadBlogPosts();
  
 
  initAnimations();
});


function initAnimations() {
  const fadeElements = document.querySelectorAll('.card, .about-box, .contact-form, .reference-card, .project-card');
  
  const fadeInOnScroll = () => {
    fadeElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('fade-in', 'visible');
      }
    });
  };

  fadeInOnScroll();
  

  window.addEventListener('scroll', fadeInOnScroll);
}


document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    if (this.getAttribute('type') !== 'submit') {
      this.classList.add('loading');
      
     
      setTimeout(() => {
        this.classList.remove('loading');
      }, 1500);
    }
  });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });
  
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}


async function fetchDataFromAPI() {
  try {
    
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    console.log('API verileri:', data);
    
  
  } catch (error) {
    console.error('Veri çekme hatası:', error);
  }
}


function saveToLocalStorage() {
  localStorage.setItem('kaktusAppData', JSON.stringify(appData));
}

function loadFromLocalStorage() {
  const savedData = localStorage.getItem('kaktusAppData');
  if (savedData) {
    return JSON.parse(savedData);
  }
  return null;
}
