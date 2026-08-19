(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const u of r.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function i(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(t){if(t.ep)return;t.ep=!0;const r=i(t);fetch(t.href,r)}})();function v(e,o){let i=o.getFullYear()-e.getFullYear(),n=o.getMonth()-e.getMonth();return o.getDate()<e.getDate()&&n--,n<0&&(i--,n+=12),{years:i,months:n}}function h(e,o,i,n){const t=e%10,r=e%100;return t===1&&r!==11?o:t>=2&&t<=4&&(r<12||r>14)?i:n}function L(){const{years:e}=v(new Date(1991,11,2),new Date);return`${e} ${h(e,"год","года","лет")}`}function b(){const{years:e,months:o}=v(new Date(2021,5,1),new Date),i=e?`${e} ${h(e,"год","года","лет")}`:"",n=o?` ${o} ${h(o,"месяц","месяца","месяцев")}`:"";return(i+n).trim()}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("age-value"),o=document.getElementById("exp-value");e&&(e.textContent=L()),o&&(o.textContent=b())});const s=document.getElementById("matrix-rain"),c=s.getContext("2d");function x(){s.width=window.innerWidth,s.height=window.innerHeight}x();window.addEventListener("resize",x);const S=`アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*/=%"'#&_(),.;:?!\\|{}<>[]^~`,g=S.split(""),d=14,M=Math.floor(s.width/d),l=new Array(M).fill(1);function A(){c.fillStyle="rgba(10, 10, 10, 0.05)",c.fillRect(0,0,s.width,s.height),c.fillStyle="#00ff41",c.font=`${d}px monospace`;for(let e=0;e<l.length;e++){const o=g[Math.floor(Math.random()*g.length)],i=e*d,n=l[e]*d;c.fillText(o,i,n),n>s.height&&Math.random()>.975&&(l[e]=0),l[e]++}}setInterval(A,50);const p=document.querySelectorAll(".nav-link"),T=document.querySelectorAll(".terminal-section"),a=document.querySelector(".nav-toggle"),w=document.querySelector(".nav-links");a.addEventListener("click",()=>{const e=w.classList.toggle("open");a.classList.toggle("active",e),a.setAttribute("aria-expanded",String(e))});function q(){w.classList.remove("open"),a.classList.remove("active"),a.setAttribute("aria-expanded","false")}p.forEach(e=>{e.addEventListener("click",o=>{o.preventDefault();const i=e.getAttribute("data-section");q(),p.forEach(t=>t.classList.remove("active")),e.classList.add("active"),T.forEach(t=>t.classList.remove("active"));const n=document.getElementById(i);n&&(n.classList.add("active"),window.scrollTo({top:0,behavior:"smooth"}),setTimeout(()=>{n.querySelectorAll(".fade-in").forEach(t=>{t.classList.add("visible")}),I(n)},100))})});function I(e){e.querySelectorAll(".skill-bar").forEach((i,n)=>{const t=i.getAttribute("data-level"),r=i.querySelector(".bar-fill");r&&(r.style.width="0%",setTimeout(()=>{r.style.width=t+"%"},200+n*100))})}setTimeout(()=>{document.querySelectorAll(".terminal-section.active .fade-in").forEach(e=>{e.classList.add("visible")})},500);document.querySelectorAll(".glitch-text").forEach(e=>{e.addEventListener("mouseenter",()=>{e.style.animation="none",e.offsetHeight,e.style.animation=""})});function $(){const e=document.querySelector(".glitch-text");e&&(e.style.textShadow=`
      ${Math.random()*4-2}px 0 rgba(255,0,0,0.7),
      ${Math.random()*-4+2}px 0 rgba(0,255,255,0.7)
    `,setTimeout(()=>{e.style.textShadow="0 0 10px rgba(0, 255, 65, 0.5)"},100))}setInterval($,5e3);const y=['echo "Готов к сотрудничеству"','echo "Welcome to the Matrix"','echo "Follow the white rabbit"'];let f=0;function E(){const e=document.querySelector(".hero-status .typing-text");if(e){let t=function(){n<i.length&&(e.textContent+=i[n],n++,setTimeout(t,50+Math.random()*50))};var o=t;e.textContent="";const i=y[f];let n=0;t(),f=(f+1)%y.length}}E();setInterval(E,6e3);const m=[],D=8;document.addEventListener("mousemove",e=>{const o=document.createElement("div");o.style.cssText=`
    position: fixed;
    left: ${e.clientX}px;
    top: ${e.clientY}px;
    width: 4px;
    height: 4px;
    background: var(--green);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    opacity: 0.6;
    transition: opacity 0.5s ease;
  `,document.body.appendChild(o),m.push(o),m.length>D&&m.shift().remove(),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),500)},100)});console.log(`
%c╔══════════════════════════════════════╗
║                                      ║
║   Welcome to the Matrix, Neo.        ║
║   There is no spoon.                 ║
║                                      ║
║   Булатов Илья Александрович         ║
║   Frontend / Fullstack Developer     ║
║   v1.0.0                             ║
║                                      ║
╚══════════════════════════════════════╝
`,"color: #00ff41; font-family: monospace; font-size: 12px;");
