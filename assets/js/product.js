(()=>{
const id=new URLSearchParams(location.search).get('id'),p=PRODUCTS.find(p=>p.id===id),box=$('#product');
if(!p){box.innerHTML='<section><h1>Product not found</h1><a class="btn" href="shop">Shop all products</a></section>';$('#related').parentElement.hidden=$('#recent').parentElement.hidden=true;return}
document.title=`${p.name} | H&C Beauty Supply`;
const off=p.inStock?'':'disabled',cat=CATEGORIES[p.category];
const DOTS={Rose:'#c9797f',Berry:'#8e2451',Nude:'#c99a80',Pink:'#f08cb4',Red:'#b3132b',Black:'#1c1718',Blush:'#f3cdd5'};
const colour=p.variants.some(v=>DOTS[v]),label=colour?'Colour':p.category==='wigs'?'Length':'Size';
const dot=v=>DOTS[v]?`<i style="background:${DOTS[v]}"></i>`:'';
const acc=(t,x,o)=>x?`<details ${o?'open':''}><summary>${t}</summary><p>${x}</p></details>`:'';
let variant=p.variants[0]||'';
box.innerHTML=`<nav class="crumbs" aria-label="Breadcrumb"><a href="./">Home</a> / <a href="shop">Shop</a> / <a href="shop?category=${p.category}">${cat}</a> / <span aria-current="page">${p.name}</span></nav>
<section class="pdp"><div class="gallery-v"><div class="thumbs">${p.images.map((s,i)=>`<button data-img="${s}" aria-label="Show image ${i+1}" aria-pressed="${!i}"><img src="${s}" alt=""></button>`).join('')}</div><div class="stage-p"><img id="main-img" src="${p.images[0]}" alt="${p.name}" width="900" height="1100">${colour?`<span id="bigdot" style="background:${DOTS[variant]}" aria-hidden="true"></span>`:''}</div></div>
<div><h4 class="kicker">${cat}</h4><h1>${p.name}</h1><p class="price">${price(p)}</p><p class="${p.inStock?'ok':'no'}">${p.inStock?'In stock':'Sold out'}</p><p>${p.description}</p>
${variant?`<p class="optlabel">${label}: <span id="chosen">${variant}</span></p><div class="opts">${p.variants.map((v,i)=>`<button data-v="${v}" aria-pressed="${!i}">${dot(v)}${v}</button>`).join('')}</div>`:''}
<div class="buyrow"><div class="step"><button data-step="-1" aria-label="Decrease quantity">−</button><input id="qty" type="number" min="1" max="99" value="1" aria-label="Quantity"><button data-step="1" aria-label="Increase quantity">+</button></div><button class="btn dk" id="add" ${off}>Add to bag</button>${heart(p.id)}</div>
<button class="btn line wide-btn" id="buy" ${off}>Buy now</button><p><small>Payment isn’t connected yet. Buy now takes you to your cart.</small></p>
${acc('Description',p.description,true)}${acc('Benefits',p.benefits)}${acc('Ingredients and specifications',p.specifications)}${acc('How to use',p.usage)}${acc('Shipping and returns','See our <a href="shipping-policy">shipping</a> and <a href="returns-policy">returns</a> pages.')}</div></section>
<div class="stickybar"><div>${p.name}<br><strong>${money(p.price)}</strong></div><button class="btn dk" data-go ${off}>Add to bag</button></div>`;
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,press=s=>box.querySelectorAll(s).forEach(x=>x.setAttribute('aria-pressed',x===b));
 if(d.img){$('#main-img').src=d.img;press('[data-img]')}
 if(d.v){variant=d.v;$('#chosen').textContent=d.v;press('[data-v]');if($('#bigdot'))$('#bigdot').style.background=DOTS[d.v]}
 if(d.step)$('#qty').value=Math.max(1,Math.min(99,(+$('#qty').value||1)+ +d.step));
 if('go' in d)$('#add').click();
 if(b.id==='add'||b.id==='buy'){Cart.add(p.id,variant,+$('#qty').value);if(b.id==='buy')location.href='cart';else toast('Added to bag')}});
fill('#related',[...PRODUCTS.filter(x=>x.id!==p.id&&x.category===p.category),...PRODUCTS.filter(x=>x.category!==p.category)].slice(0,4));
const seen=store.get('recent');fill('#recent',seen.filter(x=>x!==id).map(x=>PRODUCTS.find(p=>p.id===x)).filter(Boolean).slice(0,4));
store.set('recent',[id,...seen.filter(x=>x!==id)].slice(0,8));
document.querySelectorAll('#related .card,#recent .card').forEach(c=>{const x=PRODUCTS.find(p=>p.id===c.querySelector('[data-add]').dataset.add);c.querySelector('small').textContent=CATEGORIES[x.category]});
document.body.classList.add('has-bar');
})();
