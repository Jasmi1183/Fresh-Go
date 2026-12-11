const CAT_DATA={
"Fruits":["Apple","Banana","Orange","Mango","Grapes","Strawberry","Papaya","Pineapple","Watermelon","Pomegranate","Guava","Kiwi","Dragon Fruit","Chiku","Muskmelon","Custard Apple","Fig","Plum","Pear","Lemon"],
"Vegetables":["Tomato","Onion","Potato","Carrot","Cabbage","Cauliflower","Brinjal","Ladies Finger","Beans","Peas","Capsicum","Cucumber","Beetroot","Radish","Spinach","Coriander","Mint","Curry Leaves","Drumstick","Bitter Gourd"],
"Snacks":["Potato Chips","Chocolate Bar","Biscuits","Mixture","Murukku","Popcorn","Cookies","Cake Rusk","Peanut Chikki","Banana Chips","Roasted Peanuts","Salted Cashew","Choco Cookies","Cream Biscuits","Khakra","Soan Papdi","Laddu","Jalebi Mix","Namkeen","Dry Fruits Mix"],
"Dairy Products":["Full Cream Milk 1L","Toned Milk 500ml","Curd 500g","Paneer 200g","Butter 100g","Cheese Slices","Ghee 500ml","Buttermilk 500ml","Yogurt 400g","Cream 200ml","Milk Powder 500g","Condensed Milk","Lassi Mango","Chocolate Milk","Flavoured Yogurt","Mozzarella Cheese","Cheddar Cheese","Ice Cream Vanilla","Ice Cream Chocolate","Khoa 250g"],
"Staples":["Basmati Rice 5kg","Idly Rice 5kg","Raw Rice 5kg","Wheat Flour 5kg","Toor Dal 1kg","Moong Dal 1kg","Chana Dal 1kg","Urad Dal 1kg","Cooking Oil 1L","Groundnut Oil 1L","Sunflower Oil 1L","Sugar 1kg","Jaggery 1kg","Salt 1kg","Turmeric Powder","Chilli Powder","Coriander Powder","Garam Masala","Tea Powder 250g","Coffee Powder 200g"],
"Personal Care":["Shampoo 650ml","Conditioner","Soap Bar Pack","Face Wash","Toothpaste","Toothbrush","Hair Oil 200ml","Body Lotion","Face Cream","Sunscreen","Deodorant","Hand Wash","Sanitizer 500ml","Talc Powder","Hair Colour","Shaving Cream","Razor Pack","Cotton Buds","Tissue Roll","Wet Wipes"],
"Household":["Detergent Powder 1kg","Dishwash Liquid","Floor Cleaner 1L","Toilet Cleaner","Laundry Bar","Phenyl 1L","Broom","Mop","Dustbin","Garbage Bags","Aluminium Foil","Cling Wrap","Match Box","Candle Pack","Mosquito Coil","Insect Spray","Air Freshener","Washing Soap","Scrub Pad","Bucket 15L"]
};
let PRODUCTS=[], cart={}, wish=new Set(), id=1;
for(let cat in CAT_DATA){CAT_DATA[cat].forEach((name,i)=>{let price=20+((id*37)%380);PRODUCTS.push({id:id++,name:name,category:cat,price:price,img:'https://picsum.photos/seed/'+encodeURIComponent(cat+name)+'/400/300',desc:'Fresh '+name+' - Quality checked, FreshGo verified.'})})}
function render(){
let q=document.getElementById('search').value.toLowerCase(), cat=document.getElementById('cat').value, sort=document.getElementById('sort').value, max=+document.getElementById('maxPrice').value||99999;
let list=PRODUCTS.filter(p=>(!cat||p.category===cat)&&p.price<=max&&(p.name+' '+p.category).toLowerCase().includes(q));
if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
document.getElementById('count').innerText=list.length+' Products Found (Total 140)';
document.getElementById('grid').innerHTML=list.map(p=>`<div class="card"><img src="${p.img}" loading="lazy"><div class="card-body"><div class="cat">${p.category}</div><b>${p.name}</b><div style="font-size:12px;color:#aaa">${p.desc}</div><div class="price">₹${p.price}</div><button onclick="addCart(${p.id})">🛒 Add to Cart</button><button class="wish" onclick="toggleWish(${p.id})">${wish.has(p.id)?'❤️ Saved':'🤍 Wishlist'}</button></div></div>`).join('');
}
function clearFilters(){document.getElementById('search').value='';document.getElementById('cat').value='';document.getElementById('maxPrice').value='';render();}
function addCart(id){cart[id]=(cart[id]||0)+1;updateCart();alert('Added to Cart!');}
function updateCart(){let c=Object.values(cart).reduce((a,b)=>a+b,0);document.getElementById('cartCount').innerText=c;let html='',total=0;for(let id in cart){let p=PRODUCTS.find(x=>x.id==+id);let amt=p.price*cart[id];total+=amt;html+=`<div class="cart-item"><span>${p.name} x ${cart[id]}</span><span>₹${amt} <button onclick="changeQty(${id},1)" style="background:#22c55e;border:none;padding:2px 8px;border-radius:6px;cursor:pointer">+</button> <button onclick="changeQty(${id},-1)" style="background:#333;color:#fff;border:none;padding:2px 8px;border-radius:6px;cursor:pointer">-</button></span></div>`}document.getElementById('cartItems').innerHTML=html||'Cart empty. Add products!';document.getElementById('total').innerText='Total: ₹'+total;}
function changeQty(id,d){cart[id]+=d;if(cart[id]<=0)delete cart[id];updateCart();}
function showCart(){document.getElementById('cartBox').scrollIntoView({behavior:'smooth'});}
function showWish(){let w=PRODUCTS.filter(p=>wish.has(p.id));alert(w.length?('Wishlist:\n'+w.map(p=>p.name+' - ₹'+p.price).join('\n')):'Wishlist empty! Heart click pannu!');}
function toggleWish(id){wish.has(id)?wish.delete(id):wish.add(id);render();}
function checkout(){if(Object.keys(cart).length===0)return alert('Cart empty!');alert('Checkout Demo Successful! Total: '+document.getElementById('total').innerText+'\nThis is demonstration - No real payment.');cart={};updateCart();}
function toggleChat(){document.getElementById('chatWin').classList.toggle('open');}
function sendChat(){let inp=document.getElementById('chatInput'),q=inp.value.trim();if(!q)return;let box=document.getElementById('chatMsgs');box.innerHTML+=`<div class="msg user">${q}</div>`;inp.value='';box.scrollTop=box.scrollHeight;setTimeout(()=>{box.innerHTML+=`<div class="msg bot">${grocyReply(q)}</div>`;box.scrollTop=box.scrollHeight;},400);}
function grocyReply(q){
let l=q.toLowerCase();
if(l.includes('peru enna')||l.includes('your name')||l.includes('what is your name'))return "My name is Grocy! I'm your AI shopping assistant at FreshGo. I can help you explore products, check prices, discover categories, and make your shopping experience easier.";
if(l.includes('nee yaaru')||l.includes('who are you'))return "I'm Grocy, the AI-powered shopping assistant of FreshGo.";
if(l.includes('freshgo na enna')||l.includes('what is freshgo'))return "FreshGo oru online grocery shopping platform. Inga neenga different grocery products explore pannalam, prices check pannalam, shopping manage pannalam.";
if(l.includes('nee enna panna')||l.includes('what can you do'))return "Naan products search panna, prices check panna, categories explore panna, cart, wishlist, checkout pathi guide panna help pannuven.";
if(l.includes('prime minister')||l.includes('movie')||l.includes('politics')||l.includes('poem')||l.includes('java'))return "I'm Grocy, your FreshGo shopping assistant. I can help you with grocery products, prices, categories, and FreshGo shopping features. What would you like to explore?";
if(l.includes('thanks')||l.includes('nandri'))return "You're welcome! Happy shopping with FreshGo!";
if(l.includes('bye'))return "Goodbye! Have a wonderful day. Visit FreshGo again!";
if(l.includes('cart')||l.includes('cart-la'))return "Cart la add panna: Ungalukku venum product la 'Add to Cart' button click pannunga. Mela Cart button la poi quantity + / - pannalam, total paakalam.";
if(l.includes('wishlist'))return "Wishlist la add panna: Product card la heart button click pannunga. Mela Wishlist button la saved products paakalam.";
if(l.includes('checkout'))return "Checkout: Cart la products add pannitu, 'Proceed to Checkout' click pannunga. Idhu demonstration mattum - No real payment.";
if(l.includes('categor'))return "FreshGo la 7 categories iruku: Fruits, Vegetables, Snacks, Dairy Products, Staples, Personal Care, Household. Mela filter la select pannu!";
if(l.includes('under')||l.includes('kulla')||l.includes('cheap')){let m=l.match(/\d+/);let lim=m?+m[0]:100;let cheap=PRODUCTS.filter(p=>p.price<=lim).slice(0,8);return `₹${lim} kulla products:<br>`+cheap.map(p=>`• ${p.name} - ₹${p.price}`).join('<br>');}
if(l.includes('fruits kaatu')||l.includes('show fruits')||l==='fruits')return "FreshGo la Fruits:<br>"+PRODUCTS.filter(p=>p.category==='Fruits').slice(0,10).map(p=>`• ${p.name} - ₹${p.price}`).join('<br>');
if(l.includes('vegetables')||l.includes('kaikari'))return "Vegetables:<br>"+PRODUCTS.filter(p=>p.category==='Vegetables').slice(0,10).map(p=>`• ${p.name} - ₹${p.price}`).join('<br>');
if(l.includes('rice')||l.includes('arisi')){let r=PRODUCTS.filter(p=>p.name.toLowerCase().includes('rice'));return "Rice products iruku:<br>"+r.map(p=>`• ${p.name} - ₹${p.price}`).join('<br>')+"<br>Cheapest: "+r.sort((a,b)=>a.price-b.price)[0].name+" - ₹"+r.sort((a,b)=>a.price-b.price)[0].price;}
if(l.includes('price')||l.includes('evlo')||l.includes('vilai')||l.includes('cost')){for(let p of PRODUCTS){if(l.includes(p.name.toLowerCase().split(' ')[0])&&p.name.toLowerCase().split(' ')[0].length>3)return `${p.name} - ₹${p.price} | Category: ${p.category}`;}return "Edha product price venum nu sollunga - Ex: 'Rice price evlo?' 'Milk price?'";}
if(l.includes('cheapest')||l.includes('cheap-ah')){let c=[...PRODUCTS].sort((a,b)=>a.price-b.price)[0];return `Cheapest product: ${c.name} - ₹${c.price} (${c.category})`;}
if(l.includes('milk')||l.includes('paal')){let m=PRODUCTS.filter(p=>p.name.toLowerCase().includes('milk'));return "Milk products:<br>"+m.map(p=>`• ${p.name} - ₹${p.price}`).join('<br>');}
if(l.includes('oil')){let o=PRODUCTS.filter(p=>p.name.toLowerCase().includes('oil'));return "Oil products:<br>"+o.map(p=>`• ${p.name} - ₹${p.price}`).join('<br>');}
if(l.includes('snacks'))return "Snacks:<br>"+PRODUCTS.filter(p=>p.category==='Snacks').slice(0,10).map(p=>`• ${p.name} - ₹${p.price}`).join('<br>');
if(l.includes('dairy'))return "Dairy Products:<br>"+PRODUCTS.filter(p=>p.category==='Dairy Products').slice(0,10).map(p=>`• ${p.name} - ₹${p.price}`).join('<br>');
if(l.includes('how are you')||l.includes('epdi iruka'))return "I'm doing great! I'm ready to help you with your FreshGo shopping.";
return "Naan Grocy! Products, Prices, Categories, Cart, Wishlist, Checkout pathi kelu. Ex: 'Rice irukka?' 'Fruits kaatu' 'Price evlo?'";
}
render();updateCart();