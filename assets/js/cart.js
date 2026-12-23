const store={get(k){try{const v=JSON.parse(localStorage.getItem('hc-'+k));return Array.isArray(v)?v:[]}catch{return[]}},set(k,v){try{localStorage.setItem('hc-'+k,JSON.stringify(v))}catch{}}};
const Cart={
 items(){return store.get('cart').filter(i=>i&&PRODUCTS.some(p=>p.id===i.id&&p.inStock))},
 save(a){store.set('cart',a);document.dispatchEvent(new Event('cart'))},
 add(id,variant='',qty=1){const p=PRODUCTS.find(p=>p.id===id);if(!p||!p.inStock)return;variant=variant||p.variants[0]||'';const a=this.items(),i=a.find(x=>x.id===id&&x.variant===variant);qty=Math.max(1,Math.min(99,Math.floor(qty)||1));if(i)i.qty=Math.min(99,i.qty+qty);else a.push({id,variant,qty});this.save(a)},
 update(n,qty){const a=this.items();if(qty<1)a.splice(n,1);else a[n].qty=Math.min(99,Math.floor(qty));this.save(a)},
 subtotal(){return this.items().reduce((t,i)=>t+i.qty*PRODUCTS.find(p=>p.id===i.id).price,0)}
};
