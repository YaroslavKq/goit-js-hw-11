import{a as f,S as d,i as c}from"./assets/vendor-BezXTN6Z.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const a of t.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function s(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(e){if(e.ep)return;e.ep=!0;const t=s(e);fetch(e.href,t)}})();const g="40538003-a69e71f72cedcb2a8af9fb674",h="https://pixabay.com/api/";function y(o){const r={key:g,q:o,image_type:"photo",orientation:"horizontal",safesearch:"true"};return f.get(h,{params:r}).then(s=>s.data)}const u=document.querySelector(".gallery"),i=document.querySelector(".loader"),b=new d(".gallery a",{captionsData:"alt",captionDelay:250});function L(o){const r=o.map(({webformatURL:s,largeImageURL:n,tags:e,likes:t,views:a,comments:p,downloads:m})=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${n}">
            <img class="gallery-image" src="${s}" alt="${e}" />
          </a>
          <div class="info-panel">
            <p class="info-item"><b>Likes</b><span>${t}</span></p>
            <p class="info-item"><b>Views</b><span>${a}</span></p>
            <p class="info-item"><b>Comments</b><span>${p}</span></p>
            <p class="info-item"><b>Downloads</b><span>${m}</span></p>
          </div>
        </li>
      `).join("");u.insertAdjacentHTML("beforeend",r),b.refresh()}function P(){u.innerHTML=""}function S(){i&&i.classList.remove("is-hidden")}function l(){i&&i.classList.add("is-hidden")}const w=document.querySelector(".form");w.addEventListener("submit",q);function q(o){o.preventDefault();const r=o.currentTarget,s=r.elements["search-text"].value.trim();if(s===""){c.warning({title:"Warning",message:"Please enter a search term!",position:"topRight"});return}P(),S(),y(s).then(n=>{const e=n.hits;if(e.length===0){c.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"}),l(),r.reset();return}L(e),l(),r.reset()}).catch(n=>{console.error("Fetch error:",n),c.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"}),l()})}
//# sourceMappingURL=index.js.map
