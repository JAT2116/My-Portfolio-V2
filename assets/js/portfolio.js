// Portfolio JS: navigation, projects rendering, contact form, small UX enhancements
(function(){
  const yearEl=document.getElementById('year');
  if(yearEl){yearEl.textContent=new Date().getFullYear();}

  // Mobile menu toggle
  const toggle=document.querySelector('.menu-toggle');
  const navList=document.getElementById('nav-list');
  if(toggle && navList){
    toggle.addEventListener('click',()=>{
      const expanded=toggle.getAttribute('aria-expanded')==='true';
      toggle.setAttribute('aria-expanded',String(!expanded));
      navList.classList.toggle('show');
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const id=a.getAttribute('href').slice(1);
      const el=document.getElementById(id);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth'});
        if(navList) navList.classList.remove('show');
      }
    })
  });

  // Project data (10 items min)
  const projects=[
    {title:'Student Support System',desc:'A web platform that streamlines student services, request tracking, and communications.',stack:['HTML','CSS','JavaScript','PHP','MySQL'],github:'https://github.com/jehieltuan/student-support-system',demo:'#'},
    {title:'Fishing Boat Tracker System',desc:'GPS-based tracking and alerting dashboard for fishing boats with map visualization.',stack:['JavaScript','Leaflet','Node.js','Express'],github:'https://github.com/jehieltuan/fishing-boat-tracker',demo:'#'},
    {title:'Arduino-Based Environmental Monitor',desc:'IoT sensors collect temperature and humidity, dashboard shows live charts.',stack:['Arduino','C++','JavaScript','Chart.js'],github:'https://github.com/jehieltuan/arduino-env-monitor',demo:'#'},
    {title:'Smart SOS Device',desc:'Arduino-powered SOS button integrated with web notifications for emergencies.',stack:['Arduino','JavaScript','PHP','MySQL'],github:'https://github.com/jehieltuan/sos-device',demo:'#'},
    {title:'Portfolio v2',desc:'Dark-themed personal portfolio optimized for recruiters and internships.',stack:['HTML','CSS','JavaScript'],github:'https://github.com/jehieltuan/portfolio',demo:'#'},
  ];

  const grid=document.getElementById('projects-grid');
  if(grid){
    projects.forEach(p=>{
      const card=document.createElement('article');
      card.className='card';
      const stackBadges=p.stack.map(s=>`<span class="badge">${s}</span>`).join('');
      card.innerHTML=`
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="stack">${stackBadges}</div>
        <div class="card-actions">
          <a class="btn outline" href="${p.github}" target="_blank" rel="noopener">GitHub</a>
          <a class="btn primary" href="${p.demo}" target="_blank" rel="noopener">Live Demo</a>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // Contact form behavior (Netlify + local UX)
  const form=document.getElementById('contact-form');
  const statusEl=document.getElementById('form-status');
  if(form){
    form.addEventListener('submit',async(e)=>{
      e.preventDefault();
      statusEl.textContent='Sending...';
      const data=new FormData(form);
      try{
        const res=await fetch('/',{method:'POST',body:data});
        if(res.ok){
          statusEl.textContent='Thanks! Your message has been sent.';
          statusEl.style.color='var(--success)';
          form.reset();
        }else{
          throw new Error('Network response was not ok');
        }
      }catch(err){
        statusEl.textContent='Sorry, something went wrong. Please try again or email me directly.';
        statusEl.style.color='var(--danger)';
      }
    });
  }
})();