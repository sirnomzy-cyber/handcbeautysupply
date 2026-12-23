// Edit this file to manage the catalogue. All items below are SAMPLES.
const CURRENCY = 'USD'; // e.g. 'NGN' or 'GBP' (also update the prices)
const CATEGORIES = {skincare:'Skincare',makeup:'Makeup and Cosmetics',haircare:'Haircare',wigs:'Hair Extensions and Wigs',tools:'Beauty Tools and Accessories',fragrance:'Fragrances',body:'Bath and Body',nails:'Nail Care',essentials:'Beauty Essentials'};
const PHOTOS = {skincare: [7428098, 8154385], makeup: [15071834, 3959503], haircare: [7440062, 7321230], wigs: [4027606, 15071824], tools: [23349904, 7020324], fragrance: [30568769, 29197983], body: [7382918, 7382931], nails: [15071835, 15071834], essentials: [7020322, 7020314]};
// id, name, brand, category, price, originalPrice, badge, inStock, variants
const PRODUCTS = [
 ['p1','Hydrating Face Serum','Sample Brand A','skincare',24,30,'Best Seller',true,['30 ml','50 ml']],
 ['p2','Velvet Matte Lipstick','Sample Brand B','makeup',16,0,'New Arrival',true,['Rose','Berry','Nude']],
 ['p3','Moisture Repair Shampoo','Sample Brand C','haircare',18,0,'Best Seller',true,[]],
 ['p4','Body Wave Lace Wig','Sample Brand D','wigs',145,180,'Best Seller',true,['16 in','20 in','24 in']],
 ['p5','Straight Hair Extensions','Sample Brand D','wigs',89,0,'New Arrival',true,['14 in','18 in']],
 ['p6','Makeup Brush Set','Sample Brand B','tools',28,35,'',true,[]],
 ['p7','Amber Eau de Parfum','Sample Brand E','fragrance',52,0,'New Arrival',true,['30 ml','100 ml']],
 ['p8','Whipped Body Butter','Sample Brand A','body',20,0,'Best Seller',true,[]],
 ['p9','Gloss Nail Polish','Sample Brand E','nails',9,12,'',false,['Pink','Red']],
 ['p10','Satin Bonnet','Sample Brand C','essentials',12,0,'New Arrival',true,[]]
].map(([id,name,brand,category,price,originalPrice,badge,inStock,variants],order)=>({
 id,name,brand,category,price,originalPrice,badge,inStock,variants,order,
 images:PHOTOS[category].map(i=>`https://images.pexels.com/photos/${i}/pexels-photo-${i}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100`),
 // Override any of these per product with real details.
 description:'Sample description. Add what this product is and who it suits.',
 benefits:'Add the main benefits.', specifications:'Add ingredients, materials or sizes.',
 usage:'Add usage and care instructions.', rating:null // add only genuine ratings
}));
