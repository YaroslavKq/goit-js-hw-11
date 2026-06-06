import{a as f,S as m,i as c}from"./assets/vendor-BezXTN6Z.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const a of t.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function n(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(e){if(e.ep)return;e.ep=!0;const t=n(e);fetch(e.href,t)}})();const d="40538003-a69e71f72cedcb2a8af9fb674",g="https://pixabay.com/api/";function h(s){const r={key:d,q:s,image_type:"photo",orientation:"horizontal",safesearch:"true"};return f.get(g,{params:r}).then(n=>n.data)}const l=document.querySelector(".gallery"),i=document.querySelector(".loader"),y=new m(".gallery a",{captionsData:"alt",captionDelay:250});function b(s){const r=s.map(({webformatURL:n,largeImageURL:o,tags:e,likes:t,views:a,comments:u,downloads:p})=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${o}">
            <img class="gallery-image" src="${n}" alt="${e}" />
          </a>
          <div class="info-panel">
            <p class="info-item"><b>Likes</b><span>${t}</span></p>
            <p class="info-item"><b>Views</b><span>${a}</span></p>
            <p class="info-item"><b>Comments</b><span>${u}</span></p>
            <p class="info-item"><b>Downloads</b><span>${p}</span></p>
          </div>
        </li>
      `).join("");l.insertAdjacentHTML("beforeend",r),y.refresh()}function L(){l.innerHTML=""}function P(){i&&i.classList.remove("is-hidden")}function S(){i&&i.classList.add("is-hidden")}const w=document.querySelector(".form");w.addEventListener("submit",q);function q(s){s.preventDefault();const r=s.currentTarget,n=r.elements["search-text"].value.trim();if(n===""){c.warning({title:"Warning",message:"Please enter a search term!",position:"topRight"});return}L(),P(),h(n).then(o=>{const e=o.hits;if(!e||e.length===0){c.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}b(e)}).catch(o=>{console.error("Fetch error:",o),c.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"})}).finally(()=>{S(),r.reset()})}
//# sourceMappingURL=index.js.map
