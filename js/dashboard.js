document.addEventListener('DOMContentLoaded',()=>{
const userData=JSON.parse(sessionStorage.getItem('currentUser'));
if(!userData){window.location.href='signin.html';return}
document.getElementById('userNameDisplay').textContent=userData.name;
document.getElementById('userEmailDisplay').textContent=userData.email;
document.getElementById('userAvatar').textContent=userData.name.charAt(0).toUpperCase();
const hour=new Date().getHours();
const g=document.getElementById('greetingText');
if(g){g.textContent=hour<12?'Good Morning':hour<18?'Good Afternoon':'Good Evening'}

// sidebar toggle with icon switch
const sidebarToggle=document.getElementById('sidebarToggle');
const sidebar=document.getElementById('sidebar');
const sidebarClose=document.getElementById('sidebarClose');
function updateToggleIcon() {
    if(!sidebarToggle) return;
    const menuIcon = sidebarToggle.querySelector('.icon-menu');
    const closeIcon = sidebarToggle.querySelector('.icon-close');
    if(sidebar.classList.contains('open')) {
        if(menuIcon) menuIcon.style.display='none';
        if(closeIcon) closeIcon.style.display='block';
    } else {
        if(menuIcon) menuIcon.style.display='block';
        if(closeIcon) closeIcon.style.display='none';
    }
}
if(sidebarToggle&&sidebar){
    sidebarToggle.addEventListener('click',e=>{
        e.stopPropagation();
        sidebar.classList.toggle('open');
        updateToggleIcon();
    });
    if(sidebarClose){
        sidebarClose.addEventListener('click',()=>{
            sidebar.classList.remove('open');
            updateToggleIcon();
        });
    }
    document.addEventListener('click',e=>{
        if(window.innerWidth<=768&&!sidebar.contains(e.target)&&e.target!==sidebarToggle){
            sidebar.classList.remove('open');
            updateToggleIcon();
        }
    });
    sidebar.querySelectorAll('.nav-item').forEach(l=>l.addEventListener('click',()=>{
        if(window.innerWidth<=768){
            sidebar.classList.remove('open');
            updateToggleIcon();
        }
    }));
}

// gallery
const galleryGrid=document.getElementById('galleryGrid');
if(galleryGrid&&userData.role==='viewer'){
const imgs=[{src:'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&fm=webp&fit=crop',caption:'Community Gathering'},{src:'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=400&fm=webp&fit=crop',caption:'Education Drive'},{src:'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&fm=webp&fit=crop',caption:'Tree Plantation'},{src:'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&fm=webp&fit=crop',caption:'Volunteer Work'},{src:'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&fm=webp&fit=crop',caption:'Health Camp'},{src:'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&fm=webp&fit=crop',caption:'Youth Workshop'},{src:'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=400&fm=webp&fit=crop',caption:'Feeding Program'},{src:'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&fm=webp&fit=crop',caption:'Clean Water'}];
const cats=['community','education','environment','community','health','education','community','environment'];
galleryGrid.innerHTML=imgs.map((img,i)=>`<div class="gallery-item" data-category="${cats[i]}"><img src="${img.src}" alt="${img.caption}" loading="lazy"><div class="gallery-item-caption">${img.caption}</div></div>`).join('');
document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.gallery-item').forEach(item=>{item.style.display=(f==='all'||item.dataset.category===f)?'block':'none'})}))
}
// admin counters
const metricsGrid=document.getElementById('metricsGrid');
if(metricsGrid&&userData.role==='admin'){
document.querySelectorAll('.metric-value').forEach(el=>{const target=parseInt(el.getAttribute('data-target'));if(!target)return;const step=target/94;let current=0;const update=()=>{current+=step;if(current<target){el.textContent=Math.floor(current).toLocaleString();requestAnimationFrame(update)}else{el.textContent=target.toLocaleString()}};const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){update();observer.unobserve(el)}})},{threshold:0.5});observer.observe(el)})
}
});