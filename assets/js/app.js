const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat('en',{style:'currency',currency:CURRENCY}).format(n);
const price=p=>money(p.price)+(p.originalPrice?`<s aria-label="Was ${money(p.originalPrice)}">${money(p.originalPrice)}</s>`:'');
const heart=id=>{const on=store.get('wish').includes(id);return `<button class="heart" data-wish="${id}" aria-pressed="${on}" aria-label="Wishlist">${on?'♥':'♡'}</button>`};
const card=p=>`<article class="card">${p.badge||p.originalPrice?`<span class="badge">${p.originalPrice?'Sale':''} ${p.badge}</span>`:''}${heart(p.id)}<a class="pic" href="product?id=${p.id}">${p.images.map((s,i)=>`<img src="${s}" alt="${i?'':p.name}" width="500" height="625" loading="lazy">`).join('')}</a><small>${p.brand}</small><h3><a href="product?id=${p.id}">${p.name}</a></h3><div>${price(p)}</div><button class="btn" data-add="${p.id}" ${p.inStock?'':'disabled'}>${p.inStock?'Quick add':'Sold out'}</button></article>`;
const fill=(sel,list)=>{const el=$(sel);if(el){el.innerHTML=list.map(card).join('');el.closest('section').hidden=!list.length&&sel==='#recent'}};
function toast(m){const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(t.timer);t.timer=setTimeout(()=>t.className='',3500)}
function renderCart(){
 const a=Cart.items();$('#count').textContent=a.reduce((n,i)=>n+i.qty,0);const el=$('#cart');if(!el)return;
 el.innerHTML=a.length?a.map((i,n)=>{const p=PRODUCTS.find(p=>p.id===i.id);return `<div class="line-item"><img src="${p.images[0]}" alt="${p.name}" width="80" height="100"><div><a href="product?id=${p.id}">${p.name}</a><div data-v></div><div>${money(p.price)} each, ${money(p.price*i.qty)} total</div><label>Quantity<input type="number" min="1" max="99" value="${i.qty}" data-line="${n}"></label><button class="link" data-remove="${n}">Remove</button></div></div>`}).join('')+`<h2>Subtotal: ${money(Cart.subtotal())}</h2><button class="btn" id="checkout">Checkout (payment not connected)</button> <button class="link" id="clear">Clear cart</button><p>No payment is taken and no order is placed.</p>`:'<p>Your cart is empty.</p><a class="btn" href="shop">Shop all products</a>';
 el.querySelectorAll('[data-v]').forEach((d,n)=>d.textContent=a[n].variant);
}
const renderWish=()=>{const el=$('#wish');if(!el)return;const w=store.get('wish');fill('#wish',PRODUCTS.filter(p=>w.includes(p.id)));if(!el.children.length)el.innerHTML='<p>Nothing saved yet. Tap a heart to save a product.</p>'};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.add){Cart.add(d.add);toast('Added to cart')}
 if(d.wish){const w=store.get('wish'),on=!w.includes(d.wish);store.set('wish',on?[...w,d.wish]:w.filter(x=>x!==d.wish));b.textContent=on?'♥':'♡';b.setAttribute('aria-pressed',on);renderWish()}
 if(d.remove)Cart.update(+d.remove,0);
 if(b.id==='clear')Cart.save([]);
 if(b.id==='checkout')toast('Payment processing is not connected yet. No order was placed.');
 if(b.id==='account')toast('Customer accounts are not available yet.');
 if(b.id==='menu'){b.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))}
});
document.addEventListener('change',e=>{if(e.target.dataset.line)Cart.update(+e.target.dataset.line,+e.target.value)});
document.addEventListener('submit',e=>{const m=e.target.dataset.demo;if(m){e.preventDefault();toast(m)}});
document.addEventListener('cart',renderCart);addEventListener('storage',renderCart);
fill('#best',PRODUCTS.filter(p=>p.badge==='Best Seller').slice(0,4));
fill('#new',PRODUCTS.filter(p=>p.badge==='New Arrival').slice(0,4));
if($('#featured')){
 $('#featured').innerHTML=['skincare','makeup','wigs','fragrance'].map(k=>`<a class="card" href="shop?category=${k}"><img src="assets/images/${k}-0.jpg" alt="" loading="lazy" width="500" height="625"><h3>${CATEGORIES[k]}</h3></a>`).join('');
 $('#cats').innerHTML=Object.entries(CATEGORIES).map(([k,v])=>`<a href="shop?category=${k}">${v}</a>`).join('');
 $('#brands').innerHTML=[...new Set(PRODUCTS.map(p=>p.brand))].map(b=>`<a href="shop?brand=${encodeURIComponent(b)}">${b}</a>`).join('');
}
renderCart();renderWish();

// motion, image fallback and slide-out cart
const fallback=i=>{if(i.tagName==='IMG'&&!i.dataset.f){i.dataset.f=1;i.src='assets/images/essentials-0.jpg'}};
document.addEventListener('error',e=>fallback(e.target),true);
[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.loading!=='lazy').forEach(fallback);
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('main section:not(.faqs) h2,.tile,.split>*,.social,.join,.cols>div,.waygrid article,.steps li,.editorial article,.gallery figure,.values>div,.manifesto,.info').forEach((el,n)=>{el.classList.add('rv');el.style.transitionDelay=(n%3)*.12+'s';io.observe(el)});
}
addEventListener('scroll',()=>$('header').classList.toggle('up',scrollY>40),{passive:true});
const drawer=$('#drawer');
function openDrawer(){
 if($('#cart')||!drawer.showModal)return;const a=Cart.items();
 drawer.innerHTML='<button class="link" data-close>Close</button><h2>Your cart</h2>'+a.map(i=>{const p=PRODUCTS.find(p=>p.id===i.id);return `<div class="line-item"><img src="${p.images[0]}" alt="" width="80" height="100"><div>${p.name}<div>${i.qty} × ${money(p.price)}</div></div></div>`}).join('')+`<h3>Subtotal: ${money(Cart.subtotal())}</h3><a class="btn" href="cart">View cart</a>`;
 if(!drawer.open)drawer.showModal();
}
document.addEventListener('click',e=>{if(e.target.closest('[data-add],#add'))setTimeout(openDrawer);if(e.target.closest('[data-close]')||e.target===drawer)drawer.close()});

// Visit Our Store: add your address here to show the map and directions
const STORE_ADDRESS='';
if(STORE_ADDRESS&&$('#map')){const q=encodeURIComponent(STORE_ADDRESS);$('#map').innerHTML=`<iframe title="Store map" loading="lazy" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`;$('#directions').href=`https://www.google.com/maps/dir/?api=1&destination=${q}`}

// FAQ search and category filter
if($('#faqsearch')){let cat='All';
 const run=()=>{const q=$('#faqsearch').value.trim().toLowerCase();let total=0;
  document.querySelectorAll('.faqgroup').forEach(g=>{let n=0;g.querySelectorAll('details').forEach(d=>{const ok=(cat==='All'||g.dataset.group===cat)&&d.textContent.toLowerCase().includes(q);d.hidden=!ok;if(ok)n++});g.hidden=!n;total+=n});
  $('#faqnone').hidden=total>0};
 $('#faqsearch').addEventListener('input',run);
 document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.cat;document.querySelectorAll('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',x===b));run()}));
}
