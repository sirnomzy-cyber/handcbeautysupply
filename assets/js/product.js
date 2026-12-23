(()=>{
const id=new URLSearchParams(location.search).get('id'),p=PRODUCTS.find(p=>p.id===id),box=$('#product');
if(!p){box.innerHTML='<section><h1>Product not found</h1><a class="btn" href="shop.html">Shop all products</a></section>';$('#related').parentElement.hidden=$('#recent').parentElement.hidden=true;return}
document.title=`${p.name} | H&C Beauty Supply`;
const off=p.inStock?'':'disabled',acc=(t,x,o)=>`<details ${o?'open':''}><summary>${t}</summary><p>${x}</p></details>`;
box.innerHTML=`<section class="detail"><div><img class="main-img" id="main-img" src="${p.images[0]}" alt="${p.name}" width="500" height="625"><div class="thumbs">${p.images.map((s,i)=>`<button data-img="${s}" aria-label="Show image ${i+1}"><img src="${s}" alt=""></button>`).join('')}</div></div>
<div><p>${p.brand}</p><h1>${p.name}</h1><p>${price(p)}</p><p>${p.inStock?'In stock':'Sold out'}</p>
${p.variants.length?`<label>Option<select id="variant">${p.variants.map(v=>`<option>${v}</option>`).join('')}</select></label>`:''}<label>Quantity<input id="qty" type="number" min="1" max="99" value="1"></label>
<button class="btn" id="add" ${off}>Add to cart</button> <button class="btn line" id="buy" ${off}>Buy now</button><p>Buy now adds this item and opens your cart. Payment is not connected.</p>${heart(p.id).replace('class="heart"','class="btn line"')}
${acc('Description',p.description,true)}${acc('Benefits',p.benefits)}${acc('Ingredients or specifications',p.specifications)}${acc('How to use',p.usage)}${acc('Shipping and returns','See our <a href="shipping-policy.html">shipping</a> and <a href="returns-policy.html">returns</a> pages.')}${acc('Customer reviews','No reviews yet.')}</div></section>`;
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.img)$('#main-img').src=b.dataset.img;
 if(b.id==='add'||b.id==='buy'){Cart.add(p.id,$('#variant')?.value,+$('#qty').value);b.id==='buy'?location.href='cart.html':toast('Added to cart')}});
fill('#related',[...PRODUCTS.filter(x=>x.id!==p.id&&x.category===p.category),...PRODUCTS.filter(x=>x.category!==p.category)].slice(0,4));
const seen=store.get('recent');fill('#recent',seen.filter(x=>x!==id).map(x=>PRODUCTS.find(p=>p.id===x)).filter(Boolean).slice(0,4));
store.set('recent',[id,...seen.filter(x=>x!==id)].slice(0,8));
})();
