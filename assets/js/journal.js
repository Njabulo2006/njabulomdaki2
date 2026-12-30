(function(){
 const items=window.JOURNAL_ITEMS||[]; const facts=window.DID_YOU_KNOW||[];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function cards(){const host=document.getElementById('research-grid');if(!host)return;host.innerHTML=items.map(x=>`<article class="card research-card"><div class="visual"><span class="tag">${esc(x.tag)}</span></div><div class="pad"><div class="meta">${esc(x.category)} · ${esc(x.read)} · ${esc(x.date)}</div><h3>${esc(x.title)}</h3><p>${esc(x.deck)}</p><div class="source">${x.source.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">Original source ↗</a>`).join(' · ')}</div><a class="more" href="article.html?id=${encodeURIComponent(x.id)}">Read research note →</a></div></article>`).join('');}
 function fact(){const el=document.getElementById('fact-text');if(!el||!facts.length)return;let n=Number(sessionStorage.getItem('mdakiFact')||'-1');n=(n+1)%facts.length;sessionStorage.setItem('mdakiFact',String(n));el.textContent=facts[n];}
 document.addEventListener('DOMContentLoaded',()=>{cards();fact();const b=document.getElementById('next-fact');if(b)b.addEventListener('click',fact);});
})();
