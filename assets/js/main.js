const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
const menuButton=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav-links");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const isOpen=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(isOpen));});}
document.querySelectorAll(".achievement").forEach(button=>{button.addEventListener("click",()=>{const detail=document.querySelector("#achievement-detail");if(detail)detail.textContent=button.dataset.detail;});});
