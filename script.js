{
const photos=[["images/picadera.jpg","Picadera"],["images/churrasco-plate.jpg","Churrasco"],["images/pargo-frito.jpg","Pargo frito"],["images/ropa-vieja.jpg","Ropa vieja"],["images/fajitas-de-pollo.jpg","Fajitas de pollo"],["images/masas-de-cerdo.jpg","Masas de cerdo"]];
document.getElementById('grid').innerHTML=photos.map(([s,c])=>`<figure><img loading="lazy" src="${s}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('');

const M=[
{t:"Desayunos / Breakfast",note:"7:00 AM – 11:30 AM · $3.00 extra after",i:[
["2 Huevos cualquier estilo","2 eggs any style, toast and café con leche","10.99"],
["2 Huevos con jamón, bacon o salchicha","2 eggs with ham, bacon or sausage, toast and café con leche","12.99"],
["Huevos rancheros","2 eggs with ranchero sauce, hash brown or fries","12.99"],
["Amaranta","2 fried eggs, congrí, maduros, toast and café con leche","12.99"],
["Old Havana","3 eggs with ham, bacon or sausage, 3 croquetas, Cuban toast and café con leche","13.99"],
["Bistec a caballo","Steak and 2 eggs with fries, toast and café con leche","13.99"],
["Avocado toast","Bread, avocado, feta, arugula, eggs any style","12.99"],
["Churrasco a lo pobre","Churrasco, white rice, egg and café con leche","19.99"],
["Sándwich de bistec a caballo","Steak and egg sandwich with café con leche","14.99"],
["Croissant de jamón y queso","Ham and cheese croissant","7.99"],
["Croissant con huevo y queso","Egg and cheese croissant, ham or bacon","8.99"],
["Mangú 3 golpes","Mangú with cheese, salami and longaniza","13.99"],
["3 Claras de huevo","3 scrambled egg whites, tomato, toast and café con leche","8.99"],
["Tortilla de clara","Egg white omelette with tomato, onion and ham, toast and café con leche","11.99"]]},
{t:"Tortillas / Omelettes",i:[
["Tortilla de jamón y queso","Ham and cheese omelette, fries or hash brown, toast and café con leche","13.99"],
["Pan con tortilla","Ham and cheese omelette sandwich with café con leche","12.99"],
["Tortilla de chorizo español","Spanish chorizo and cheese omelette, Cuban toast and café con leche","13.99"],
["Tortilla especial","Ham, cheese, chorizo, onion and potato, toast, fries or hash brown, café con leche","15.99"],
["Perico ripiao","2 scrambled eggs with ham, cheese, green pepper and onion, toast and café con leche","12.99"],
["Extras","Tomato, onion, lettuce $2.50 · Ham, cheese, chorizo $3 · Bacon $4.50",""]]},
{t:"Sándwiches",note:"French fries included",i:[
["Sándwich cubano","Cuban sandwich","12.99"],["Medianoche","Midnight sandwich","11.99"],["Pan con bistec","Steak sandwich","13.99"],["Sándwich de pollo","Chicken sandwich","11.99"],["Especial de la casa","Ham, cheese, sausage, lettuce and tomato","14.99"],["Jamón y queso","Ham and cheese","10.99"],["Club sandwich","","13.99"],["Pan con lechón","Roast pork sandwich","13.99"]]},
{t:"Antojitos / Appetizers",i:[
["Camarones rebozados","Breaded shrimp in house sauce","14.50","rebozados"],["Tostones rellenos de ropa vieja","Plantain cups filled with shredded beef","14.99","tostrell"],["Tostones rellenos de camarón","Plantain cups filled with shrimp","15.99","tostrell"],["Chicharrón cubano","Cuban pork belly","10.99"],["Mariquitas de plátano","Plantain chips","7.99"],["Alitas de pollo","Chicken wings","10.99","alitas"],["Tamal en hojas","Cuban tamal","6.99"],["Cóctel de camarones","Shrimp cocktail","15.99"],["Calamares fritos","Fried calamari","12.99"],["Chorizo a la parrilla","Grilled sausage, tostones and fried cheese",""],["3 en 1","Empanada, croqueta and papa rellena","7.99"],["Jalea Amaranta","Breaded fish, calamari and shrimp","22.99","jalea"]]},
{t:"Picadera y Parrilla",i:[
["Picadera mediana","Chicken, fried cheese, salami, longaniza, masas de cerdo, tostones","24.99","picadera"],["Picadera grande","Same platter, bigger","35.99","picadera"],["Parrillada mixta · 2 personas","Chicken, picaña, pork, Argentine chorizo","35.99"],["Parrillada mixta · 4 personas","Chicken, picaña, pork, Argentine chorizo","75.99"]]},
{t:"Pollo / Chicken",i:[
["Pechuga a la plancha","Grilled chicken breast","18.99"],["Pechuga empanizada","Breaded chicken breast","20.99"],["Pollo a la milanesa","Breaded breast with ham, marinara and cheese","22.99"],["Chicharrón de pollo","Chicken cracklings","17.99"],["Fajitas de pollo","Chicken fajitas","20.99"],["Pollo parmesano","Chicken parmesan","20.99"],["Pollo al limón","Lime chicken","19.99"],["Pollo frito","Fried chicken","15.99"]]},
{t:"Carnes / Meat",i:[
["Bistec de palomilla","Palomilla steak","21.99"],["Bistec de res a la milanesa","Breaded palomilla with ham, marinara and Swiss","24.99","milanesa"],["Picaña","","18.99"],["Churrasco","","24.99","churrasco"],["Churrasco con camarones","","33.99","churcam"],["Fajitas de churrasco","","26.99"],["Fajitas de churrasco y camarones","","34.99"],["Fajitas mixtas","Chicken and beef","24.99"],["Ropa vieja","Shredded beef","18.99","ropavieja"],["Rabo encendido","Oxtail stew","24.99"],["Cordero al vino","Lamb in wine sauce","23.99","own_cordero"]]},
{t:"Cerdo / Pork",i:[
["Bistec de cerdo","Pork steak","21.99"],["Masas de puerco","Fried pork chunks","17.99","own_masas"],["2 Chuletas de puerco","2 pork chops","19.99","own_chuletas"],["Cerdo a la milanesa","Pork steak with ham, marinara and cheese","23.99"],["Lechón asado","Roast pork","18.99"],["Chuleta ahumada","Smoked pork chop","19.99"]]},
{t:"Mariscos / Seafood",i:[
["Filete de tilapia","Tilapia fillet","18.99"],["Camarones a la plancha","Grilled shrimp","18.99"],["Camarones enchilados","Shrimp in creole sauce","22.99"],["Camarones al ajillo","Garlic shrimp","22.99","ajillo"],["Salmón","","24.99","own_salmon"],["Asopao de mariscos","Seafood rice soup","23.99"],["Pargo entero","Whole snapper · small, medium, large","MP","pargo"],["Filete de pargo","Snapper fillet","24.99"],["Filete de pescado con camarones","Fish fillet with shrimp","27.99"],["Cazuela de mariscos","Seafood casserole","49.99"],["Paella","","54.99"]]},
{t:"Sopas y Ensaladas",i:[
["Sopa de pollo","Chicken soup · small / large","7.00 / 9.00"],["Sopa de chícharos","Split pea soup · small / large","7.99 / 8.99"],["Sopa de costilla de res","Beef rib soup · Sundays only",""],["Ensalada Amaranta","Lettuce, tomato, onion, black olives, parmesan","6.99"],["César con pollo","Caesar salad with chicken","15.99"],["Ensalada de tomate","Tomato salad","4.99"]]},
{t:"Extras",note:"Sides with platos: rice, black or red beans, split peas, salad, maduros, fries, congrí",i:[
["Papa rellena","With bacon, sour cream and cheddar","6.99"],["Ensalada César","","4.99"],["Arroz blanco","White rice","3.25"],["Frijoles negros","Black beans","4.25"],["Papas fritas","French fries","3.25"],["Yuca frita o hervida","Fried or boiled yuca","4.99"],["Plátanos maduros","Sweet plantains","4.25"],["Frijol rojo o chícharo","Red beans or split peas","4.25"],["Congrí","Rice and beans","3.99"],["Vegetales","Vegetables","4.99"],["Ensalada de aguacate","Avocado salad","4.99"]]},
{t:"Bebidas / Drinks",note:"Batido flavors: mamey, trigo, malteada, mango, papaya, chocolate, guanábana, maracuyá, fresa, piña, guayaba",i:[
["Batidos / Shakes","","5.75"],["Jugos / Juice","","5.00"],["Jugo de naranja natural","Fresh orange juice","5.50"],["Limonada natural","Fresh lemonade","4.00"],["Té frío natural","Iced tea","2.50"],["Soda de lata","Canned soda","3.00"],["Malta","","4.00"],["Agua Perrier","","3.50"],["Agua de botella","Bottled water","2.00"],["Jugo de botella","Bottled juice","4.00"]]},
{t:"Bar",note:"Wine, cocktails and beer",i:[
["Mojito","","12.99"],["Sangría","","11.99"],["Margarita limón o fresa","","12.99"],["Margarita Corona","","19.99"],["Mix mango y fresa","","10.99"],["Aperol spritz","","12.99"],["Mimosa","","9.99"],["Copa de champagne","","10.99"],["Copa de vino","Glass of wine","6.00"],["Botella de vino","Bottle of wine","MP"],["Jarra de sangría","Pitcher","38.99"],["Jarra de mojito","Pitcher","45.99"],["Jarra de margarita","Pitcher","37.99"],["Cerveza importada","Imported beer","6.00"],["Cerveza doméstica","Domestic beer","5.50"],["Cubetazo doméstico","Bucket of domestic beer","26.99"],["Cubetazo importado","Bucket of 5 imported beers","24.99"]]}
];
const P={brk:"images/huevos-con-jamon.jpg",om:"images/omelette-illustration.jpg",cafe:"images/cafe-con-leche.jpg",cock:"images/sangria-y-mojito.jpg",shrimp:"images/camarones-a-la-plancha.jpg",board:"images/churrasco-y-camarones.jpg",sand:"images/pan-con-bistec.jpg",pic:"images/picadera.jpg",faj:"images/fajitas-de-pollo.jpg",chu:"images/churrasco-plate.jpg",stew:"images/masas-de-cerdo.jpg",pargo:"images/pargo-frito.jpg",rv:"images/ropa-vieja.jpg"};
const DD={own_salmon:"images/salmon.jpg",own_cordero:"images/cordero-al-vino.jpg",own_chuletas:"images/chuletas-de-puerco.jpg",own_masas:"images/masas-de-puerco.jpg",ajillo:"images/camarones-al-ajillo.jpg",alitas:"images/alitas-de-pollo.jpg",churcam:"images/churrasco-con-camarones.jpg",churrasco:"images/churrasco.jpg",jalea:"images/jalea-amaranta.jpg",milanesa:"images/milanesa.jpg",pargo:"images/pargo-entero.jpg",picadera:"images/picadera-platter.jpg",rebozados:"images/camarones-rebozados.jpg",ropavieja:"images/ropa-vieja-plate.jpg",tostrell:"images/tostones-rellenos.jpg"};
const PH={0:[["brk","Huevos con jamón"],["cafe","Café con leche"]],2:[["sand","Pan con bistec"]],3:[["stew","Con tostones"]],4:[["pic","Picadera"]],5:[["faj","Fajitas de pollo"]],6:[["chu","Churrasco"],["board","Churrasco y camarones"],["rv","Ropa vieja"],["own_cordero","Cordero al vino"]],7:[["own_chuletas","Chuletas de puerco"],["own_masas","Masas de puerco"]],8:[["own_salmon","Salmón"],["shrimp","Camarones a la plancha"],["pargo","Pargo frito"]],11:[["cafe","Café con leche"]],12:[["cock","Sangría y mojito"]]};
const tabs=document.getElementById('tabs'),panel=document.getElementById('panel');
const price=p=>p?(p==="MP"?"Market":"$"+p.replace(" / "," / $")):"";
let cur=0;
function show(k){
  cur=k;
  [...tabs.children].forEach((b,j)=>b.setAttribute('aria-selected',j===k));
  const s=M[k];
  panel.innerHTML=`${PH[k]?`<div class="mph">${PH[k].map(([i,c])=>`<figure><img src="${P[i]||DD[i]}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div>`:''}<h3>${s.t}</h3>${s.note?`<p class="note">${s.note}</p>`:''}<div class="items">${s.i.map(([n,d,p,ph])=>`<div class="it"><span><span class="n">${n}</span>${d?`<span class="d">${d}</span>`:''}</span>${p?'<span class="dots"></span>':''}${ph?`<button class="cam" data-ph="${ph}" data-n="${n}" aria-label="See photo of ${n}"><svg viewBox="0 0 24 24"><path d="M4 7h3l2-2.5h6L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" fill="currentColor"/><circle cx="12" cy="12.5" r="3.6" fill="#fffaea"/></svg></button>`:''}<span class="p">${price(p)}</span></div>`).join('')}</div>`;
}
tabs.innerHTML=M.map((s,k)=>`<button role="tab" id="tab${k}" aria-selected="false">${s.t.split(' /')[0]}</button>`).join('');
[...tabs.children].forEach((b,k)=>b.addEventListener('click',()=>show(k)));
tabs.addEventListener('keydown',e=>{const c=[...tabs.children].findIndex(b=>b.getAttribute('aria-selected')==='true');let n=c;if(e.key==='ArrowRight')n=Math.min(c+1,M.length-1);if(e.key==='ArrowLeft')n=Math.max(c-1,0);if(n!==c){show(n);tabs.children[n].focus();tabs.children[n].scrollIntoView({inline:'nearest',block:'nearest'})}});
show(0);


const lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg'),lbcap=document.getElementById('lbcap');
panel.addEventListener('click',e=>{const b=e.target.closest('.cam');if(!b)return;lbimg.src=DD[b.dataset.ph];lbimg.alt=b.dataset.n;lbcap.textContent=b.dataset.n;lb.hidden=false;document.getElementById('lbx').focus()});
document.getElementById('flyer').addEventListener('click',()=>{lbimg.src=document.querySelector('#flyer img').src;lbimg.alt='Live music flyer';lbcap.textContent='Live Music every Sunday · 3:00 PM · Jazmin Sabyna';lbimg.style.aspectRatio='auto';lb.hidden=false;document.getElementById('lbx').focus()});
panel.addEventListener('click',()=>{lbimg.style.aspectRatio=''},true);
const closeLb=()=>{lb.hidden=true};document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});addEventListener('keydown',e=>{if(e.key==='Escape')closeLb()});

