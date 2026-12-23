(()=>{
const ids=['q','category','brand','min','max','stock','sort'],el=Object.fromEntries(ids.map(i=>[i,$('#'+i)]));
for(const [k,v] of Object.entries(CATEGORIES))el.category.add(new Option(v,k));
for(const b of new Set(PRODUCTS.map(p=>p.brand)))el.brand.add(new Option(b,b));
for(const s of [...PRODUCTS.map(p=>p.name),...Object.values(CATEGORIES)])$('#sug').append(new Option(s));
const params=new URLSearchParams(location.search);ids.forEach(i=>{if(params.has(i))el[i].value=params.get(i)});
if(!el.sort.value)el.sort.value='featured';
$('#filterbox').open=location.pathname.includes('search')||innerWidth>=1024;
const sorts={featured:(a,b)=>a.order-b.order,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,az:(a,b)=>a.name.localeCompare(b.name),new:(a,b)=>b.order-a.order};
function draw(){
 const q=el.q.value.trim().toLowerCase();
 const list=PRODUCTS.filter(p=>`${p.name} ${p.brand} ${CATEGORIES[p.category]}`.toLowerCase().includes(q)&&(!el.category.value||p.category===el.category.value)&&(!el.brand.value||p.brand===el.brand.value)&&(!el.min.value||p.price>=+el.min.value)&&(!el.max.value||p.price<=+el.max.value)&&(!el.stock.value||p.inStock===(el.stock.value==='in'))).sort(sorts[el.sort.value]);
 fill('#results',list);$('#total').textContent=list.length?`${list.length} products`:'No products match. Clear a filter or try another search.';
 $('#title').textContent=CATEGORIES[el.category.value]||(location.pathname.includes('search')?'Search':'The collection');
}
ids.forEach(i=>el[i].addEventListener('input',draw));draw();
})();
