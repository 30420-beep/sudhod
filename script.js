const pages=[['index.html','หน้าแรก'],['about.html','ประวัติ'],['projects.html','ผลงาน'],['activities.html','กิจกรรม'],['contact.html','ติดต่อ']];
const cur=location.pathname.split('/').pop()||'index.html';
const links=pages.map(([h,t])=>`<a href="${h}" class="px-4 py-2 rounded-full text-sm ${h===cur?'bg-purple-600 text-white':'text-purple-900 hover:bg-purple-100'}">${t}</a>`).join('');
document.getElementById('nav').innerHTML=`<div class="max-w-6xl mx-auto flex items-center justify-between px-4 py-3"><a href="index.html" class="font-semibold text-purple-700">สรนันท์ • Portfolio</a><nav class="hidden md:flex gap-1">${links}</nav><button id="mb" class="md:hidden text-2xl" aria-label="menu">☰</button></div><div id="mm" class="hidden md:hidden"><div class="flex flex-col px-4 pb-3">${links}</div></div>`;
document.getElementById('mb').onclick=()=>document.getElementById('mm').classList.toggle('hidden');
document.getElementById('foot').innerHTML=`<p>© 2026 นางสาวสรนันท์ ทองเหลือง · โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p><p class="mt-1 opacity-70">Student Portfolio สำหรับ TCAS รอบ Portfolio</p>`;
// รูปแตก -> แสดงภาพแทน
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&!i.dataset.f){i.dataset.f=1;i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#EDE9FE"/><text x="50%" y="50%" text-anchor="middle" fill="#7C3AED" font-size="28">รูปภาพ</text></svg>')}},true);
// กรองผลงาน
const btns=document.querySelectorAll('.f'),cards=document.querySelectorAll('.card');
btns.forEach(b=>b.onclick=()=>{btns.forEach(x=>x.className='f px-4 py-2 rounded-full bg-white text-purple-700 border border-purple-200');b.className='f px-4 py-2 rounded-full bg-purple-600 text-white border border-purple-600';cards.forEach(c=>c.classList.toggle('hidden',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f))});
// Modal
const m=document.getElementById('modal');
if(m){document.querySelectorAll('.open').forEach(b=>b.onclick=()=>{const c=b.closest('.card');
m.querySelector('img').src=c.dataset.img.replace('w=800','w=1400');m.querySelector('h3').textContent=c.dataset.title;m.querySelector('p').textContent=c.dataset.desc;m.classList.remove('hidden');m.classList.add('flex')});
m.onclick=e=>{if(e.target===m||e.target.id==='x'){m.classList.add('hidden');m.classList.remove('flex')}}}
// Lightbox
const lb=document.getElementById('lightbox');
if(lb){document.querySelectorAll('.lb').forEach(i=>i.onclick=()=>{lb.querySelector('img').src=i.src.replace('w=800','w=1600');lb.classList.remove('hidden');lb.classList.add('flex')});
lb.onclick=()=>{lb.classList.add('hidden');lb.classList.remove('flex')}}