const vibe=document.getElementById('vibe'),scene=document.getElementById('scene'),bd=document.getElementById('bday'),bn=document.getElementById('bnight');
const setDN=d=>{scene.classList.toggle('day',d);vibe.classList.toggle('day',d);bd.setAttribute('aria-pressed',d);bn.setAttribute('aria-pressed',!d)};
bd.addEventListener('click',()=>setDN(true));bn.addEventListener('click',()=>setDN(false));
const go=(n,dir)=>{n=(n+M.length)%M.length;panel.style.setProperty('--dx',(dir||1)*40+'px');panel.classList.remove('in');void panel.offsetWidth;panel.classList.add('in');show(n);tabs.children[n].scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};
document.getElementById('prev').addEventListener('click',()=>go(cur-1,-1));
document.getElementById('next').addEventListener('click',()=>go(cur+1,1));
let sx=null,sy=null;
panel.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
panel.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)go(cur+(dx<0?1:-1),dx<0?1:-1);sx=null},{passive:true});

const drinks=[["Mojito","Mint and lime","12.99","#7ed36b"],["Sangría","Red wine and fruit","11.99","#8e1a3a"],["Margarita de fresa","Strawberry","12.99","#ff5a6e"],["Aperol spritz","Bubbly and bright","12.99","#ff8a2a"],["Batido de mamey","Creamy tropical shake","5.75","#f2a07b"],["Jugo de maracuyá","Passion fruit","5.00","#f5b324"]];
document.getElementById('dlist').innerHTML=drinks.map(([n,d,p,c])=>`<div class="dl"><i style="--c:${c}"></i><div><b>${n}</b><span>${d}</span></div><em>$${p}</em></div>`).join('');
document.getElementById('toBar').addEventListener('click',()=>show(M.length-1));
function bulbs(svg){const w=svg.clientWidth||1200,n=Math.max(6,Math.round(w/70)),seg=w/n;let p=`<path d="M0 6 ${Array.from({length:n},(_,i)=>`Q${i*seg+seg/2} 34 ${(i+1)*seg} 6`).join(' ')}" fill="none" stroke="#3a2a22" stroke-width="2"/>`;for(let i=0;i<n;i++){const x=i*seg+seg/2;p+=`<circle cx="${x}" cy="27" r="11" fill="#ffd36a" opacity=".25"/><line x1="${x}" y1="20" x2="${x}" y2="24" stroke="#3a2a22" stroke-width="4"/><ellipse cx="${x}" cy="30" rx="5" ry="7" fill="#fff3c0" stroke="#e8b84a"/>`}svg.innerHTML=p}
const b1=document.getElementById('bulbs1');const ro=new ResizeObserver(()=>bulbs(b1));ro.observe(b1);
}
