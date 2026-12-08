const menu=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
if(menu&&nav){menu.addEventListener('click',()=>nav.classList.toggle('open'));}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
document.querySelectorAll('form[data-demo]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();alert('感谢您的留言！这是网站原型，表单尚未连接后台。');form.reset();}));
