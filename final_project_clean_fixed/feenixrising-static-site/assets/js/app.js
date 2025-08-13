// Small enhancements: mobile menu, reveal on scroll, current year
const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear()

const menuBtn = document.querySelector('.menu')
const navLinks = document.querySelector('.nav-links')
if (menuBtn) {
  menuBtn.addEventListener('click', ()=>{
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex'
  })
}

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in')
      observer.unobserve(e.target)
    }
  })
},{threshold:0.12})

document.querySelectorAll('.section, .card, .svc, .about-media img').forEach(el=>{
  el.classList.add('reveal'); observer.observe(el)
})
