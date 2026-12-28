(()=>{
if(location.hash==='#yonetim')return;
/* f: çerçevesiz, çerçeveli. Fiyatlar açılışta yönetim panelindeki ürün koduna (k) göre güncellenir. */
const P=[
 {id:'kopek',n:'Sohbet',k:'00004',f:{30:[600,750],50:[650,850]},c:['Portre']},
 {id:'tekir',n:'Beş Dakika Daha',c:['Yeni', 'Kediler']},
 {id:'kedi',n:'Kara Kedi',c:['Portre','Kediler']},
 {id:'kapi',n:'Aralık Kapı',c:['Yeni', 'Manzara']},
 {id:'yuz',n:'Renkli Yüz',c:['Soyut','Portre']},
 {id:'yagmur',n:'Sarı Yağmurluk',c:['Yeni', 'İnsan']},
 {id:'ikili',n:'Yan Yana',k:'00009',f:{30:[450,500],50:[550,600]},c:['Line Art']},
 {id:'kizil',n:'Kızıl Kıyı',c:['Yeni', 'Manzara']},
 {id:'deniz',n:'Açık Deniz',c:['Manzara']},
 {id:'balkon',n:'Bir Bölüm Daha',c:['Yeni', 'Line Art']},
 {id:'geo',n:'Kırık Düzlem',k:'00017',f:{30:[450,500],50:[550,600]},c:['Geometrik']},
 {id:'vapur',n:'Vapuru Kaçırdık',c:['Yeni', 'Kediler']},
 {id:'kahvekedi',n:'Kahve ve Kedi',k:'00007',f:{30:[450,500],50:[550,600]},c:['Line Art','Kediler']},
 {id:'sarki',n:'Kendi Şarkısı',c:['Yeni', 'İnsan']},
 {id:'neon',n:'Neon Ruhlar',k:'00011',f:{30:[450,650],50:[600,750]},c:['Soyut']},
 {id:'toprak',n:'Toprak ve Su',c:['Yeni', 'Manzara']},
 {id:'kutu',n:'Benekli Kutu',c:['Geometrik']},
 {id:'yinede',n:'Yine de',c:['Yeni', 'İnsan']},
 {id:'puma',n:'Puma',k:'00016',f:{30:[500,600],50:[650,700]},c:['Portre']},
 {id:'oglen',n:'Öğleden Sonra',c:['Yeni', 'Line Art']},
 {id:'leke',n:'Taş Yatağı',k:'00006',f:{30:[450,500],50:[550,600]},c:['Soyut','Geometrik']},
 {id:'koy',n:'Akşam Koyu',c:['Yeni', 'Manzara']},
 {id:'pembe',n:'Parıltı',k:'00010',f:{30:[500,600],50:[550,750]},c:['Soyut']},
 {id:'reverans',n:'Reverans',c:['Yeni', 'İnsan']},
 {id:'ipler',n:'İpler',c:['Portre']},
 {id:'sessiz',n:'Sessiz Kıyı',c:['Yeni', 'Manzara']},
 {id:'yaprak',n:'Balkonda',c:['Yeni', 'Line Art']}];
const EK=[];
const FR={yok:['Çerçevesiz','linear-gradient(135deg,#fff 46%,#d22 46% 54%,#fff 54%)'],ahsap:['Ahşap çerçeve','#a98258'],siyah:['Siyah çerçeve','#141414'],beyaz:['Beyaz çerçeve','#fff']},SZ={30:'30×40',50:'50×70'};
const $=i=>document.getElementById(i),by=id=>P.find(p=>p.id===id)||EK.find(p=>p.id===id),src=p=>p.u||`/duvar/${p.id}.jpg`,tl=n=>n.toLocaleString('tr-TR')+' TL';
const price=(p,s,f)=>p.f?Math.round(p.f[s][f==='yok'?0:1]*(1-(p.d||0)/100)):0,fy=(p,s,f)=>p.f?tl(price(p,s,f)):'Fiyat sor',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let gece=false,fav=[],size=50,frame='siyah',L=P,F=P[0],det=false;

/* sepet ve liste */
let cart=[],bekle=[],code=false;
try{const d=JSON.parse(localStorage.luuz2||'{}');cart=(d.cart||[]).filter(i=>by(i.id));bekle=(d.cart||[]).filter(i=>!by(i.id));code=!!d.code;fav=(d.fav||[]).filter(by);gece=!!d.gece}catch(e){}
const add=(id,s,f)=>{const i=cart.find(i=>i.id===id&&i.s===s&&i.f===f);i?i.q++:cart.push({id,s,f,q:1});sync();$('say').textContent=by(id).n+' sepete eklendi';window.gtag?.('event','add_to_cart',{currency:'TRY',value:price(by(id),s,f),items:[{item_id:by(id).k||id,item_name:by(id).n}]})};
const hit=()=>{const q=document.querySelector('.lb .cb');if(q){q.classList.remove('hit');void q.offsetWidth;q.classList.add('hit')}$('cartb').classList.remove('hit');void $('cartb').offsetWidth;$('cartb').classList.add('hit')};
/* rakamları dönen fiyat */
function rol(el,t){if(el._t===t)return;const ex=el._t;el._t=t;if(calm||!/\d/.test(t)||!ex||!/\d/.test(ex)){el.innerHTML='';if(!/\d/.test(t)||calm){el.textContent=t;return}}
 let v=el.querySelector('.vh');if(!v){el.innerHTML='<span class="vh"></span><span class="ro" aria-hidden="true"></span>';v=el.firstChild}v.textContent=t;
 const ro=el.lastChild,A=[...ro.children].reverse(),C=[...t].reverse();
 C.forEach((c,i)=>{const d=/\d/.test(c),o=A[i];if(o&&o.className===(d?'dg':'ha')){if(d)o.firstChild.style.translate=`0 ${-c*1.2}em`;else o.textContent=c;return}
  const n=document.createElement('span');n.className=d?'dg':'ha';if(d){n.innerHTML='<i>0\n1\n2\n3\n4\n5\n6\n7\n8\n9</i>';n.firstChild.style.translate=`0 ${-c*1.2}em`}else n.textContent=c;if(o){o.replaceWith(n);A[i]=n}else ro.prepend(n)});
 A.slice(C.length).forEach(o=>o.remove())}
/* boyut ve çerçeve */
const boyHT=v=>`<div class="boy" role="group" aria-label="Boyut">${[30,50].map(s=>`<button data-s="${s}" aria-pressed="${s===v}" aria-label="${SZ[s]} cm">${SZ[s]}</button>`).join('')}</div>`;
const cerHT=v=>`<div class="ko" role="group" aria-label="Çerçeve">${Object.keys(FR).map(f=>`<button data-f="${f}" aria-pressed="${f===v}" aria-label="${FR[f][0]}" title="${FR[f][0]}"><i class="${f}"></i></button>`).join('')}</div>`;
/* sepet duvarı */
$('cart').innerHTML=`<div class="hd"><h2>Senin duvarın</h2><button data-x>Kapat</button></div><div id="sd"></div><div id="al"><div id="fs"><ul id="fl"></ul><div class="fr"><span id="da"></span><span>Kargo ücretsiz</span></div><div class="fr" id="fi"></div><div class="fr" id="fq"></div><div class="fr" id="fp"></div><div class="fr T"><span>Toplam</span><span id="ft"></span></div><a class="pill" id="wa" data-wa target="_blank" rel="noopener">WhatsApp ile sipariş ver</a><small>Mesajın hazır gelir, ödemeyi orada netleştiririz.</small></div><div id="ed"></div></div>`;
const SI=new Map();let sec=null,gh=null,yuva=[],tut=null,un=0;
function oner(){if(!cart.length||cart.length>5)return null;const ids=cart.map(i=>i.id).filter(i=>PAL[i]);if(!ids.length)return null;const b=P.filter(p=>p.f&&PAL[p.id]&&!cart.some(i=>i.id===p.id)).map(p=>[ids.reduce((t,i)=>t+uyum(PAL[i],PAL[p.id])+uyum(PAL[p.id],PAL[i]),0),p.id]).sort((a,b)=>b[0]-a[0])[0];if(!b)return null;const l=cart[cart.length-1];return{id:b[1],s:l.s,f:l.f,q:1,g:1}}
/* sepet duvarı, ana duvarın kendisinden çizilir */
const siva=()=>{if(!R||!init.ok)return null;const w=Math.min(1600,Math.round(innerWidth*1.5)),h=Math.round(w*innerHeight/innerWidth),o=[X.N.value,X.P.value.clone(),X.V.value.clone()],vis=scene.children.map(c=>c.visible),pr=R.getPixelRatio();scene.children.forEach(c=>c.visible=c===wallM);X.N.value=gece?1:0;R.setPixelRatio(1);R.setSize(w,h,false);X.R.value.set(w,h);const V=innerWidth<900?2.6:3;X.V.value.set(V*w/h,V);X.P.value.set(3.1,1.7);R.render(scene,cam);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(cv,0,0,w,h);X.N.value=o[0];X.P.value.copy(o[1]);X.V.value.copy(o[2]);scene.children.forEach((c,i)=>c.visible=vis[i]);R.setPixelRatio(pr);fit();R.render(scene,cam);return c};
function eleman(i){const e=document.createElement('button');e.innerHTML='<span class="ce"><img alt="" draggable="false"></span><span class="rl"></span><span class="fi"></span>';e.className='as'+(i.g?' gh':' yeni');e.addEventListener('animationend',a=>{if(a.animationName==='acr')e.classList.remove('yeni')});$('sd').append(e);return e}
function asili(){if(!$('cart').open)return;if(!$('sd').querySelector('canvas')){const c=siva();if(c)$('sd').prepend(c)}
 const g=oner();if(!g||!gh||g.id!==gh.id){if(gh){const e=SI.get(gh);SI.delete(gh);e?.remove()}gh=g}else Object.assign(gh,g);
 for(const[i,e]of SI)if(i!==gh&&!cart.includes(i)){SI.delete(i);e.classList.remove('yeni');e.classList.add('in');e.disabled=true;setTimeout(()=>e.remove(),calm?0:1000)}
 const T=[...cart,...(gh?[gh]:[])];T.forEach(i=>{let e=SI.get(i);if(!e){e=eleman(i);SI.set(i,e)}const p=by(i.id),im=e.querySelector('img');if(im.getAttribute('src')!==src(p))im.src=src(p);const c=e.firstChild;c.style.background=i.f==='ahsap'?WOOD:i.f==='yok'?'#f4f2ec':FR[i.f][1];e.classList.toggle('cv',i.f!=='yok');e.classList.toggle('sec',i===sec);e.lastChild.textContent=i.g?'+ Yanına yakışır':(i.q>1?i.q+' adet, ':'')+(p.f?tl(price(p,i.s,i.f)*i.q):'Fiyat sor');e.setAttribute('aria-label',i.g?`${p.n} bu duvara yakışır, ekle`:`${p.n}, ${SZ[i.s]} cm, ${FR[i.f][0]}. Düzenle`)});
 $('sd').classList.toggle('sc',!!sec);
 const W=$('sd').clientWidth-36,H=$('sd').clientHeight-26,gx=W>600?34:18,gy=40,n=T.length;let b=null;
 for(let R=1;R<=Math.min(4,n);R++){const rows=[],per=n/R;for(let k=0;k<R;k++)rows.push(T.slice(Math.round(k*per),Math.round((k+1)*per)));const mh=rows.map(o=>Math.max(...o.map(i=>dims(i)[1]))),k=Math.min(...rows.map(o=>(W-gx*(o.length-1))/o.reduce((t,i)=>t+dims(i)[0],0)),(H-gy*R)/mh.reduce((a,b)=>a+b,0));if(!b||k>b.k*1.04)b={k,rows,mh}}
 yuva=[];if(!b)return;const k=Math.min(b.k,H*.66/70),top=(H-(b.mh.reduce((a,x)=>a+x*k,0)+gy*b.rows.length))/2+12;let y=top;
 b.rows.forEach((o,ri)=>{const w=o.reduce((t,i)=>t+dims(i)[0]*k,0)+gx*(o.length-1);let x=18+(W-w)/2;o.forEach(i=>{const[a,h,q]=dims(i),e=SI.get(i),yy=y+(b.mh[ri]*k-h*k)/2;yuva.push([x+a*k/2,yy+h*k/2,i]);e.style.width=a*k+'px';e.style.height=h*k+'px';e.style.setProperty('--p',q*k+'px');if(!tut||tut.i!==i||!tut.on)e.style.transform=`translate(${x}px,${yy}px)`;x+=a*k+gx});y+=b.mh[ri]*k+gy})}
$('sd').addEventListener('pointerdown',e=>{const el=e.target.closest('.as'),i=el&&[...SI].find(x=>x[1]===el)?.[0];if(!i||tut){if(!el&&sec){sec=null;sync()}return}const b=el.getBoundingClientRect(),s=$('sd').getBoundingClientRect();tut={i,el,id:e.pointerId,x:e.clientX,y:e.clientY,ox:b.left-s.left,oy:b.top-s.top,w:b.width,h:b.height};el.setPointerCapture(e.pointerId)});
$('sd').addEventListener('pointermove',e=>{const t=tut;if(!t||e.pointerId!==t.id||t.i.g)return;const dx=e.clientX-t.x,dy=e.clientY-t.y;if(!t.on&&Math.hypot(dx,dy)<7)return;if(!t.on){t.on=true;t.el.classList.add('tut')}t.el.style.transform=`translate(${t.ox+dx}px,${t.oy+dy}px) rotate(${Math.max(-4,Math.min(4,dx*.03))}deg)`;
 const X=t.ox+dx+t.w/2,Y=t.oy+dy+t.h/2,h=yuva.filter(v=>!v[2].g).map(v=>[Math.hypot(v[0]-X,v[1]-Y),v[2]]).sort((a,b)=>a[0]-b[0])[0];if(h&&h[1]!==t.i){const a=cart.indexOf(t.i),b=cart.indexOf(h[1]);cart.splice(a,1);cart.splice(b,0,t.i);asili()}});
const birak=e=>{const t=tut;if(!t||e.pointerId!==t.id)return;tut=null;t.el.classList.remove('tut');if(t.on){sync();return}if(e.type==='pointerup')dokun(t.i)};
$('sd').addEventListener('pointerup',birak);$('sd').addEventListener('pointercancel',birak);
$('sd').addEventListener('click',e=>{if(e.detail===0){const el=e.target.closest('.as'),i=el&&[...SI].find(x=>x[1]===el)?.[0];if(i)dokun(i)}});
$('sd').addEventListener('keydown',e=>{const el=e.target.closest('.as'),i=el&&[...SI].find(x=>x[1]===el)?.[0],a=cart.indexOf(i),k={ArrowLeft:-1,ArrowRight:1}[e.key];if(a<0||!k||!cart[a+k])return;e.preventDefault();cart.splice(a,1);cart.splice(a+k,0,i);sync()});
function dokun(i){if(i.g){const y={id:i.id,s:i.s,f:i.f,q:1};SI.get(i)?.remove();SI.delete(i);gh=null;cart.push(y);sync();$('say').textContent=by(i.id).n+' duvara asıldı'}else{sec=sec===i?null:i;sync()}}
function sync(){
 try{localStorage.luuz2=JSON.stringify({cart:[...cart,...bekle],code,fav,gece})}catch(e){}
 if(sec&&!cart.includes(sec))sec=null;
 const n=cart.reduce((a,i)=>a+i.q,0),s=cart.reduce((a,i)=>a+price(by(i.id),i.s,i.f)*i.q,0),d=code?Math.round(s*.15):0,sr=cart.filter(i=>!by(i.id).f).reduce((a,i)=>a+i.q,0);$('n').textContent=n||'';document.querySelectorAll('.nn').forEach(e=>e.textContent=n||'');kalpSay();document.querySelectorAll('.cb').forEach(e=>e.setAttribute('aria-label',n?`Sepet, ${n} poster`:'Sepet, boş'));
 const m=encodeURIComponent('Merhaba, sipariş vermek istiyorum:\n'+cart.map(i=>{const p=by(i.id);return`${i.q} adet ${p.n}${p.k?` (${p.k})`:''}, ${SZ[i.s]} cm, ${FR[i.f][0]}: ${p.f?tl(price(p,i.s,i.f)*i.q):'fiyatını öğrenmek istiyorum'}`}).join('\n')+(d?'\nİlk sipariş indirimi (%15): -'+tl(d):'')+(s?'\nToplam: '+tl(s-d):''));
 $('cart').classList.toggle('bos',!n);let em=$('sd').querySelector('.emp');if(!n&&!em)$('sd').insertAdjacentHTML('beforeend','<div class="emp">Duvarın boş. Sonsuz duvardan bir poster seç, buraya asalım.<button class="pill" data-x>Poster seç</button></div>');if(n&&em)em.remove();
 $('wa').href='https://wa.me/905060342409?text='+m;
 $('da').textContent=n+' poster';$('fl').innerHTML=cart.map(i=>{const p=by(i.id);return`<li><span><b>${i.q>1?i.q+' × ':''}${p.n}</b>${SZ[i.s]}, ${FR[i.f][0].toLocaleLowerCase('tr')}</span><span>${p.f?tl(price(p,i.s,i.f)*i.q):'Fiyat sor'}</span></li>`}).join('');
 $('fi').innerHTML=code?'<span>Hoş geldin, ilk siparişin</span><button class="lk" data-code>Kaldır</button>':'<span>Bizden ilk siparişin mi?</span><button class="lk" data-code>Evet, ilk</button>';$('fq').innerHTML=d?`<span>Sana özel fiyat</span><span>−${tl(d)}</span>`:'';$('fp').innerHTML=sr?`<span>${sr} poster</span><span>Fiyatı WhatsApp’ta</span>`:'';rol($('ft'),s?tl(s-d):'Fiyat sor');
 $('al').classList.toggle('duz',!!sec);if(sec){const p=by(sec.id);$('ed').style.setProperty('--im',`url(${src(p)})`);$('ed').innerHTML=`<div class="eb"><h3>${p.n}</h3><span>${p.f?tl(price(p,sec.s,sec.f)*sec.q):'Fiyat sor'}</span></div><div class="es">${boyHT(sec.s)}${cerHT(sec.f)}</div><div class="es"><div class="ad"><button data-q="-1" aria-label="Azalt" ${sec.q<2?'disabled':''}>−</button><output>${sec.q}</output><button data-q="1" aria-label="Artır">+</button></div><button class="lk" data-del>Duvardan indir</button></div><button class="pill" data-ok>Tamam</button>`}else $('ed').innerHTML='';
 asili()}
$('cart').addEventListener('click',e=>{const a=e.target.closest('[data-wa]');if(a){window.gtag?.('event','begin_checkout',{currency:'TRY'});return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset,ak=document.activeElement?.closest('#ed')?Object.entries(d)[0]:null;if('x'in d)return $('cart').close();if('code'in d){code=!code;return sync()}if('ok'in d){sec=null;return sync()}if(!sec)return;
 if('del'in d){cart.splice(cart.indexOf(sec),1);sec=null}else if(d.q)sec.q=Math.max(1,sec.q+ +d.q);else if(d.s)sec.s=+d.s;else if(d.f)sec.f=d.f;else return;sync();if(ak)$('ed').querySelector(`[data-${ak[0]}="${ak[1]}"]`)?.focus()});
$('cart').addEventListener('close',()=>{sec=null;for(const e of SI.values())e.remove();SI.clear();gh=null;});
$('cartb').onclick=()=>{$('cart').showModal();sync()};addEventListener('resize',()=>asili());
const HK={tekir:'Çay soğuyor, vapur geçiyor. Onun umurunda değil, beş dakika daha uyuyacak.',kapi:'Karanlığın ortasında aralık kalmış bir kapı. Işığa mı yürüyor, ışıktan mı uzaklaşıyor? Karar senin.',yagmur:'Herkes takım elbisesinin içinde, başı önde. Biri kollarını açmış, sarı yağmurluğuyla günün tadını çıkarıyor.',kizil:'Yırtılmış kâğıtlardan bir sahil. Kızıl tepeler denize iniyor, sular yavaşça kıvrılıyor.',balkon:'Kitap elinde, gözü sokakta. Bir bölüm daha okuyup kalkacak, öyle diyor.',vapur:'Vapur gitti, çay taze. Sarı kedi olan bitenden gayet memnun.',sarki:'Herkes bir yere yetişiyor. O, yalnızca kendisinin duyduğu bir şarkıda dans ediyor.',toprak:'Kat kat toprak, kat kat deniz. Aralarında ince beyaz bir köpük çizgisi.',yinede:'Bütün başlar öne eğik, bir tek onunki yukarıda. Kalabalığa rağmen, yine de.',oglen:'Birkaç çizgi, bir leke yeşil. Yapacak hiçbir şeyi olmayan bir öğleden sonra.',koy:'Güneş çekilmiş, tepeler hâlâ sıcak. Koyda tek bir dalga yok.',reverans:'Kalabalık akıp geçerken biri durup selam veriyor. Belki de sana.',sessiz:'Uzun bir kumsal, derin bir mavi. Denize bakıp hiç konuşmamak gibi.',yaprak:'Bitkiler büyümüş, kapı açık kalmış. Evin en sakin köşesi iki adım dışarıda.',kopek:'İki köpek, bir dağ, bitmeyen bir laf. Sarı olan anlatıyor, beyaz olan dinliyor.',kedi:'Bir şey duydu ama söylemiyor. Gözleri odanın en dikkatli köşesi olacak.',yuz:'Yapraklar, lekeler, noktalar. Biraz geri çekilince hepsi sana bakan bir yüz.',ikili:'İki kişi, tek bir çizgi. Konuşmaya başlamadan hemen önceki an.',deniz:'Ufukta küçük bir yelken, üstünde koca bir bulut. Pencere olmayan duvara pencere.',geo:'Kırmızı, mavi ve siyah birbirine yaslanmış. Biri çekilse hepsi devrilecek gibi.',kahvekedi:'Elinde kahve, ayağının dibinde kedi. Acelesi olmayan bir sabahın çizgisi.',neon:'Işık yandı, şekiller erimeye başladı. Gece geç saatin renkleri.',kutu:'Masanın üstünde benekli bir kutu. İçinde ne olduğunu kimse sormuyor.',puma:'Pembe ışıkta bir baş dönüşü. Güçlü ama telaşsız.',leke:'Nehrin parlattığı taşlar gibi. Siyah ve krem, başka hiçbir şey.',pembe:'Şekli yok, sıcaklığı var. Odadaki ışık değiştikçe o da değişir.',ipler:'İpler kimin elinde? Kukla mı oynatıyor, oynatılan mı? Karar senin.'};
/* --- liste: sergi salonu --- */
let lk='Tümü',lf='yok',lg='kucuk';const LIO='IntersectionObserver'in window&&!calm?new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('acik');LIO.unobserve(e.target)}}),{root:null,rootMargin:'0px 0px -8% 0px'}):null;
const KY='Kaydettiklerim',lsec=()=>[...P,...EK].filter(p=>lk==='Tümü'||(lk===KY?fav.includes(p.id):p.c?.includes(lk)));
const lcats=()=>['Tümü',...(fav.length||lk===KY?[KY]:[]),...[...new Set(['Yeni',...P.flatMap(p=>p.c)])].filter(c=>P.filter(p=>p.c.includes(c)).length>1)];
$('list').innerHTML=`<div class="lb"><button data-x aria-label="Duvara dön"><img class="logo" src="/duvar/logo-black.png" alt="luuz poster" width="311" height="124"></button><button class="ls" data-top aria-current="page">Tüm Posterler</button><div class="r"><button class="kb" data-kay aria-label="Kaydettiklerim"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z"/></svg><span></span></button><button class="lamba" data-isik aria-label="Akşam ışığı" aria-pressed="false"><svg viewBox="0 0 28 28" aria-hidden="true"><path class="isk" d="M8.5 18.5L5.5 24M14 19.5V25.5M19.5 18.5L22.5 24"/><path d="M14 2v5"/><path class="abj" d="M5 16.5C5 11 9 7 14 7s9 4 9 9.5z"/></svg></button><button class="cb" data-cart aria-label="Sepet"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 9.5h18l1.2 15.5H3.8z"/><path d="M9.5 12.5V8a4.5 4.5 0 0 1 9 0v4.5"/></svg><span class="nn"></span></button></div></div><button class="lbk" data-x><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 3l-7 7 7 7"/></svg>Duvara dön</button><header class="lh"><h2><span id="lt1"></span><sup id="ls"></sup></h2><div class="la"><div class="lc x" id="lc" role="group" aria-label="Kategoriler"></div><div class="lf"><span id="lfn"></span><div class="ko" role="group" aria-label="Hepsini bu çerçeveyle göster">${Object.keys(FR).map(f=>`<button data-c="${f}" aria-label="${FR[f][0]}" title="${FR[f][0]}"><i class="${f}"></i></button>`).join('')}</div></div></div></header><div class="g" id="lgr"></div>
<div class="fx"><p><b>Ücretsiz kargo</b>Türkiye’nin her yerine, 2-4 iş gününde.</p><p><b>14 gün iade</b>Duvarında istediğin gibi durmadıysa geri gönder.</p><p><b>Özel koruyucu paket</b>200 gr mat kuşe, çerçevelide doğal ahşap ve yansıma yapmayan cam.</p><p><b>Bize yaz</b><a href="https://wa.me/905060342409" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:info@luuz.com.tr">info@luuz.com.tr</a><a href="https://instagram.com/luuz.art" target="_blank" rel="noopener">Instagram</a></p></div>`;
function drawList(){const A=lsec();$('ls').textContent=A.length||'';$('lt1').textContent=lk==='Tümü'?'Tüm posterler':lk;$('lc').innerHTML=lcats().map(c=>`<button data-k="${c}" aria-pressed="${c===lk}">${c}</button>`).join('');$('lfn').textContent=FR[lf][0];$('list').querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===lf));$('list').className='c-'+lf+' '+lg+(lk===KY?' kay':'');
 $('lgr').innerHTML=A.map(p=>`<article class="lp${LIO?'':' acik'}"><div class="lr"><button class="ph" ${p.u?'data-a':'data-o'}="${p.id}" aria-label="${p.n}, ürün sayfası"><span class="ck"><img src="${src(p)}" alt="" loading="lazy"></span><i class="lu"></i></button>${p.u?'':`<button class="hz" data-h="${p.id}" aria-label="${p.n}, hızlı incele"><svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg><span>Hızlı incele</span></button>`}${lk===KY?`<button class="kc" data-kc="${p.id}" aria-label="${p.n}, kaydedilenlerden çıkar"><svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z"/></svg></button>`:''}</div><div class="lt2"><b>${p.n}</b><small>${p.f?tl(price(p,30,lf))+'’den':'Fiyat sor'}</small><button class="pl" data-a="${p.id}" aria-label="${p.n}, 50×70 ${FR[lf][0].toLocaleLowerCase('tr')}, sepete ekle">+</button></div></article>`).join('')||(lk===KY?'<div class="kbos"><svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z"/></svg>Henüz kaydettiğin poster yok. Duvarda beğendiğin posterin kalbine dokun, burada seni beklesin.<button data-k="Tümü">Tüm posterlere bak</button></div>':'');if(LIO)$('lgr').querySelectorAll('.lp').forEach(e=>LIO.observe(e))}
drawList();
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.closest('button').dataset;if('x'in d)$('list').close();if('kay'in d)kalpAc();if('kc'in d){fav.splice(fav.indexOf(d.kc),1);sync();ui();b.closest('.lp').classList.add('git');setTimeout(drawList,calm?0:280)}if('top'in d&&lk===KY){lk='Tümü';drawList()}if('top'in d)$('list').scrollTo({top:0,behavior:calm?'auto':'smooth'});if('isik'in d)$('mode').click();if('cart'in d)$('cartb').click();
 if(d.k){lk=d.k;drawList();}
 if(d.c){lf=d.c;$('lfn').textContent=FR[lf][0];$('list').className='c-'+lf+' '+lg+(lk===KY?' kay':'');$('list').querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));const A=lsec();$('lgr').querySelectorAll('small').forEach((s,i)=>{const p=A[i];if(p.f)rol(s,tl(price(p,30,lf))+'’den')})}
 if(d.a){add(d.a,50,lf);b.classList.add('ok');if(b.className.includes('pl')){b.textContent='✓';setTimeout(()=>{b.textContent='+';b.classList.remove('ok')},1300)}}
 if(d.h){frame=lf;syncOpts();openMine(d.h)}if(d.o){$('list').close();if(lf!=='yok'){frame=lf;syncOpts()}goTo(d.o)}};
const lduvar=()=>{if(!$('list').querySelector('canvas')){const c=siva();if(c)$('list').prepend(c)}};
$('all').onclick=()=>{$('list').showModal();lduvar()};

/* alt panel */
$('opts').innerHTML=boyHT(size)+cerHT(frame);
const syncOpts=()=>$('opts').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s?+x.dataset.s===size:x.dataset.f===frame));
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s)size=+b.dataset.s;else frame=b.dataset.f;
 $('opts').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s?+x.dataset.s===size:x.dataset.f===frame));ui();wake()};
let shown='';
function ui(){const f=det?frame:'yok',b=document.body;b.classList.toggle('det',det);b.classList.toggle('gece',gece);
 $('logo').src=`/duvar/logo-${gece?'white':'black'}.png`;document.querySelectorAll('.lamba').forEach(b=>b.setAttribute('aria-pressed',gece));rol($('pr'),fy(F,size,f));$('opts').style.setProperty('--im',`url(${src(F)})`);$('look').textContent=det?'Duvarımda':'İncele';
 const h=fav.includes(F.id);$('fv').setAttribute('aria-pressed',h);$('fv').setAttribute('aria-label',h?'Kaydedilenlerden çıkar':'Kaydet');
 if(shown!==F.id){shown=F.id;$('nm').innerHTML=`<span>${F.n}</span>`;$('nm').classList.toggle('uzun',F.n.length>17)}fit()}
$('mode').onclick=()=>{gece=!gece;sync();ui();document.querySelectorAll('#sd canvas,#list>canvas').forEach(c=>c.remove());asili();if($('list').open)lduvar();wake()};
let cat='Tümü';const KAY='Kaydettiklerim';
function setCat(c){cat=c;L=c==='Tümü'?P:c===KAY?P.filter(p=>fav.includes(p.id)):P.filter(p=>p.c.includes(c));cells.forEach(m=>{if(item(m.c,m.r)!==m.it)m.swap=true});F=item(...focusCell());ui();wake()}
const step=k=>{const[c,r]=focusCell();kes();fk=0;setT(c+k,r)};$('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);

/* ===== duvarımda: saat, dizilim, öneri ===== */
const PAL={"tekir":[[77,1,9,0.34],[30,10,16,0.2],[12,4,6,0.16],[48,-7,5,0.13],[56,11,22,0.11],[53,35,42,0.07]],"kapi":[[27,-4,-12,0.44],[8,1,-5,0.25],[15,0,-6,0.22],[41,-5,-4,0.04],[32,6,10,0.03],[67,7,20,0.02]],"yagmur":[[91,0,7,0.4],[42,-3,-32,0.2],[63,-6,-25,0.15],[22,1,-19,0.12],[64,4,1,0.08],[67,25,32,0.04]],"kizil":[[86,1,9,0.42],[28,-4,-10,0.2],[83,3,12,0.17],[46,33,37,0.12],[64,5,9,0.05],[17,19,12,0.03]],"balkon":[[92,0,9,0.53],[62,-12,31,0.13],[77,-1,8,0.12],[58,0,7,0.09],[94,0,9,0.07],[34,-2,7,0.06]],"vapur":[[60,-12,5,0.33],[12,1,5,0.21],[26,12,18,0.16],[47,-4,14,0.13],[55,23,37,0.09],[75,5,20,0.08]],"sarki":[[87,0,5,0.8],[79,8,16,0.07],[71,17,36,0.04],[35,-2,4,0.03],[68,-8,22,0.03],[57,41,52,0.03]],"toprak":[[85,3,11,0.36],[30,-4,-15,0.27],[32,27,31,0.13],[48,26,41,0.12],[51,-3,-4,0.06],[63,13,29,0.05]],"yinede":[[74,-1,10,0.38],[12,2,0,0.3],[28,-1,0,0.16],[19,2,1,0.11],[37,8,13,0.04],[62,21,51,0.01]],"oglen":[[93,-1,5,0.67],[60,-12,43,0.12],[74,-1,5,0.07],[53,0,3,0.06],[23,-1,5,0.05],[95,0,5,0.04]],"koy":[[83,2,13,0.45],[29,-8,-16,0.29],[50,34,42,0.1],[32,28,27,0.08],[10,-1,-9,0.05],[93,0,7,0.03]],"reverans":[[88,0,6,0.79],[60,-6,3,0.06],[76,9,20,0.06],[62,11,41,0.04],[26,0,-1,0.03],[60,44,54,0.02]],"sessiz":[[87,2,9,0.45],[30,-4,-14,0.16],[81,5,15,0.13],[40,30,34,0.12],[36,-5,-12,0.1],[62,0,2,0.04]],"yaprak":[[88,0,7,0.68],[58,-13,34,0.1],[25,-2,5,0.07],[47,0,4,0.06],[65,0,5,0.05],[79,-1,7,0.05]],"kedi":[[9,-1,-1,0.28],[62,-17,-11,0.21],[78,-6,-1,0.2],[31,-3,-2,0.15],[54,-6,-2,0.13],[49,15,4,0.03]],"yuz":[[81,-6,75,0.3],[58,50,5,0.18],[30,-25,21,0.17],[76,10,-2,0.12],[33,25,-56,0.12],[50,62,47,0.11]],"ikili":[[90,0,0,0.45],[88,0,0,0.34],[95,0,0,0.1],[70,0,0,0.05],[80,0,0,0.04],[54,0,0,0.02]],"deniz":[[61,-2,-23,0.22],[72,-1,-14,0.18],[42,6,-42,0.17],[40,-2,-22,0.16],[53,-1,-32,0.15],[82,1,2,0.12]],"geo":[[39,-5,-12,0.22],[58,38,22,0.2],[50,45,28,0.18],[81,5,10,0.17],[19,-1,0,0.15],[52,-1,-2,0.08]],"kahvekedi":[[90,0,0,0.62],[95,0,0,0.19],[84,0,1,0.08],[75,0,1,0.07],[64,-1,1,0.03],[47,-2,0,0.01]],"neon":[[46,26,-50,0.2],[62,-22,-2,0.19],[66,-31,15,0.19],[51,12,-38,0.15],[57,-4,-22,0.14],[69,-36,36,0.13]],"kopek":[[86,0,0,0.24],[79,-4,38,0.24],[77,-12,-11,0.19],[59,-2,40,0.14],[89,-2,17,0.13],[56,6,4,0.05]],"kutu":[[51,62,44,0.29],[81,-7,73,0.26],[69,34,0,0.19],[34,-27,16,0.11],[55,11,-45,0.08],[17,10,-22,0.07]],"puma":[[8,1,0,0.23],[23,3,1,0.18],[40,6,2,0.18],[72,9,2,0.16],[57,12,2,0.14],[51,-4,-4,0.12]],"leke":[[14,-1,0,0.45],[85,1,6,0.22],[93,0,3,0.1],[28,-1,0,0.1],[44,-1,0,0.1],[68,0,2,0.03]],"pembe":[[73,18,-6,0.23],[78,12,-3,0.22],[64,35,-12,0.17],[69,27,-9,0.13],[67,20,-19,0.13],[60,41,-14,0.12]],"ipler":[[84,0,83,0.46],[1,0,0,0.31],[35,55,-89,0.13],[96,0,2,0.07],[43,-1,42,0.02],[52,24,-4,0.02]]};
const RW=350,RH=350/1.5,RB=-2.67; /* fotoğrafın kapladığı duvar, cm */
const RO={salon:{x:-16,y:150,cx:-10},konsol:{x:26,y:152,cx:10}};
const LAY={tek:['Tek',1],ikili:['İkili',2],uclu:['Üçlü',3],asim:['Asimetrik',3]};
const TABS=()=>room==='own'?[['oda','Oda'],['oneri','Öneri'],['dizi','Dizilim'],['poster','Poster'],['cerceve','Çerçeve'],['boy','Boyut']]:[['oda','Oda'],['saat','Saat'],['dizi','Dizilim'],['poster','Poster'],['cerceve','Çerçeve']];
let room='salon',tab='saat',lay='tek',items=[],act=0,mx=0,my=0,own=null,oneri=null,pan=[0,0],SW=0,SH=0,q4=null,hour=15,szv=36,play=0;
const FCM=f=>f==='yok'?0:1.7,dims=i=>{const[a,b]=i.bo||(i.s===30?[30,40]:[50,70]),k=FCM(i.f);return[a+2*k,b+2*k,k]};
const WOOD='repeating-linear-gradient(91deg,rgba(70,40,15,.10) 0 1px,transparent 1px 4px,rgba(255,235,200,.10) 4px 5px,transparent 5px 9px),#a98258',FCOL={ahsap:[.40,.235,.115],siyah:[.012,.011,.010],beyaz:[.80,.79,.76],yok:[0,0,0]};
/* renk uyumu */
const chr=c=>Math.hypot(c[1],c[2]),near2=(a,b)=>Math.exp(-((a[0]-b[0])**2*.35+(a[1]-b[1])**2+(a[2]-b[2])**2)/1100);
const uyum=(A,B)=>A.reduce((t,a)=>t+a[3]*(.3+chr(a)/60)*Math.max(...B.map(b=>near2(a,b)*Math.min(1,b[3]*4))),0);
const esler=(id,n)=>P.filter(p=>p.id!==id).map(p=>[uyum(PAL[id],PAL[p.id])+uyum(PAL[p.id],PAL[id]),p.id]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]);
function setLay(l){lay=l;const n=LAY[l][1],base=items[0]||{id:F.id,s:size,f:frame};if(items.length<n){const e=esler(base.id,12).filter(x=>!items.some(i=>i.id===x));while(items.length<n)items.push({id:e.shift(),s:base.s,f:base.f})}items.length=n;if(l==='asim')items.forEach((i,k)=>i.s=k?30:50);act=Math.min(act,n-1);arrange()}
/* her posterin grup merkezine göre yeri, cm */
function arrange(){const g=6,D=items.map(dims);if(lay==='asim'){const w=D[0][0]+g+Math.max(D[1][0],D[2][0]),h=D[1][1]+g+D[2][1];items[0].x=-w/2+D[0][0]/2;items[0].y=0;for(const k of[1,2]){items[k].x=w/2-Math.max(D[1][0],D[2][0])/2;items[k].y=k===1?h/2-D[1][1]/2:-h/2+D[2][1]/2}}
 else{const t=D.reduce((a,d)=>a+d[0],0)+g*(D.length-1);let x=-t/2;items.forEach((i,k)=>{i.x=x+D[k][0]/2;i.y=0;x+=D[k][0]+g})}}
const bbox=()=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;items.forEach(i=>{const[w,h]=dims(i);a=Math.min(a,i.x-w/2);b=Math.max(b,i.x+w/2);c=Math.min(c,i.y-h/2);d=Math.max(d,i.y+h/2)});return[a,b,c,d]};

/* --- ışık: güneş, gökyüzü ve lamba ayrı katmanlar, gölgelendiricide toplanır --- */
const SCL={"salon": [0.5933, 1.1221, 1.2051], "konsol": [0.5864, 1.1211, 0.7384]};
let G=null;const TX={},NF=10;
const AF=`precision highp float;varying vec2 v;uniform sampler2D ab,lb,b0,b1,aw,lw,w0,w1,mk,p0,p1,p2;uniform vec4 vw,sc;uniform vec3 aC,sC,lC;uniform vec2 dv,sd;uniform float f,ex,sw_;uniform vec4 rc[3];uniform vec4 fc[3];uniform float fw[3];uniform int n;uniform float alt;
vec3 L(sampler2D t,vec2 u,float k){vec3 c=texture2D(t,u).rgb;return pow(c,vec3(2.2))*k;}
float box(vec2 p,vec2 h){vec2 q=abs(p)-h;return length(max(q,0.))+min(max(q.x,q.y),0.);}
vec3 agx(vec3 c){mat3 a=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104),b=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
c=clamp((log2(max(a*c,1e-10))+12.47393)/16.5,0.,1.);vec3 x=c*c,y=x*x;c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232;c=pow(max(c,0.),vec3(1.36));float l=dot(c,vec3(.2126,.7152,.0722));c=l+1.12*(c-l);return clamp(b*c,0.,1.);}
void main(){vec2 u=vw.xy+v*vw.zw,cm=vec2((u.x-.5)*350.,${RB.toFixed(2)}+u.y*${RH.toFixed(2)});
float m=texture2D(mk,u).a;vec3 A=L(ab,u,sc.x),W=L(aw,u,sc.x),K=L(lb,u,sc.z),KW=L(lw,u,sc.z),al=clamp(A/max(W,1e-4),0.,1.3);
vec3 S=mix(L(w0,u-f*dv,sc.y),L(w1,u+(1.-f)*dv,sc.y),f)*sw_,SB=mix(L(b0,u,sc.y),L(b1,u,sc.y),f)*sw_;
float o=1.,os=1.,ol=1.;for(int i=0;i<3;i++){if(i>=n)break;vec2 p=cm-rc[i].xy;o*=1.-.42*smoothstep(6.,-1.5,box(p,rc[i].zw));os*=smoothstep(-.5,1.2,box(p-sd,rc[i].zw));ol*=1.-.72*smoothstep(3.2,-1.4,box(p-vec2(.2,-2.6),rc[i].zw));}
vec3 c=al*(W*aC*o+S*sC*os+KW*lC*ol),I=(W*aC+S*sC+KW*lC)*1.12;
for(int i=0;i<3;i++){if(i>=n)break;vec2 p=cm-rc[i].xy;float d=box(p,rc[i].zw);if(d<0.){vec2 h=rc[i].zw-fw[i];float e=box(p,h);vec3 q;
if(e>0.){vec3 a=fc[i].rgb;if(fc[i].a>.5){float g=abs(p.x)>h.x&&abs(p.y)<=h.y?p.x*5.+sin(p.y*.23)*.5:p.y*5.+sin(p.x*.23)*.5;a*=.86+.2*sin(g*1.7)*sin(g*.63+1.);}float b=smoothstep(.45,0.,-d);float s=(abs(p.x)*h.y>abs(p.y)*h.x?-sign(p.x)*.5:sign(p.y));q=a*I*(1.+.45*b*s)+.012*I;}
else{vec2 t=(p/h)*.5+.5;vec3 a=i==0?texture2D(p0,t).rgb:i==1?texture2D(p1,t).rgb:texture2D(p2,t).rgb;float k=fw[i]>0.?1.-.5*exp(-max(min(h.x+p.x,h.y-p.y),0.)*1.5)-.2*exp(-max(min(h.x-p.x,h.y+p.y),0.)*2.2):1.;q=pow(a,vec3(2.2))*I*1.08*k+(fw[i]>0.?.006:0.)*I;}
c=mix(q,c,smoothstep(-.12,0.,d));}}
vec3 fg=A*aC+SB*sC+K*lC;c=mix(c,fg,m);c=agx(c*ex);c=mix(c,vec3(.085,.074,.058),smoothstep(.16,.0,u.y)*alt);float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(g-.5)*.012,1.);}`;
function gInit(){const T=THREE,cv=document.createElement('canvas');cv.id='gr';const r=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});r.setPixelRatio(Math.min(devicePixelRatio||1,1.75));const u={};
 for(const k of['ab','lb','b0','b1','aw','lw','w0','w1','mk','p0','p1','p2'])u[k]={value:null};
 Object.assign(u,{vw:{value:new T.Vector4()},sc:{value:new T.Vector4()},aC:{value:new T.Vector3()},sC:{value:new T.Vector3()},lC:{value:new T.Vector3()},dv:{value:new T.Vector2()},sd:{value:new T.Vector2()},f:{value:0},ex:{value:1},sw_:{value:0},rc:{value:[0,1,2].map(()=>new T.Vector4())},fc:{value:[0,1,2].map(()=>new T.Vector4())},fw:{value:[0,0,0]},n:{value:0},alt:{value:0}});
 const s=new T.Scene(),m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:AF,depthTest:false,depthWrite:false}));m.frustumCulled=false;s.add(m);G={r,u,s,cam:new T.Camera(),cv,ld:new T.TextureLoader()}}
function loadRoom(k){if(TX[k])return TX[k];const o=TX[k]={ok:false},n=[...['ab','lb','aw','lw'],...Array.from({length:NF},(_,i)=>'b'+i),...Array.from({length:NF},(_,i)=>'w'+i),'mk'];let left=n.length;
 n.forEach(x=>{const t=o['t_'+x]=G.ld.load(`/duvar/oda-${k}-${x}.${x==='mk'?'png':'jpg'}`,()=>{t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;if(!--left){o.ok=true;$('mine').classList.remove('yuk');gDraw()}},undefined,()=>{$('hl').textContent='Oda yüklenemedi. Bağlantını kontrol edip yeniden aç.'});t.generateMipmaps=false;t.minFilter=THREE.LinearFilter});return o}
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},lerp3=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const yon=t=>[.30+1.30*t,-(.28+.62*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.8))];
let gHed=null,gq=0;const gDraw=()=>{if(!gq)gq=requestAnimationFrame(gRender)};
function gRender(){gq=0;if(room==='own'||!G||!(gHed||$('mine').open))return;const o=TX[room];if(!o||!o.ok)return;const u=G.u,h=hour,rm=$('rm'),w=gHed?gHed.w:rm.clientWidth,H=gHed?gHed.H:rm.clientHeight;
 const t=Math.max(0,Math.min(1,(h-8)/10)),x=t*(NF-1),i=Math.min(NF-2,Math.floor(x)),e=Math.sin(Math.PI*t);
 u.ab.value=o.t_ab;u.lb.value=o.t_lb;u.aw.value=o.t_aw;u.lw.value=o.t_lw;u.mk.value=o.t_mk;u.b0.value=o['t_b'+i];u.b1.value=o['t_b'+(i+1)];u.w0.value=o['t_w'+i];u.w1.value=o['t_w'+(i+1)];u.f.value=x-i;
 const A=yon(i/(NF-1)),B=yon((i+1)/(NF-1)),dy=2.06;u.dv.value.set((B[0]-A[0])*dy*100/RW,(B[1]-A[1])*dy*100/RH);const Y=yon(t);u.sd.value.set(Y[0]*3.4,Y[1]*3.4);
 const S=SCL[room];u.sc.value.set(S[0],S[1],S[2],1);u.sw_.value=sm(7.2,8.7,h)*(1-sm(17.2,18.7,h))*(1.02+.5*e);u.sC.value.set(...lerp3([1,.50,.24],[1,.86,.68],Math.pow(e,.65)));
 const day=sm(6,9,h)*(1-sm(16,19.6,h)),tw=Math.exp(-((h-19)**2)/1.1)+Math.exp(-((h-6.8)**2)/1);u.aC.value.set(...lerp3([.020,.028,.046],[.74,.745,.76],day).map((z,k)=>z+tw*[.10,.10,.17][k]));
 const l=1-sm(6,7.4,h)+sm(17.2,18.8,h);u.lC.value.set(l*1.1,l*1.04,l*.98);u.ex.value=Math.pow(2,.95+.22*l*(1-day));
 u.vw.value.set(-pan[0]/SW,1-(H-pan[1])/SH,w/SW,H/SH);u.n.value=items.length;u.alt.value=SH<H-1?1:0;
 items.forEach((it,k)=>{const[a,b,q]=dims(it);u.rc.value[k].set(mx+it.x,my+it.y,a/2,b/2);u.fc.value[k].set(...FCOL[it.f],it.f==='ahsap'?1:0);u.fw.value[k]=q;const T=tex[it.id];u['p'+k].value=T});
 G.r.setSize(w,H,false);G.r.render(G.s,G.cam)}
const saat=h=>`${String(Math.floor(h)).padStart(2,'0')}:${String(Math.floor(h%1*4)*15).padStart(2,'0')}`;
function tickDay(t0){if(!play)return;const now=performance.now();hour+=(now-t0)/1000*1.35;if(hour>=23){hour=23;play=0;panel()}const r=$('hr');if(r){r.value=hour;$('ht').textContent=saat(hour)}gDraw();if(play)requestAnimationFrame(()=>tickDay(now))}

/* --- yerleşim --- */
const yer=()=>{const b=bbox();mx=room==='konsol'?Math.max(RO.konsol.x,-24-b[0]):RO[room].x-(b[0]+b[1])/2*.6;my=RO[room].y};
function build(keep){const sc=$('sc'),r=$('rm'),w=r.clientWidth,h=r.clientHeight;sc.innerHTML='';play=0;
 const ar=room==='own'?own.w/own.h:1.5;SW=Math.max(w,h*ar);if(room!=='own'){const b=bbox();SW=Math.max(w,h*.6*ar,Math.min(SW,w*RW/(b[1]-b[0]+22)))}SH=SW/ar;
 if(room==='own'){sc.innerHTML=`<img class="ph0" src="${own.url}" alt="Senin odan"><div id="ov" tabindex="0" role="img"></div>`;for(let i=0;i<4;i++)sc.insertAdjacentHTML('beforeend',`<div class="co" data-i="${i}" aria-hidden="true"></div>`);if(G)G.cv.style.display='none';pan=[(w-SW)/2,(h-SH)*.4];if(!q4)rect(0);$('mine').classList.remove('yuk')}
 else{if(!G)gInit();if(!G.cv.parentNode)r.prepend(G.cv);G.cv.style.display='block';if(!keep)yer();sc.innerHTML='<div id="sel"></div>';pan=[w/2-SW*(mx+(bbox()[0]+bbox()[1])/2+RW/2)/RW,(h-SH)*.55];$('mine').classList.toggle('yuk',!loadRoom(room).ok)}
 $('mine').classList.toggle('own',room==='own');if(!TABS().some(t=>t[0]===tab))tab=room==='own'?'oneri':'saat';place();panel()}
function quad(w,h,q){const[a,b,c,d]=q,x1=b[0]-c[0],x2=d[0]-c[0],x3=a[0]-b[0]+c[0]-d[0],y1=b[1]-c[1],y2=d[1]-c[1],y3=a[1]-b[1]+c[1]-d[1],D=x1*y2-x2*y1||1e-6,g=(x3*y2-x2*y3)/D,k=(x1*y3-x3*y1)/D;
 return`matrix3d(${[(b[0]-a[0]+g*b[0])/w,(b[1]-a[1]+g*b[1])/w,0,g/w,(d[0]-a[0]+k*d[0])/h,(d[1]-a[1]+k*d[1])/h,0,k/h,0,0,1,0,a[0],a[1],0,1].join()})`}
const mid=()=>[0,1].map(i=>q4.reduce((t,p)=>t+p[i],0)/4);
/* 0: baştan yerleştir; oran: grup değişince cm başına boyutu koru */
function rect(cmw){const[a,b,c,d]=bbox(),r=$('rm'),W=b-a,H=d-c,m=q4?mid():[.5,.36];if(!cmw)cmw=Math.min(r.clientHeight*.34/H,r.clientWidth*.72/W)/SW;const w=W*cmw,h=H*cmw*SW/SH;q4=[[m[0]-w/2,m[1]-h/2],[m[0]+w/2,m[1]-h/2],[m[0]+w/2,m[1]+h/2],[m[0]-w/2,m[1]+h/2]];szv=Math.round(cmw*10000)}
function regroup(old){if(room!=='own'){if(old[1]-old[0]!==bbox()[1]-bbox()[0]&&innerWidth<900){const t=tab;build(true);tab=t}return}if(!q4)return;const n=bbox(),kx=(n[1]-n[0])/(old[1]-old[0]),ky=(n[3]-n[2])/(old[3]-old[2]),m=mid();q4=q4.map(p=>[m[0]+(p[0]-m[0])*kx,m[1]+(p[1]-m[1])*ky]);const X=q4.map(p=>p[0]),wd=(Math.max(...X)-Math.min(...X))*SW,lim=$('rm').clientWidth*.88;if(wd>lim){const k=lim/wd;q4=q4.map(p=>[m[0]+(p[0]-m[0])*k,m[1]+(p[1]-m[1])*k])}}
function place(){const r=$('rm'),w=r.clientWidth,h=r.clientHeight,sc=$('sc'),bb=bbox();
 pan[0]=Math.min(0,Math.max(w-SW,pan[0]));pan[1]=Math.min(0,Math.max(h-SH,pan[1]));
 if(room==='own'){sc.style.cssText=`width:${SW}px;height:${SH}px;transform:translate(${pan[0]}px,${pan[1]}px)`;const c=6,ov=$('ov'),W=(bb[1]-bb[0])*c,H=(bb[3]-bb[2])*c,m=mid();ov.style.cssText=`--c:${c}px;width:${W}px;height:${H}px`;
  ov.innerHTML=items.map((it,k)=>{const[a,b,q]=dims(it);return`<div class="pz ${q?'k':''}" data-k="${k}" style="left:${(it.x-a/2-bb[0])*c}px;top:${(bb[3]-it.y-b/2)*c}px;width:${a*c}px;height:${b*c}px;padding:${q*c}px;background:${it.f==='ahsap'?WOOD:it.f==='yok'?'none':FR[it.f][1]}"><div class="im"><img src="${src(by(it.id))}" alt="${by(it.id).n}"></div><div class="lt" style="background:${own.tone(m[0],m[1])}"></div></div>`}).join('');
  const Q=q4.map(p=>[p[0]*SW,p[1]*SH]);ov.style.transform=quad(W,H,Q);sc.querySelectorAll('.co').forEach((e,i)=>{e.style.left=Q[i][0]+'px';e.style.top=Q[i][1]+'px'})}
 else{mx=Math.max(-RW/2-bb[0]+3,Math.min(RW/2-bb[1]-3,mx));my=Math.max(40-bb[2],Math.min(RH+RB-bb[3]-3,my));const c=SW/RW,s=$('sel'),it=items[act],[a,b]=dims(it);sc.style.cssText=`width:${SW}px;height:${SH}px;transform:translate(${pan[0]}px,${pan[1]}px)`;
  s.style.cssText=`left:${(mx+it.x-a/2+RW/2)*c}px;top:${SH-(my+it.y+b/2-RB)*c}px;width:${a*c}px;height:${b*c}px;opacity:${items.length>1&&(tab==='poster'||tab==='cerceve')?1:0}`;gDraw()}
 const n=items.length,t=items.reduce((a,i)=>a+price(by(i.id),i.s,i.f),0);$('mine').querySelector('h2').textContent=hizli&&n===1?by(items[0].id).n:'Duvarımda';$('madd').innerHTML=`<span>${n>1?(n===2?'İkisini':'Üçünü')+' sepete ekle':'Sepete ekle'}</span><span>${items.some(i=>by(i.id).f)?tl(t)+(items.some(i=>!by(i.id).f)?' +':''):'Fiyat sor'}</span>`}
const th=(id,on,ex='')=>`<button class="tp" data-p="${id}" aria-pressed="${on}" aria-label="${by(id).n}"><img src="${src(by(id))}" alt="">${ex}</button>`;
function panel(){$('tabs').innerHTML=TABS().map(([k,n])=>`<button data-t="${k}" aria-pressed="${k===tab}">${n}</button>`).join('');const it=items[act];let h='';
 if(tab==='oda')h=`<div class="rs x">${[['salon','Salon'],['konsol','Konsol']].map(([k,n])=>`<button class="ch" data-r="${k}" aria-pressed="${room===k}">${n}</button>`).join('')}${own?`<button class="ch" data-r="own" aria-pressed="${room==='own'}">Kendi odam</button>`:''}<label class="ch" for="ph">${own?'Başka fotoğraf':'Kendi odam'}</label></div>`;
 if(tab==='saat')h=`<div class="tm"><output id="ht" for="hr">${saat(hour)}</output><input type="range" id="hr" min="6.5" max="23" step=".02" value="${hour}" aria-label="Günün saati"><button class="ch" id="pl">${play?'Dur':'Günü oynat'}</button></div>`;
 if(tab==='dizi')h=`<div class="rs x">${Object.entries(LAY).map(([k,[n]])=>`<button class="ch" data-l="${k}" aria-pressed="${lay===k}">${n}</button>`).join('')}<button class="ch dol" id="pln">Asma planı</button></div>`;
 if(tab==='poster')h=`<div class="tr x">${P.map(p=>th(p.id,items.some(i=>i.id===p.id))).join('')}</div>`;
 if(tab==='cerceve')h=`<div class="op" style="--im:url(${src(by(it.id))})">${boyHT(it.s)}${cerHT(it.f)}</div>`;
 if(tab==='boy')h=`<div class="tm"><output>Boyut</output><input type="range" id="sz" min="4" max="${Math.max(120,szv*3)}" value="${szv}" aria-label="Posterin fotoğraftaki boyutu"></div>`;
 if(tab==='oneri'&&oneri)h=`<div class="on"><div class="ob"><span class="dots" role="img" aria-label="Odandaki renkler">${oneri.renk.map(c=>`<i style="background:${c}"></i>`).join('')}</span><button class="ch dol" id="uc">Üçünü as</button></div><div class="ok x">${oneri.sec.map(o=>`<button class="or" data-p="${o.id}" aria-pressed="${items.length===1&&items[0].id===o.id}"><img src="${src(by(o.id))}" alt=""><span><b>${by(o.id).n}</b>${o.neden}</span></button>`).join('')}</div></div>`;
 $('pn').innerHTML=h;const on=$('pn').querySelector('.tr [aria-pressed=true]');if(on)on.parentNode.scrollLeft=on.offsetLeft-60;hint()}
function hint(){$('hl').textContent=hizli?HK[items[0].id]||'':{oda:room==='own'?'Köşelerden çekip duvarının açısına oturt.':'Bu odada posterler gerçek ölçüsünde.',saat:'Kaydır, güneş odada dolaşsın.',dizi:items.length>1?'Sürükleyince hepsi birlikte taşınır.':'Birden fazla posteri birlikte dene.',poster:items.length>1?`Duvardan birine dokun, yerine yenisini seç.`:'Duvardaki posteri değiştir.',cerceve:items.length>1?`Seçili: ${by(items[act].id).n}`:'Boyut ve çerçeve',oneri:'Fotoğrafın cihazından çıkmaz, renklere göre seçtik.',boy:'Göz kararı ayarla. Fotoğraftan gerçek ölçü bilinmez.'}[tab]||''}
let hizli=false;function openMine(id){hizli=!!id;items=[{id:id||F.id,s:size,f:frame,x:0,y:0}];lay='tek';act=0;arrange();if(gece&&hour<18)hour=21;$('mine').classList.toggle('mini',hizli);if(hizli){room='salon';tab='cerceve'}else if(tab==='cerceve')tab='saat';$('mine').showModal();if(room==='own'&&own)q4=null;build()}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;place();panel()}};
$('pn').addEventListener('input',e=>{if(e.target.id==='hr'){play=0;$('pl').textContent='Günü oynat';hour=+e.target.value;$('ht').textContent=saat(hour);gDraw()}if(e.target.id==='sz'){const v=+e.target.value,k=v/szv,c=mid();szv=v;q4=q4.map(p=>[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k]);place()}});
$('pn').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,old=bbox();
 if(d.r){if(d.r!==room){room=d.r;tab='oda';build()}return}if(b.id==='pl'){play=play?0:1;if(play&&hour>22.5)hour=6.5;panel();if(play)tickDay(performance.now());return}if(b.id==='pln')return plan();
 if(b.id==='uc'){items=oneri.sec.map(o=>({id:o.id,s:items[0].s,f:items[0].f}));act=0;setLay('uclu');regroup(old);place();panel();return}
 if(d.l){setLay(d.l);if(room!=='own')yer()}else if(d.p){if(tab==='oneri'){items=[{id:d.p,s:items[0].s,f:items[0].f}];lay='tek';act=0}else{const k=items.findIndex(i=>i.id===d.p);if(k>=0){if(k!==act)items[k].id=items[act].id}items[act].id=d.p}arrange()}
 else if(d.s||d.f){if(d.s)items[act].s=+d.s;else items[act].f=d.f;if(items.length===1){size=items[0].s;frame=items[0].f}arrange()}
 regroup(old);place();panel()};
$('madd').onclick=()=>{$('mine').close();play=0;const k=items.slice();if(!hizli&&bl0()&&k.length===1&&k[0].id===F.id){size=k[0].s;frame=k[0].f;syncOpts();ui();buy()}else{k.forEach(i=>{add(i.id,i.s,i.f);const b=hizli&&$('list').querySelector(`.pl[data-a="${i.id}"]`);if(b){b.textContent='✓';setTimeout(()=>b.textContent='+',1600)}});hit()}};const bl0=()=>!($('bl')?.scrollTop>40);
$('mine').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&'x'in b.dataset)$('mine').close();if(b?.id==='mu'){const i=items[0];$('mine').close();$('list').close();size=i.s;frame=i.f;syncOpts();goTo(i.id)}if(hizli&&e.target===$('mine')){const q=$('mine').getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)$('mine').close()}});$('mine').addEventListener('close',()=>{play=0});

/* --- kendi fotoğrafı ve renk önerisi --- */
const s2l=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4,rgb2lab=(r,g,b)=>{[r,g,b]=[r,g,b].map(x=>s2l(x/255));const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116,x=f((.4124*r+.3576*g+.1805*b)/.9505),y=f(.2126*r+.7152*g+.0722*b),z=f((.0193*r+.1192*g+.9505*b)/1.089);return[116*y-16,500*(x-y),200*(y-z)]};
function renkAdi([L,a,b]){const C=Math.hypot(a,b),h=(Math.atan2(b,a)*180/Math.PI+360)%360;if(C<9)return L>82?'beyaz':L>58?'açık gri':L>30?'gri':'siyah';if(h>40&&h<105&&C<32&&L>62)return'bej';if(h>25&&h<100&&L<62&&C<55)return'kahve';return h<18||h>345?'pembe':h<48?'kırmızı':h<72?'turuncu':h<105?'sarı':h<165?'yeşil':h<220?'turkuaz':h<300?'mavi':'mor'}
function analiz(d,n){const X=[];for(let i=0;i<n*n;i++)X.push([...rgb2lab(d[i*4],d[i*4+1],d[i*4+2]),Math.floor(i/n)/n,d[i*4],d[i*4+1],d[i*4+2]]);const K=7,dd=(a,b)=>(a[0]-b[0])**2*.5+(a[1]-b[1])**2+(a[2]-b[2])**2,C=[X[0]];while(C.length<K){let b,m=-1;for(const x of X){const q=Math.min(...C.map(c=>dd(x,c)));if(q>m){m=q;b=x}}C.push(b)}let M=C.map(c=>c.slice());
 for(let t=0;t<12;t++){const S=M.map(()=>[0,0,0,0,0,0,0,0,0]);for(const x of X){let k=0,m=1e9;M.forEach((c,i)=>{const q=dd(x,c);if(q<m){m=q;k=i}});const s=S[k];for(let i=0;i<7;i++)s[i]+=x[i];s[7]++;if(x[3]<.55)s[8]++}M=S.map((s,i)=>s[7]?[...s.slice(0,7).map(v=>v/s[7]),s[7]/X.length,s[8]/X.length]:[...M[i].slice(0,7),0,0])}
 M=M.filter(m=>m[7]>.015);const wall=M.reduce((a,b)=>b[8]>a[8]?b:a),oth=M.filter(m=>m!==wall),acc=oth.slice().sort((a,b)=>chr(b)*Math.sqrt(b[7])-chr(a)*Math.sqrt(a[7])).slice(0,3),R=acc.map(m=>[m[0],m[1],m[2],Math.sqrt(m[7])]);
 const pm=P.map(p=>{const Z=PAL[p.id],L=Z.reduce((t,c)=>t+c[0]*c[3],0),c=Z.reduce((t,c)=>t+chr(c)*c[3],0);return{id:p.id,L,c,u:R.length?uyum(R,Z)/R.reduce((t,r)=>t+r[3]*(.3+chr(r)/60),0):0,k:Math.abs(L-wall[0])/100}}),sec=[],al=(f,ne)=>{const b=pm.filter(p=>!sec.some(s=>s.id===p.id)).sort((a,b)=>f(b)-f(a))[0];sec.push({id:b.id,neden:ne(b)})};
 al(p=>p.u+.25*p.k,p=>{const Z=PAL[p.id];let b=R[0],m=-1;for(const r of R)for(const z of Z){const q=near2(r,z)*(.3+chr(r)/60)*Math.min(1,z[3]*4);if(q>m){m=q;b=r}}return b?`Odandaki ${renkAdi(b)} tonunu tekrar ediyor`:'Odanın tonlarına en yakın'});
 al(p=>-p.c/60+.7*p.k,()=>'Sakin durur, odanı yormaz');al(p=>p.c/60+.5*p.k-.4*p.u,p=>{const z=PAL[p.id].slice().sort((a,b)=>chr(b)*b[3]-chr(a)*a[3])[0];return`Duvara ${renkAdi(z)} bir vurgu katar`});
 return{sec,renk:[wall,...acc].map(m=>`rgb(${m.slice(4,7).map(Math.round)})`)}}
$('ph').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const i=new Image();i.onerror=()=>{$('hl').textContent='Bu dosya açılamadı. JPG ya da PNG bir fotoğraf seç.'};i.onload=()=>{const k=Math.min(1,2000/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(i.src);
  const s=document.createElement('canvas');s.width=s.height=48;const x=s.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,48,48);const d=x.getImageData(0,0,48,48).data;oneri=analiz(d,48);
  own={w:c.width,h:c.height,url:c.toDataURL('image/jpeg',.88),tone:(u,v)=>{let t=[0,0,0],n=0;const X=Math.round(u*47),Y=Math.round(v*47);for(let j=-6;j<7;j++)for(let i=-6;i<7;i++){const a=X+i,b=Y+j;if(a>=0&&b>=0&&a<48&&b<48){n++;for(let z=0;z<3;z++)t[z]+=d[(b*48+a)*4+z]}}
   t=t.map(z=>z/Math.max(1,n)/255);const m=Math.max(...t,.05),l=Math.min(1,.42+m*.68);return`rgb(${t.map(z=>Math.round(255*l*(.55+.45*z/m)))})`}};
  room='own';q4=null;tab='oneri';items=[{id:oneri.sec[0].id,s:items[0].s,f:items[0].f}];lay='tek';act=0;arrange();build()};i.src=URL.createObjectURL(f)};

/* --- sürükleme --- */
let od=null;const rm=$('rm'),hitP=(X,Y)=>{const b=rm.getBoundingClientRect(),c=SW/RW,x=(X-b.left-pan[0])/c-RW/2,y=(SH-(Y-b.top-pan[1]))/c+RB;return items.findIndex(i=>{const[w,h]=dims(i);return Math.abs(x-mx-i.x)<w/2&&Math.abs(y-my-i.y)<h/2})};
rm.onpointerdown=e=>{if(od)return;const c=e.target.closest('.co'),z=e.target.closest('.pz'),k=room==='own'?(z?+z.dataset.k:-1):hitP(e.clientX,e.clientY);if(k>=0&&k!==act){act=k;place();if(tab==='poster'||tab==='cerceve')panel()}od={id:e.pointerId,x:e.clientX,y:e.clientY,k:c?+c.dataset.i:k>=0?'ov':'pan',mx,my,p:[...pan],q:q4&&q4.map(p=>[...p])};rm.setPointerCapture(e.pointerId)};
rm.onpointermove=e=>{if(!od||e.pointerId!==od.id)return;const dx=e.clientX-od.x,dy=e.clientY-od.y;
 if(od.k==='pan')pan=[od.p[0]+dx,od.p[1]+dy];else if(room==='own')q4=od.q.map((p,i)=>od.k==='ov'||od.k===i?[p[0]+dx/SW,p[1]+dy/SH]:p);else{const c=SW/RW;mx=od.mx+dx/c;my=od.my-dy/c}place()};
rm.onpointerup=rm.onpointercancel=()=>od=null;
rm.onkeydown=e=>{const m={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,3],ArrowDown:[0,-3]}[e.key];if(!m)return;e.preventDefault();if(room==='own')q4=q4.map(p=>[p[0]+m[0]/300,p[1]-m[1]/300]);else{mx+=m[0];my+=m[1]}place()};
addEventListener('resize',()=>{if($('mine').open)build()});

/* --- asma planı --- */
function plan(){const real=room!=='own',b=bbox(),cy=real?my:150,n=x=>Math.round(x),W=b[1]-b[0],pad=34,vw=W+pad*2,top=cy+b[3]+30,X=x=>x-b[0]+pad,Y=y=>top-y,D=items.map(dims);
 const ln=(a,c,d,e)=>`<path d="M${a} ${c}L${d} ${e}" stroke="currentColor" stroke-width=".7"/>`,tx=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
 let g='';items.forEach((i,k)=>{const[w,h]=D[k];g+=`<image href="${src(by(i.id))}" x="${X(i.x-w/2)}" y="${Y(cy+i.y+h/2)}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/><rect x="${X(i.x-w/2)}" y="${Y(cy+i.y+h/2)}" width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.2"/>`});
 const yT=Y(cy+b[3])-9;g+=ln(X(b[0]),yT,X(b[1]),yT)+ln(X(b[0]),yT-3,X(b[0]),yT+3)+ln(X(b[1]),yT-3,X(b[1]),yT+3)+tx(X((b[0]+b[1])/2),yT-4,`${n(W)} cm`);
 const f=items[0],[fw,fh]=D[0],ax=X(f.x-fw/2)-13;g+=ln(ax,Y(cy+f.y+fh/2),ax,Y(0))+ln(ax-3,Y(cy+f.y+fh/2),ax+3,Y(cy+f.y+fh/2))+`<text transform="translate(${ax-4} ${Y((cy+f.y+fh/2)/2)}) rotate(-90)" text-anchor="middle">${n(cy+f.y+fh/2)} cm</text>`+`<path d="M0 ${Y(0)}H${vw}" stroke="currentColor" stroke-width="1.6"/>`+tx(vw-3,Y(0)-4,'yer','end');
 const ad=['Soldaki','Ortadaki','Sağdaki'],nm=lay==='asim'?['Büyük','Sağ üst','Sağ alt']:items.length===2?['Soldaki','Sağdaki']:items.length===1?['Poster']:ad;
 $('plan').innerHTML=`<div class="hd"><h2>Asma planı</h2><button data-x>Kapat</button></div><div class="pb"><svg viewBox="0 0 ${vw} ${Y(0)+6}" role="img" aria-label="Posterlerin duvardaki ölçüleri">${g}</svg><div><ol>${items.map((i,k)=>`<li><b>${nm[k]}: ${by(i.id).n}</b>${SZ[i.s]} cm, ${FR[i.f][0].toLocaleLowerCase('tr')}. Üst kenarı yerden ${n(cy+i.y+D[k][1]/2)} cm yukarıda.</li>`).join('')}${items.length>1?`<li><b>Araları 6 cm</b>${lay==='asim'?'Hem yan yana hem alt alta aynı boşluğu bırak.':'Üst kenarlar aynı hizada.'}</li>`:''}</ol><p>${real?'Ölçüler, odada bıraktığın yere göre.':'Fotoğraftan gerçek ölçü okunamadığı için ortası yerden 150 cm olacak şekilde önerdik.'} Çivinin yeri çerçevenin arkasındaki askıya göre birkaç cm aşağıda olur.</p></div></div>`;$('plan').showModal()}
$('plan').onclick=e=>{const b=e.target.closest('button');if(b)$('plan').close()};

/* 3B duvar */
let CW=1.34;const cv=$('gl'),NC=13,NR=7;let CH=1.78,san=false,sanN=false,sanI=0,sanU=0,gec=false,sanGit,sanHemen=()=>{},gecis,adCiz;
/* i: posterlerin kimlikleri. s: kendi cümlesi, t: tekniği. */
const ART=[];let cells=[],R,cam,scene;
let px=0,py=0,tx=0,ty=0,vx=0,vy=0,bend=0,D=0,ry=0,rx=0,tr=0,trx=0,wpp=.004,fly=0,raf=0,last=0,born=0;
const mod=(a,n)=>((a%n)+n)%n,cx=c=>c*CW,cy=(c,r)=>r*CH+(!san&&mod(c,2)?CH/2:0);
const item=(c,r)=>san?by((a=>a.i[mod(c,a.p)%a.i.length])(ART[mod(-r,ART.length)])):L[mod(c*(L.length>7?5:1)+r*(L.length>7?3:L.length>2?2:1),L.length)];
function near(x,y){const c=Math.round(x/CW);return[c,Math.round((y-(!san&&mod(c,2)?CH/2:0))/CH)]}
const focusCell=()=>near(tx,ty);
const setT=(c,r)=>{tx=cx(c);ty=cy(c,r);const n=item(c,r);if(n!==F){F=n;ui()}wake()};
function goTo(id){sanHemen();$('hint').classList.add('off');L=P;cat='Tümü';cells.forEach(m=>{if(item(m.c,m.r)!==m.it)m.swap=true});const[c,r]=focusCell();let b,m=1e9;for(let i=-6;i<7;i++)for(let j=-6;j<7;j++)if(item(c+i,r+j).id===id&&i*i+j*j<m){m=i*i+j*j;b=[c+i,r+j]}setT(...b);det=true;kes();ui()}
const yan=()=>matchMedia('(orientation:landscape) and (max-height:480px)').matches,dar=()=>innerWidth<900||yan(),GW=()=>yan()?innerWidth-$('dock').offsetWidth:innerWidth;
function fit(){if(!cam)return;const yn=yan(),w=GW(),h=innerHeight,a=w/h,ks=$('bl')?.scrollTop||0,t=yn?(san&&!det?82:46):$('top').getBoundingClientRect().bottom+ks,b=yn?h-2:$('dock').getBoundingClientRect().top+ks;
 const wide=!dar(),nw=wide?1.34:1.15;if(nw!==CW){const[c,r]=focusCell();CW=nw;tx=px=cx(c);ty=py=cy(c,r)}
 const room=(wide?h-70-24:b-t)-16,V=Math.max((wide?1.98:1.72)*h/room,1.7/a);
 cam.aspect=a;V0=V;zmin=Math.max(.36,V*a/((NC-2.4)*CW),V/((NR-2.4)*CH));CY0=-V*((h/2-(wide?(det?74+(h-250)/2+10:h*.47):(t+b)/2))/h);W0=V/h;R.setSize(w,h,false);R.getDrawingBufferSize(X.R.value);cam.updateProjectionMatrix();kam();zui();
 dz=Math.min(1.5,(wide?h-250:b-t-24)*W0/1.56,(w-44)*W0/1.16);wake()}
/* yakınlık: zt hedef, zm o anki; posteri incelerken 1'e döner */
let zm=1,zt=1,zmin=.4,V0=2,W0=.004,CY0=0,ZE=1;const ZMAX=2.4;
function kam(){ZE=Math.exp(Math.log(zm)*(1-D));const V=V0/ZE;cam.position.z=V/2/Math.tan(cam.fov*Math.PI/360);camY=CY0/ZE+(san?(CW<1.2?.17:.42)*(1-D):0);wpp=W0/ZE;X.V.value.set(V*cam.aspect,V)}
function zui(){$('zo').disabled=zt<=zmin+.01;$('zi').disabled=zt>=ZMAX-.01}
/* x,y verilirse o nokta parmağın altında sabit kalır */
function zoom(z,x,y){z=Math.max(zmin,Math.min(ZMAX,z));if(!R||det)return;$('hint').classList.add('off');
 if(x!==undefined){const k=1/zm-1/z,sx=(x-GW()/2)*W0,sy=CY0-(y-innerHeight/2)*W0;tx+=sx*k;ty+=sy*k;px+=sx*k;py+=sy*k;zm=z;const n=item(...focusCell());if(n!==F){F=n;ui()}}
 zt=z;zui();wake()}
const otur=()=>{if(zt<=1.15)setT(...focusCell());else wake()};
const adim=y=>{zoom(zt*(y>0?1.45:1/1.45));if(Math.abs(zt-1)<.12)zoom(1);otur()};
let camY=0,dz=1,fk=0,N=0,clock=0,idle=0,wallM;
const X={N:{value:0},Y:{value:1},Q:{value:null},R:{value:null},O:{value:null},V:{value:null},P:{value:null},W:{value:null},C:{value:0},D:{value:0}};
const VS=`uniform float U,K,A;varying vec2 v;varying float a,l;
vec3 curl(vec3 p){float d=.7-p.y,L=U*1.4;a=0.;l=L-d;if(d>L){float R=.085;a=(d-L)/R;float r=R-.0028*a;p.y=.7-L-sin(a)*r;p.z+=R-cos(a)*r;}return p;}
void main(){v=uv;vec4 w=modelMatrix*vec4(curl(position),1.);w.z+=K*(w.x*w.x+w.y*w.y);gl_Position=projectionMatrix*viewMatrix*w;}`;
const LT=`uniform float N,C,Y;uniform vec2 R,O;uniform sampler2D Q;
float lit(){vec2 q=(gl_FragCoord.xy-.5*R)/max(R.x,R.y)+.5+O;float a=texture2D(Q,q+vec2(sin(C*.55)*.006,cos(C*.4)*.004)).r,b=texture2D(Q,q*.94+.03+vec2(sin(C*.38+1.)*.012,cos(C*.3)*.006)).g,p=texture2D(Q,q).b;return Y*p*(1.-.85*max(a,b*.8));}
float lamp(){vec2 q=(gl_FragCoord.xy-vec2(.5,.61)*R)/min(R.x*1.12,R.y);return smoothstep(1.,.0,length(q*vec2(1.18,1.74)));}
`;
const WS=LT+`uniform sampler2D W;uniform vec2 V,P;uniform float D;
void main(){vec2 w=(gl_FragCoord.xy/R-.5)*V+P;const mat2 M=mat2(.8,.6,-.6,.8);vec3 a=texture2D(W,w*.9).rgb,b=texture2D(W,M*w*2.86+.31).rgb,c=texture2D(W,w*.209+.17).rgb;
vec2 n=((a.xy-.5)*1.+((b.xy-.5)*M)*.136+(c.xy-.5)*.24)*2.48;float al=1.+(a.z-.55)*.31+(b.z-.55)*.044+(c.z-.55)*.084;
float l=lit(),m=lamp();vec3 S=normalize(vec3(-.62,.60,.62));float iz=inversesqrt(1.+dot(n,n)),s=max(dot(vec3(n,1.)*iz,S),0.)/S.z;vec2 q=gl_FragCoord.xy/R;
vec3 k=vec3(1.04,1.03,1.)*al;float g=iz*(1.+dot(n,vec2(-.13,.17)));
vec3 d=k*(vec3(.385,.388,.366)*g*(1.03-.10*q.x+.06*q.y)+vec3(.325,.294,.232)*l*s);
vec2 e=(vec2(.5,.62)-q)*vec2(R.x/R.y,1.);float t=max(dot(vec3(n,1.)*iz,normalize(vec3(e,.42))),0.);
vec3 h=vec3(al)*(vec3(.0105,.0112,.0128)*g*(1.+.4*l)+vec3(.70,.625,.52)*m*t*1.25);
vec3 o=pow(mix(d,h,N),vec3(.4545));o+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(o,1.);}`;
const FS=LT+`uniform sampler2D T;uniform float A,B,S,G,U,Z,E;varying vec2 v;varying float a,l;
void main(){vec3 c=gl_FrontFacing?texture2D(T,v).rgb:vec3(.93,.92,.89);float n=abs(sin(a)*.42+cos(a)*.91);c*=mix(.5,1.04,n);
if(U<.99&&l>0.)c*=1.-.35*exp(-l*12.);float s=v.x*.62+v.y*.38-.5-S;c+=G*.2*(smoothstep(.16,.0,abs(s))+.5*smoothstep(.04,.0,abs(s-.24)));if(E>.001){float p=min(v.x,(1.-v.y)*1.4),q=min(1.-v.x,v.y*1.4);c*=1.-E*(.50*smoothstep(.034,.0,p)+.34*smoothstep(.011,.0,p)+.26*smoothstep(.012,.0,q));}float y=dot(c,vec3(.3,.59,.11));c=mix(vec3(y)*vec3(1.01,1.,.97),c,Z)*B;c*=mix(mix(.86,1.05,lit()),.62+.46*lamp(),N);gl_FragColor=vec4(c,A);}`;
const SF=LT+`uniform float A,U,G;varying vec2 v;float bx(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
void main(){vec2 p=(v-.5)*vec2(1.7,2.1);float h=.7*U+.02,f=smoothstep(.4,1.,G);p.y-=.7-h;vec2 b=vec2(.495,h)+.05*f;float l=lit();
float ao=smoothstep(.20,-.10,bx(p+vec2(-.012,.035),b)),k=smoothstep(.035,-.012,bx(p+vec2(-.004,.010),b)),s=smoothstep(.030+.02*f,-.022,bx(p+mix(vec2(-.040,.042),vec2(-.085,.088),f),b));
float a=1.-(1.-ao*mix(.30,.55,N))*(1.-k*.26)*(1.-s*(.06+.40*l)*(1.-.6*N));gl_FragColor=vec4(.06,.05,.035,A*a);}`;
const SV=`uniform float K;varying vec2 v;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);w.z+=K*(w.x*w.x+w.y*w.y);gl_Position=projectionMatrix*viewMatrix*w;}`;
const tex={};let AL;
function init(){
 const T=THREE;R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));
 scene=new T.Scene();cam=new T.PerspectiveCamera(38,1,.1,40);
 for(const k of['R','O','V','P'])X[k].value=new T.Vector2();
 const map=(d,n,rep)=>{const t=new T.DataTexture(d,n,n);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.needsUpdate=true;return t};
 const bos=map(new Uint8Array([0,0,255,255]),1,false);X.Q.value=bos;const dk=(u,k,rep)=>new T.TextureLoader().load(u,t=>{t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.anisotropy=4;X[k].value=t;if(X.W.value&&X.Q.value!==bos){init.ok=true;wallM.visible=true;asili()}wake()});dk('/duvar/boya.jpg','W',true);dk('/duvar/gunes.jpg','Q',false);
 wallM=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:X,vertexShader:'void main(){gl_Position=vec4(position.xy,.9999,1.);}',fragmentShader:WS,depthWrite:false,depthTest:false}));wallM.frustumCulled=false;wallM.renderOrder=-5;wallM.visible=false;scene.add(wallM);
 const tl=new T.TextureLoader();P.forEach(p=>{tex[p.id]=tl.load(src(p),()=>wake());tex[p.id].anisotropy=4});
 const G=new T.PlaneGeometry(1,1.4,1,56),SG=new T.PlaneGeometry(1.7,2.1);
 for(let i=0;i<NC*NR;i++){const u={T:{value:null},U:{value:0},K:{value:0},A:{value:1},B:{value:1},S:{value:0},G:{value:0},Z:{value:1},E:{value:0},N:X.N,C:X.C,Y:X.Y,R:X.R,O:X.O,Q:X.Q};
  const m=new T.Mesh(G,new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,transparent:true})),s=new T.Mesh(SG,new T.ShaderMaterial({uniforms:u,vertexShader:SV,fragmentShader:SF,transparent:true,depthWrite:false}));
  m.frustumCulled=s.frustumCulled=false;s.renderOrder=0;m.renderOrder=1;scene.add(m,s);cells.push({m,s,u,i:i%NC,j:i/NC|0,c:null,r:null,k:0,f:0,wait:0})}
 cerKur();
 AL=new T.AmbientLight(0xfff6e8,1.5);scene.add(AL);const dl=new T.DirectionalLight(0xffffff,2.6);dl.position.set(-2,3,4);scene.add(dl);
 new ResizeObserver(fit).observe(document.body);
}
const wake=()=>{if(!raf&&R){clearTimeout(idle);last=performance.now()-16;raf=requestAnimationFrame(tick)}};
const rest=()=>{if(document.hidden||document.querySelector('dialog[open]')||$('bl')?.scrollTop>innerHeight)idle=setTimeout(rest,400);else wake()};
/* --- çerçeve: dört gönye kesim kenar --- */
const SON=1.5;let zs=1,CG=[],CM={};
const cer={f:'yok',t:9,g:null,gt:0,go:[0,0,0,0],off:[0,0,0,0],kalk:0,kapa:0,isik:0,don:0,ses:0};
const kes=()=>{cer.f='yok';cer.t=9;cer.g=null;cer.kapa=cer.kalk=0};
const yum=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},cik=t=>{t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)};
function cerDoku(f){const c=document.createElement('canvas');c.width=1024;c.height=96;const x=c.getContext('2d');let s=9;const q=()=>(s=(s*16807)%2147483647)/2147483647;x.fillStyle={ahsap:'#a67c50',siyah:'#191816',beyaz:'#f4f2ec'}[f];x.fillRect(0,0,1024,96);
 const n={ahsap:520,siyah:260,beyaz:90}[f];for(let i=0;i<n;i++){const y=q()*96,w=q()*900+80,X=q()*1200-100,k=q();x.strokeStyle=f==='ahsap'?(k<.6?`rgba(84,50,22,${.05+q()*.16})`:`rgba(226,184,130,${.05+q()*.15})`):f==='siyah'?`rgba(${k<.5?'0,0,0':'120,112,100'},${.05+q()*.13})`:`rgba(150,140,120,${.03+q()*.05})`;x.lineWidth=.5+q()*(f==='ahsap'?2.6:1.2);x.beginPath();x.moveTo(X,y);x.bezierCurveTo(X+w*.3,y+q()*7-3.5,X+w*.7,y+q()*7-3.5,X+w,y+q()*5-2.5);x.stroke()}
 if(f==='ahsap')for(let i=0;i<420;i++){x.fillStyle=`rgba(58,32,12,${.12+q()*.25})`;x.fillRect(q()*1024,q()*96,3+q()*13,.8)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.anisotropy=8;return t}
/* kesit: iç dudak, hafif pah, yüz, dış pah, yan */
const KES=[[0,-.032],[0,.026],[.005,.033],[.0075,.030],[.010,.033],[.043,.041],[.0485,.038],[.05,.032],[.05,-.036]];
function kenar(L,du){const p=[],u=[],n=[],q=(a,b,c,d,ua,ub,uc,ud,N)=>{for(const[v,t]of[[a,ua],[b,ub],[c,uc],[a,ua],[c,uc],[d,ud]]){p.push(...v);u.push(...t);n.push(...N)}},h=L/2;
 for(let i=0;i<KES.length-1;i++){const[w0,z0]=KES[i],[w1,z1]=KES[i+1],dw=w1-w0,dz=z1-z0,l=Math.hypot(dw,dz),N=[0,-dz/l,dw/l],a=[-h-w0,w0,z0],b=[h+w0,w0,z0],c=[h+w1,w1,z1],d=[-h-w1,w1,z1],U=v=>[v[0]*.8+du,(v[1]+Math.abs(v[2]))*8+du];q(a,b,c,d,U(a),U(b),U(c),U(d),N)}
 for(const s of[-1,1])for(let i=1;i<KES.length-1;i++){const P=k=>[s*(h+KES[k][0]),KES[k][0],KES[k][1]],a=P(0),b=P(i),c=P(i+1),U=v=>[v[1]*3+du,v[2]*6];for(const v of s>0?[a,c,b]:[a,b,c]){p.push(...v);u.push(...U(v));n.push(s*.707,-.707,0)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return g}
/* üst, sağ, alt, sol */
const YON=[[0,1,0,.7,1],[1,0,-Math.PI/2,.5,1.4],[0,-1,Math.PI,.7,1],[-1,0,Math.PI/2,.5,1.4]];
function cerKur(){const T=THREE;for(let k=0;k<2;k++){const g=new T.Group(),m=new T.MeshStandardMaterial({roughness:.5,side:T.DoubleSide});YON.forEach((y,i)=>{const o=new T.Mesh(kenar(y[4],i*.37),m);o.renderOrder=7;o.frustumCulled=false;g.add(o)});g.userData.m=m;g.visible=false;scene.add(g);CG.push(g)}}
const cerMal=(g,f)=>{const m=g.userData.m;if(m.userData.f!==f){m.userData.f=f;m.map=CM[f]||(CM[f]=cerDoku(f));m.roughness={ahsap:.62,siyah:.42,beyaz:.38}[f];m.needsUpdate=true}};
function cerSaat(dt){const w=det&&D>.55&&fk>.9&&!fly?frame:'yok';
 if(w!==cer.f){if(cer.f!=='yok'&&cer.t>-.05){cer.g=cer.f;cer.gt=0;cer.go=cer.off.slice()}cer.f=w;cer.t=w==='yok'||calm?9:cer.g?-.30:0;cer.ses=0;if(calm)cer.g=null}
 cer.t+=dt;if(cer.g){cer.gt+=dt;if(cer.gt>.62)cer.g=null}
 const t=cer.t,v=cer.f!=='yok';
 /* yanlar önce, üst ve alt sonra; dördü birlikte kapanır */
 const cl=yum((t-.74)/.13);for(let i=0;i<4;i++){const b=i%2?.02:.17,a=cik((t-b)/.56);cer.off[i]=calm?0:(1-a)*.62+.030*(1-cl)-(t>.87?.0035*Math.exp(-(t-.87)*22)*Math.sin((t-.87)*60):0)}
 const in_=v?yum((t+.05)/.3):0,ot=cer.g?yum(cer.gt/.22):0,ot2=cer.g&&!v?1-yum((cer.gt-.25)/.35):1;
 const inis=v?yum((t-.96)/.30):0,sek=v&&t>1.2?.05*Math.exp(-(t-1.2)*14)*Math.abs(Math.sin((t-1.2)*20)):0;
 cer.kalk=calm?0:v?Math.max(in_,ot)*(1-inis)+sek:ot*ot2;
 cer.kapa=v?(calm?1:cl):cer.g?1-yum(cer.gt/.2):0;if(v&&cer.g)cer.kapa=Math.max(cer.kapa,1-yum(cer.gt/.2));
 cer.isik=v&&t<SON+.2&&!calm?-1.5*(1-yum((t-.80)/.62))*yum(t/.3):0;
 cer.don=v&&t>.85&&!calm?.0045*Math.exp(-(t-.85)*9)*Math.sin((t-.85)*34):0;
 if(v&&t>.86&&!cer.ses){cer.ses=1;if(!calm&&t<1.2)navigator.vibrate?.(9)}}
function cerCiz(x,y,z,s,rot){const koy=(g,f,off,al,ac)=>{cerMal(g,f);const m=g.userData.m;m.transparent=al<.99;m.opacity=al;g.visible=al>.01;g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.copy(rot);g.children.forEach((o,i)=>{const[a,b,r,h]=YON[i],k=off[i];o.position.set(a*(h+k),b*(h+k),k*ac);o.rotation.set(0,0,r);o.rotateX(-k*.55)})};
 CG[0].visible=CG[1].visible=false;if(cer.f!=='yok'&&cer.t>0)koy(CG[0],cer.f,cer.off,Math.min(1,cer.t/.16),.42);
 if(cer.g){const a=cer.gt,o=yum(a/.10)*.03+Math.pow(yum((a-.05)/.55),1.4)*.62;koy(CG[1],cer.g,cer.go.map(k=>k+o),1-yum((a-.30)/.30),.55)}}
function tick(now){
 const dt=Math.max(.002,Math.min(.05,(now-last)/1000));last=now;born+=dt;const e=k=>calm?1:1-Math.exp(-dt*k);
 const ox=px,oy=py;px+=(tx-px)*e(8);py+=(ty-py)*e(8);const sp=Math.hypot(px-ox,py-oy)/dt;
 bend+=(Math.min(sp,9)*.011-bend)*e(7);D+=((det?1:0)-D)*e(6);zm+=(zt-zm)*e(7);kam();ry+=(tr-ry)*e(9);rx+=(trx-rx)*e(9);cerSaat(dt);zs+=((size===30?.76:1)-zs)*e(8);N+=((gece?1:0)-N)*e(3.2);clock+=dt;X.N.value=N;X.C.value=clock;X.P.value.set(px,py+camY);X.O.value.set(-Math.sin(px*.16)*.05,-Math.sin(py*.16)*.05);AL.intensity=1.5-.75*N;
 let busy=Math.abs(zt-zm)*2+Math.abs(tx-px)+Math.abs(ty-py)+bend+Math.abs((det?1:0)-D)+Math.abs(tr-ry)+Math.abs(trx-rx)+Math.abs((size===30?.76:1)-zs)+(cer.t<SON||cer.g?1:0)+Math.abs((gece?1:0)-N)>.004||fly>0;
 if(fly>0){fly+=dt/1.25;if(fly>=1)fly=0}
 const c0=Math.round(px/CW)-(NC>>1),r0=Math.round(py/CH)-(NR>>1),[fc,fr]=focusCell(),K=(.045-bend)*(1-D)*Math.min(1,ZE*ZE),HW=V0/ZE/2,HX=HW*cam.aspect,uz=Math.max(0,Math.min(1,(1-ZE)*2.4));cam.position.x=0;cam.position.y=camY;
 for(const o of cells){
  const c=c0+mod(o.i-c0,NC),r=r0+mod(o.j-r0,NR);
  if(c!==o.c||r!==o.r){o.c=c;o.r=r;o.it=item(c,r);o.u.T.value=tex[o.it.id];o.k=calm?1:0;o.swap=false;o.wait=born<1?Math.hypot(cx(c)-tx,cy(c,r)-ty)*.13+.25:Math.min(.25,Math.hypot(cx(c)-tx,cy(c,r)-ty)*.13)}
  const on=c===fc&&r===fr;let g=1;
  if(gec||o.swap||(D>.02&&det&&!on))g=0;
  if(o.wait>0){o.wait-=dt;busy=true}else{o.k+=(g-o.k)*e(g?4.2:8);if(o.swap&&o.k<.03){o.it=item(c,r);o.u.T.value=tex[o.it.id];o.swap=false;o.wait=.04+Math.random()*.25}}
  if(Math.abs(g-o.k)>.003||o.swap)busy=true;else o.k=g;
  o.f+=((on?1:0)-o.f)*e(8);if(Math.abs((on?1:0)-o.f)>.004)busy=true;
  const u=o.u,z=on?1+.1*o.f+(dz*zs-1.1)*D*o.f:1+.1*o.f;let U=o.k*(.972+.028*D*o.f),x=cx(c)-px,y=cy(c,r)-py+(san?[0,-.05,.03,-.035][mod(c,4)]*(1-o.f):0),zz=.22*o.f,sc=z,A=on?1:1-D,tilt=0;
  const bx0=x,by0=y,bs0=sc;if(on){zz+=cer.kalk*.17;tilt+=cer.don}
  if(on&&fly>0){const a=Math.min(1,fly/.34),b=Math.max(0,Math.min(1,(fly-.34)/.36)),q=b*b*(3-2*b),V=cam.position.z*2*Math.tan(cam.fov*Math.PI/360);
   if(fly<.7){U*=(1-a*a);x+=(V*cam.aspect/2-.25-x)*q;y+=(V/2+camY-.7*sc*(1-q*.75)-.05-y)*q;sc*=1-q*.75;tilt=-q*1.1;zz+=.3*Math.sin(b*3.14);if(b>=1)A=0}else{const w=(fly-.7)/.3;U*=w*w*(3-2*w)}
   if(fly>=.68&&!o.hit){o.hit=1;hit()}}else o.hit=0;
  u.U.value=Math.max(.0001,U);u.K.value=K;if(X.Y.bos)A*=o.wait>0?0:Math.min(1,o.k*14);u.A.value=A;u.B.value=1;u.Z.value=san?.3+.7*Math.max(o.f,ART[mod(-r,ART.length)].f):.5+.5*Math.max(o.f,uz);if(on)fk=o.k;u.S.value=ry*.55+rx*.3+.35+(on?cer.isik:0);u.G.value=on?D*(.35+.65*cer.kapa):0;u.E.value=on?cer.kapa*D:0;
  o.m.visible=o.s.visible=A>.02&&(on||Math.abs(x)<HX+1.1&&Math.abs(y-camY)<HW+1.3);o.m.position.set(x,y,zz);o.m.scale.setScalar(sc);o.m.rotation.set(on?rx*D:0,on?ry*D:0,tilt);o.m.renderOrder=on?5:1;
  const kk=on?cer.kalk:0;o.s.position.set(x+.03*D+.10*kk,y-.05*o.f-.12*kk,on?-.05-.1*D:-.03);o.s.scale.setScalar(sc*(1+.03*o.f));o.s.renderOrder=on?4:0;if(on&&fly>0)o.s.visible=false;
  if(on)cerCiz(bx0,by0,.22*o.f+cer.kalk*.17,bs0,o.m.rotation);
 }
 if(adCiz?.(dt,HX,K))busy=true;if(gec){busy=true;if(cells.every(o=>o.k<.05||!o.m.visible))gecis()}
 R.render(scene,cam);raf=busy?requestAnimationFrame(tick):0;if(!raf&&!calm){clearTimeout(idle);idle=setTimeout(rest,45)}
}
let dg=null,pz=null;const pt=new Map(),ara=()=>{const[a,b]=[...pt.values()];return[Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])),(a[0]+b[0])/2,(a[1]+b[1])/2]};
cv.onpointerdown=e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2&&!det){cv.setPointerCapture(e.pointerId);dg=null;pz=[...ara(),zm];return}if(dg||pz)return;cv.setPointerCapture(e.pointerId);dg={id:e.pointerId,c:focusCell(),x:e.clientX,y:e.clientY,tx,ty,m:0,h:[[e.timeStamp,e.clientX,e.clientY]]}};
cv.onpointermove=e=>{if(pt.has(e.pointerId))pt.set(e.pointerId,[e.clientX,e.clientY]);
 if(pz){if(pt.size<2)return;const[d,x,y]=ara(),k=wpp;tx-=(x-pz[1])*k;px-=(x-pz[1])*k;ty+=(y-pz[2])*k;py+=(y-pz[2])*k;pz[1]=x;pz[2]=y;return zoom(pz[3]*d/pz[0],x,y)}
 if(!dg||e.pointerId!==dg.id)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;dg.m=Math.max(dg.m,Math.hypot(dx,dy));dg.h.push([e.timeStamp,e.clientX,e.clientY]);if(dg.h.length>6)dg.h.shift();if(dg.m<5)return;
 if(det){tr=dx*.011;trx=Math.max(-.6,Math.min(.6,dy*.006))}else{$('hint').classList.add('off');const q=wpp*(zt>1.15?1.05:1.35);tx=dg.tx-dx*q;ty=dg.ty+dy*q;const n=item(...focusCell());if(n!==F){F=n;ui()}}wake()};
cv.onpointerup=cv.onpointercancel=e=>{pt.delete(e.pointerId);if(pz){if(!pt.size){pz=null;otur()}return}if(!dg||e.pointerId!==dg.id)return;const h=dg.h,a=h[0],m=dg.m,s0=dg.c,DX=e.clientX-dg.x,DY=e.clientY-dg.y;dg=null;
 if(det){tr=trx=0;if(m<5)leave();return wake()}
 if(m<5){const c=near(tx+(e.clientX-GW()/2)*wpp,ty+camY-(e.clientY-innerHeight/2)*wpp),f=focusCell();if(zt<(san?.6:.8)){zoom(san?(CW<1.2?.84:.71):1);return setT(...c)}return c[0]===f[0]&&c[1]===f[1]?enter():setT(...c)}
 const t=Math.max(16,e.timeStamp-a[0]),sx=(e.clientX-a[1])/t,sy=(e.clientY-a[2])/t;tx-=sx*wpp*190;ty+=sy*wpp*190;if(zt>1.15){const n=item(...focusCell());if(n!==F){F=n;ui()}return wake()}let[c,r]=focusCell();if(c===s0[0]&&r===s0[1]&&Math.max(Math.abs(DX),Math.abs(DY))>36){if(Math.abs(DX)>Math.abs(DY)){c-=Math.sign(DX);r=near(cx(c),ty)[1]}else r+=Math.sign(DY)}if(san&&r!==s0[1]){const p=ART[mod(-r,ART.length)].p;c=Math.round(c/p)*p}setT(c,r)};
let wt;cv.addEventListener('wheel',e=>{if(det)return;e.preventDefault();$('hint').classList.add('off');if(e.ctrlKey||e.metaKey){zoom(zm*Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.009),e.clientX,e.clientY);clearTimeout(wt);wt=setTimeout(otur,220);return}tx+=e.deltaX*wpp;ty-=e.deltaY*wpp;const n=item(...focusCell());if(n!==F){F=n;ui()}wake();clearTimeout(wt);wt=setTimeout(otur,130)},{passive:false});
/* Safari (Mac) dokunmatik yüzeyde kendi olayını gönderir */
let gz=1;cv.addEventListener('gesturestart',e=>{e.preventDefault();gz=zm});cv.addEventListener('gesturechange',e=>{e.preventDefault();if(!pt.size)zoom(gz*e.scale,e.clientX,e.clientY)});cv.addEventListener('gestureend',e=>{e.preventDefault();if(!pt.size)otur()});
$('zi').onclick=()=>adim(1);$('zo').onclick=()=>adim(-1);
cv.onkeydown=e=>{const[c,r]=focusCell(),k={ArrowLeft:[-1,mod(c,2)?0:0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(k&&!det){e.preventDefault();$('hint').classList.add('off');setT(c+k[0],r+k[1])}else if(e.key==='Enter')enter();else if(!e.ctrlKey&&!e.metaKey&&!det){if(e.key==='+'||e.key==='=')adim(1);else if(e.key==='-')adim(-1);else if(e.key==='0'){zoom(1);otur()}}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&det&&!document.querySelector('dialog[open]'))leave()});
function enter(){det=true;kes();setT(...focusCell());$('hint').classList.add('off');tr=.5;ui();wake();setTimeout(()=>{if(!dg){tr=0;wake()}},650)}
function leave(){det=false;tr=trx=0;ui();wake()}
let bt;function buy(){add(F.id,size,det?frame:'yok');const b=$('add');b.classList.add('ok');b.firstElementChild.textContent='Sepete eklendi';clearTimeout(bt);bt=setTimeout(()=>{b.classList.remove('ok');b.firstElementChild.textContent='Sepete ekle'},1500);if(R&&!calm){fly=.001;wake()}else hit()}
$('look').onclick=()=>{if(det){openMine()}else enter()};$('back').onclick=leave;$('add').onclick=()=>{if(!fly)buy()};
sync();
try{init()}catch(e){R=null;$('hint').textContent='Bu cihaz 3B duvarı açamadı, listeden seçebilirsin';$('list').showModal()}
F=item(0,0);ui();
/* yönetim panelindeki güncel fiyatlar; görseli açılan diğer ürünler listeye eklenir */
fetch('https://firestore.googleapis.com/v1/projects/luuz-poster/databases/(default)/documents/products?pageSize=200').then(r=>r.ok?r.json():Promise.reject()).then(j=>{
 const esc=t=>String(t).slice(0,80).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),say=v=>v?+(v.integerValue??v.doubleValue??v.stringValue??0):0;
 for(const doc of j.documents||[]){const f=doc.fields||{},k=f.productCode?.stringValue,u=say(f.priceUnframed),c=say(f.priceFramed),t=[say(f.price30x40Unframed)||Math.round(u*.7),say(f.price30x40Framed)||Math.round(c*.7),say(f.price50x70Unframed)||u,say(f.price50x70Framed)||c];if(!t.every(x=>x>0))continue;
  const F2={30:[t[0],t[1]],50:[t[2],t[3]]},d=say(f.discount),p=P.find(p=>p.k&&p.k===k);if(p){p.f=F2;p.d=d;continue}
  const img=f.images?.arrayValue?.values?.[0]?.stringValue||f.image?.stringValue;if(!/^https:\/\/firebasestorage\.googleapis\.com\/[^\s"'<>]+$/.test(img||'')||f.stock&&say(f.stock)<1)continue;const i=new Image();i.onload=()=>{const id='x'+doc.name.split('/').pop();EK.push({id,k,n:esc(f.name?.stringValue||'Poster'),f:F2,d,u:img});cart.push(...bekle.filter(b=>b.id===id));bekle=bekle.filter(b=>b.id!==id);drawList();sync()};i.src=img}
 drawList();sync();ui()}).catch(()=>{});
/* --- hikâye, detaylar ve açılış --- */
{
const B=document.body;
/* sahne ve altındaki ayrıntılar tek bir kaydırma alanında */
const bl=document.createElement('div'),kat=document.createElement('div');bl.id='bl';kat.className='kat';bl.append(kat);$('gl').before(bl);for(const i of['gl','top','hint','zm','dock'])kat.append($(i));
$('madd').insertAdjacentHTML('afterend','<button class="lk" id="mu">Ürün sayfasına git</button>');document.querySelector('.nr').insertAdjacentHTML('afterend','<div id="hk"><p></p><button class="lk" data-det>Ayrıntılar<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></button></div>');
const FIG=[['d-kose','Çerçeve','Doğal ahşap, el işçiliği. Önünde yansıma yapmayan cam var.'],['d-rulo','Kâğıt','200 gr mat kuşe. Mat olduğu için ışıkta parlamaz.'],['d-kagit','Baskı','UV dayanıklı mürekkep. Güneş ışığında solmaya karşı dirençli.']],
 SOZ=[['Ücretsiz kargo','Türkiye’nin her yerine. 2-4 iş gününde teslim edilir.'],['Özel koruyucu paket','Poster ezilmesin, çerçeve çizilmesin diye.'],['Takip numarası','Kargoya verilince SMS ile gelir.'],['14 gün koşulsuz iade','Duvarında istediğin gibi durmadıysa geri gönder.']],
 ADM=[['Sepete ekle','Boyutu ve çerçeveyi seç.'],['WhatsApp’tan gönder','Mesajın hazır gelir, yazmana gerek yok.'],['Onayla','Ödemeyi ve adresi bir insanla konuşarak netleştirirsin.']],
 SOR=[['Hangi boyutu seçmeliyim?','Koltuk ya da yatak üstü gibi geniş duvarlarda 50×70 tek başına yeter. 30×40 dar duvarlara ve yan yana dizmeye uygundur. Emin değilsen “Duvarımda” ile kendi odanın fotoğrafında dene.'],['Çerçevesiz alırsam ne gelir?','Yalnızca posterin kendisi. 30×40 ve 50×70 yaygın ölçülerdir, sonradan hazır çerçeve bulman kolay olur.'],['Renkler ekrandakiyle aynı mı?','Çok yakındır. Ekran parlaklığı ve odanın ışığı küçük farklar yaratabilir.'],['Ödemeyi nasıl yapıyorum?','Sitede kart bilgisi istemiyoruz. Siparişini WhatsApp’tan gönderirsin, ödeme yolunu orada konuşuruz.']];
const KAT=[['Çerçeve','Doğal ahşap, el işçiliği.'],['Cam','Yansıma yapmaz, lambanın altında da posteri görürsün.'],['Baskı','UV dayanıklı mürekkep. Güneş ışığında solmaya karşı dirençli.'],['Kâğıt','200 gr mat kuşe. Mat olduğu için parlamaz.']];
bl.insertAdjacentHTML('beforeend',`<section id="bg" aria-label="Ürün ayrıntıları"><h2>Duvarında ne kadar yer kaplar?</h2><div id="bo" class="gn2"><canvas id="bcv" role="img" aria-label="Poster, koltuğun üstünde gerçek ölçüsünde"></canvas><i class="ol yt"><b id="bl1"></b></i><i class="ol dk"><b id="bl2"></b></i></div>
<div class="bs2" role="group" aria-label="Boyut"><button data-bs="30"><b>30×40</b><span></span></button><button data-bs="50"><b>50×70</b><span></span></button><p id="bn"></p></div>
<section id="kt" aria-label="Çerçevenin katmanları"><div class="ks"><h2>Katman katman</h2><div class="k3"><div class="kd3"><div class="kk kkg" data-kt="3"></div><div class="kk kbs" data-kt="2"><img class="pim" alt=""></div><div class="kk kcm" data-kt="1"></div><div class="kk kcr2" data-kt="0"><i></i><i></i><i></i><i></i><u></u><u></u><u></u><u></u></div></div></div><ol class="kl">${KAT.map((k,i)=>`<li data-kt="${i}"><b>${k[0]}</b>${k[1]}</li>`).join('')}</ol><small id="kc"></small></div></section>
<section id="rk" aria-label="Posterin renkleri"><div class="rp"><div class="cc"><img class="pim" alt=""></div></div><div class="ry"><h2>Bu posterin renkleri</h2><p id="ro"></p><div class="rs2" role="group" aria-label="Duvar rengini dene"></div><small>Bir renge dokun, duvarı boya. <b id="rn"></b></small></div></section>
<h2>Yanına ne yakışır?</h2><p class="ea">Renkleri birbirini tutan üç poster. Beğenmediğini değiştir. <span id="en"></span></p><div class="gn2 eg"><canvas id="ecv" role="img" aria-label="Üç poster aynı duvarda"></canvas></div><div id="eu"></div><button class="pill" id="ek"></button><small class="tms">Görseller temsilidir.</small>
<h2>İçin rahat olsun</h2><dl class="sz">${SOZ.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>
<h2>Nasıl sipariş veriyorum?</h2><ol class="ad3">${ADM.map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ol>
<h2>Merak edilenler</h2><div class="sr">${SOR.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div>
<p class="il">Başka sorun mu var? <a id="sw" target="_blank" rel="noopener">WhatsApp’tan yaz</a> ya da <a href="mailto:info@luuz.com.tr">info@luuz.com.tr</a></p>
<div class="yb"><button id="yk2" aria-label="Postere dön"><svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg><span id="yn"></span></button><button class="pill" id="ya"><span>Sepete ekle</span><span id="yp"></span></button></div></section>`);
B.insertAdjacentHTML('beforeend','<div id="ac" aria-hidden="true"><img src="/duvar/logo-black.png" alt=""></div>');
const kay=y=>bl.scrollTo({top:y,behavior:calm?'auto':'smooth'});
$('hk').onclick=e=>{if(e.target.closest('[data-det]'))kay(innerHeight)};$('yk2').onclick=()=>kay(0);
let yt;$('ya').onclick=()=>{add(F.id,size,frame);hit();const b=$('ya');b.classList.add('ok');b.firstChild.textContent='Sepete eklendi';clearTimeout(yt);yt=setTimeout(()=>{b.classList.remove('ok');b.firstChild.textContent='Sepete ekle'},1500)};
/* geniş ekranda hikâye posterin sağında, telefonda adının altında */
function yerles(){const h=$('hk');if(dar()||!cam){h.style.left='';h.hidden=false;const n=document.querySelector('.nr');if(n.nextSibling!==h)n.after(h);return}if(h.parentNode!==kat)kat.append(h);const k=cam.position.z/(cam.position.z-.24),x=innerWidth/2+.56*dz*k/W0+34;h.style.left=x+'px';h.hidden=x+250>innerWidth}
function bilgi(){if(!det){bl.scrollTop=0;return}const g=$('bg');if(g._f!==F.id){g._f=F.id;$('yn').textContent=F.n;$('sw').href='https://wa.me/905060342409?text='+encodeURIComponent(`Merhaba, "${F.n}"${F.k?` (${F.k})`:''} posteri hakkında bir sorum var: `)}
 ayr();rol($('yp'),fy(F,size,frame))}
/* --- ayrıntılar: ölçü, katmanlar, renkler, eşler --- */
const ODA={tekir:'Mutfakta ya da çay köşesinde. Krem duvar, ahşap raf ve birkaç bitki yeter.',kapi:'Yatak odasında ya da çalışma masasının karşısında. Koyu duvarda ışığı daha da belirginleşir.',yagmur:'Girişte ya da çalışma odasında. Beyaz duvarda sarısı uzaktan göz kırpar.',kizil:'Salonda, keten ya da bej bir koltuğun üstünde. Toprak rengi yastıklar ona eşlik eder.',balkon:'Okuma köşesinde. Zeytin yeşili tek bir yastık ya da bitki yeterli.',vapur:'Mutfakta ya da kahve köşesinde. Yeşil tonlu bir duvar kedinin turuncusunu öne çıkarır.',sarki:'Çocuk odasında ya da evin girişinde. Sade, açık bir duvar ister.',toprak:'Salonda, ahşap bir konsolun üstünde. Bej ve kum tonlarıyla sakinleşir.',yinede:'Çalışma odasında. Gri ya da koyu duvarda sarısı tek başına parlar.',oglen:'Yatak odasında ya da okuma koltuğunun yanında. Beyaz duvar, ince siyah çerçeve.',koy:'Yatak başında. Keten nevresim ve ahşapla iyi anlaşır.',reverans:'Koridorda ya da girişte, gelen giden selam alsın. Açık renk duvar en iyisi.',sessiz:'Yatak odasında ya da banyo girişinde. Beyaz ve kum tonları denizi büyütür.',yaprak:'Bitkilerinin yanında. Krem duvar ve ahşap çerçeve.',kopek:'Salonda ya da çocuk odasında. Açık mavi ya da krem duvarda sarısı ısınır.',kedi:'Çalışma masasının üstünde. Koyu mobilya ve siyah çerçeve bakışını güçlendirir.',yuz:'Sade bir odanın tek renkli köşesi olsun. Beyaz duvar, az eşya.',ikili:'Yatak başında. Her duvara uyar, ahşap çerçeveyle yumuşar.',deniz:'Penceresi az olan odada. Beyaz mobilya ve açık ahşap.',geo:'Salonda, düz çizgili bir koltuğun üstünde. Gri ve krem duvarla dengelenir.',kahvekedi:'Mutfakta, kahve makinesinin yanında. Beyaz duvar yeter.',neon:'Oyun ya da müzik köşesinde. Akşam ışığında ve koyu duvarda canlanır.',kutu:'Mutfakta ya da çocuk odasında. Rengi bol, etrafı sade kalsın.',puma:'Salonda, koyu bir koltuğun üstünde. Siyah çerçeve ve sıcak bir lamba.',leke:'Banyoda, girişte ya da çalışma odasında. Taş, beton ve siyah metalle iyi durur.',pembe:'Yatak odasında. Pudra, krem ve açık ahşap tonlarına karışır.',ipler:'Çalışma ya da okuma köşesinde. Sade bir duvarda hikâyesi öne çıkar.'};
/* renk adı ve ekran karşılığı */
const RAD=[['Beyaz',97,0,1],['Krem',91,1,10],['Kum',80,4,18],['Bej',74,5,14],['Açık gri',80,0,1],['Gri',58,0,1],['Taş',66,1,8],['Antrasit',32,0,-1],['Siyah',12,0,0],['Kahve',30,12,16],['Tarçın',46,22,30],['Kiremit',46,40,34],['Kızıl',36,40,28],['Turuncu',64,38,58],['Hardal',68,12,58],['Sarı',84,2,68],['Buğday',79,-3,42],['Haki',56,-1,42],['Zeytin',50,-10,38],['Fıstık',66,-20,44],['Çam yeşili',34,-18,8],['Adaçayı',64,-10,8],['Su yeşili',70,-18,0],['Petrol',38,-12,-14],['Lacivert',20,2,-20],['Petrol',30,-7,-12],['Bordo',18,26,13],['Vizon',42,8,3],['Deniz mavisi',45,-2,-28],['Gök mavisi',74,-6,-18],['Buz mavisi',86,-3,-7],['Mor',42,28,-28],['Lila',68,14,-16],['Gül kurusu',62,24,8],['Pembe',70,38,2],['Pudra',82,12,8]];
const radi=c=>RAD.reduce((b,r)=>{const d=(r[1]-c[0])**2*.6+(r[2]-c[1])**2+(r[3]-c[2])**2;return d<b[0]?[d,r[0]]:b},[1e9,''])[1],
 rgb=c=>{const y=(c[0]+16)/116,f=t=>t>.2069?t**3:(t-16/116)/7.787,x=.9505*f(y+c[1]/500),Y=f(y),z=1.089*f(y-c[2]/200);return[3.2406*x-1.5372*Y-.4986*z,-.9689*x+1.8758*Y+.0415*z,.0557*x-.204*Y+1.057*z].map(v=>Math.round(255*Math.max(0,Math.min(1,v>.0031308?1.055*Math.max(v,0)**(1/2.4)-.055:12.92*v))))},
 kart=id=>{const s=[];for(const c of PAL[id].slice().sort((a,b)=>b[3]-a[3])){if(!s.some(q=>Math.hypot((q[0]-c[0])*.7,q[1]-c[1],q[2]-c[2])<13||radi(q)===radi(c)))s.push(c)}return s.slice(0,5)};
/* gerçek odayı küçük bir tuvale çizer */
function odaCiz(cv,its,o){if(!G||!TX.salon?.ok)return false;const w=cv.clientWidth,H=cv.clientHeight;if(!w)return false;const k=[room,items,hour,pan,SW,SH,mx,my];room='salon';items=its;hour=gece?20.6:o.h||14.6;SW=Math.max(w,H*1.5,o.en?w*RW/o.en:0);SH=SW/1.5;mx=o.x;my=o.y;pan=[Math.min(0,Math.max(w-SW,w/2-SW*(o.cx+RW/2)/RW)),Math.min(0,Math.max(H-SH,o.py*(H-SH)))];gHed={w,H};let ok=true;try{gRender();const g=G.cv;if(cv.width!==g.width||cv.height!==g.height){cv.width=g.width;cv.height=g.height}cv.getContext('2d').drawImage(g,0,0)}catch(e){ok=false}const c=SW/RW,p=pan.slice(),sh=SH;gHed=null;[room,items,hour,pan,SW,SH,mx,my]=k;return ok&&{c,X:x=>(x+RW/2)*c+p[0],Y:y=>sh-(y-RB)*c+p[1]}}
let bs=50,bsa=0,es=[],esk=0,rsec=0;
function boyCiz(){const u=(bs-30)/20,a=30+20*u,b=40+30*u,it={id:F.id,s:size,f:frame,x:0,y:0,bo:[a,b]},cv=$('bcv'),gen=innerWidth>=900,q=odaCiz(cv,[it],{x:-16,y:150,cx:gen?-16:-10,py:yan()?.23:gen?.3:.35});if(!q)return;const e=FCM(frame),st=$('bo').style;st.setProperty('--c',q.c+'px');
 st.setProperty('--l',q.X(-16-a/2-e)+'px');st.setProperty('--t',q.Y(150+b/2+e)+'px');st.setProperty('--w',(a+2*e)*q.c+'px');st.setProperty('--h',(b+2*e)*q.c+'px');$('bo').classList.add('ok')}
function boyGit(){cancelAnimationFrame(bsa);const g=size;if(calm){bs=g;return boyCiz()}const t0=performance.now(),b0=bs,f=n=>{const u=Math.min(1,(n-t0)/620),e=1-(1-u)**4;bs=b0+(g-b0)*e;boyCiz();if(u<1)bsa=requestAnimationFrame(f)};bsa=requestAnimationFrame(f)}
const adayi=()=>{const A=esler(F.id,26).filter(i=>!F.f||by(i).f);return A};
function esCiz(){const its=[es[0],F.id,es[1]].map(id=>({id,s:50,f:frame,x:0,y:0})),k=items,l=lay;items=its;lay='uclu';arrange();const b=bbox();items=k;lay=l;const gen=innerWidth>=900;odaCiz($('ecv'),its,{x:-16,y:150,cx:-16,en:yan()?0:gen?0:b[1]-b[0]+20,py:yan()?.22:gen?.22:.12,h:15.4})}
function esYaz(){const its=[F.id,...es],t=its.reduce((s,i)=>s+price(by(i),50,frame),0),v=its.every(i=>by(i).f);$('eu').innerHTML=es.map((id,i)=>`<div><img src="${src(by(id))}" alt=""><p><b>${by(id).n}</b><span>${fy(by(id),50,frame)}</span></p><button class="lk" data-ed="${i}" aria-label="${by(id).n} yerine başka poster öner">Değiştir</button></div>`).join('');
 $('ek').innerHTML=`<span>Üçünü sepete ekle</span><span>${t?tl(t)+(v?'':' +'):'Fiyat sor'}</span>`;$('en').textContent=`50×70, ${FR[frame][0].toLocaleLowerCase('tr')}`}
function renkSec(i){rsec=i;const c=kart(F.id)[i],r=rgb([c[0],c[1]*.86,c[2]*.86]),ac=c[0]<58,s=$('rk');s.style.setProperty('--dv',`rgb(${r})`);s.style.color=ac?'#f6f2e8':'#1a1916';s.querySelectorAll('.rs2 button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('rn').textContent=radi(c)+' duvarda'}
function renkKur(){const K=kart(F.id);s1=$('rk').querySelector('.rs2');s1.innerHTML=K.map((c,i)=>{const r=rgb(c);return`<button data-rk="${i}" style="background:rgb(${r});color:${c[0]<58?'#f6f2e8':'#1a1916'};flex-grow:${(1+c[3]*3.2).toFixed(2)}"><span>${radi(c)}</span></button>`}).join('');$('ro').textContent=ODA[F.id]||'';let b=0,m=-1;K.forEach((c,i)=>{const v=chr(c)*Math.sqrt(c[3])+(c[0]>22&&c[0]<88?4:0);if(v>m){m=v;b=i}});renkSec(b)}
let s1=null;
/* çerçeve kaydırdıkça açılır */
function katCiz(){const s=$('kt');if(!s||!det)return;const q=s.getBoundingClientRect(),yol=q.height-innerHeight,u=calm?.8:Math.max(0,Math.min(1,-q.top/yol)),ac=calm?1:Math.min(1,Math.max(0,(u-.04)/.34)),e=ac*ac*(3-2*ac),n=calm?-1:u<.3?-1:Math.min(3,Math.floor((u-.3)/.7*4));s.style.setProperty('--e',e.toFixed(4));s.style.setProperty('--dn',(u*1).toFixed(4));if(s._n!==n){s._n=n;s.querySelectorAll('[data-kt]').forEach(x=>x.classList.toggle('on',n<0||+x.dataset.kt===n));s.classList.toggle('tek',n>=0)}}
bl.addEventListener('scroll',()=>requestAnimationFrame(katCiz),{passive:true});
/* görünür olunca oda yüklenir */
let gor=false;const hazir=f=>{if(!G)try{gInit()}catch(e){return}loadRoom('salon');let n=0;const t=setInterval(()=>{if(TX.salon.ok||++n>150){clearInterval(t);if(TX.salon.ok)f()}},120)},hep=()=>{if(!det||!gor)return;bs=size;boyCiz();esCiz()};
new IntersectionObserver(E=>{if(E.some(e=>e.isIntersecting)&&!gor){gor=true;hazir(()=>hep())}},{root:bl,rootMargin:'60% 0px'}).observe($('bg'));
$('bg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.bs){size=+d.bs;syncOpts();ui();return}if(d.rk)return renkSec(+d.rk);if(d.ed){const A=adayi(),k=+d.ed;let n=0;do{esk=(esk+1)%A.length;n++}while((es.includes(A[esk]))&&n<30);es[k]=A[esk];esYaz();esCiz();return}
 if(b.id==='ek'){[F.id,...es].forEach(i=>add(i,50,frame));hit();b.firstChild.textContent='Üçü de sepetinde';b.classList.add('ok');setTimeout(()=>{b.classList.remove('ok');esYaz()},1700)}});
let ayk='';function ayr(){const g=$('bg'),k=[F.id,frame,gece,innerWidth].join();g.querySelectorAll('[data-bs]').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.bs===size);b.lastChild.textContent=fy(F,+b.dataset.bs,frame)});$('bl1').textContent=(size===30?30:50)+' cm';$('bl2').textContent=(size===30?40:70)+' cm';$('bn').textContent=size===30?'Dar duvara, kapı yanına ya da ikili üçlü dizmeye.':'Koltuk, yatak ya da konsol üstüne tek başına yeter.';
 if(g._r!==F.id){g._r=F.id;const A=adayi();es=A.slice(0,2);esk=1;renkKur();g.querySelectorAll('.pim').forEach(i=>i.src=src(F))}
 if(g._p!==F.id+frame+(F.f?F.f[50]:'')){g._p=F.id+frame+(F.f?F.f[50]:'');esYaz();g.querySelectorAll('.cc').forEach(x=>x.dataset.c=frame);$('kt').dataset.c=frame==='yok'?'ahsap':frame;$('kc').textContent=frame==='yok'?'Çerçevesiz alırsan yalnızca kâğıt ve baskı gelir.':''}
 if(ayk!==k){ayk=k;if(gor&&TX.salon?.ok)hep()}else if(gor&&TX.salon?.ok&&Math.abs(bs-size)>.1)boyGit();requestAnimationFrame(katCiz)}
addEventListener('resize',()=>setTimeout(()=>{if(det)ayr()},120));
const ui0=ui;ui=function(){const p=$('hk').firstChild;if(p.textContent!==HK[F.id])p.textContent=HK[F.id]||'';ui0();yerles();bilgi()};addEventListener('resize',()=>requestAnimationFrame(yerles));
/* açılış: yalnız ilk girişte, dokununca atlanır, logoya basınca yeniden oynar */
let son=0;const bitir=()=>{clearTimeout(son);son=0;X.Y.value=1;B.classList.remove('acil');$('ac').className='';cells.forEach(o=>{if(o.wait>.4)o.wait=.05+Math.random()*.3});wake();setTimeout(()=>{if(!son)X.Y.bos=false},2500)};
function acilis(){if(!R||calm)return;if(det)leave();if(zt!==1)zoom(1);$('hint').classList.remove('off');const t0=performance.now();B.classList.add('acil');$('ac').className='';void $('ac').offsetWidth;$('ac').className='oyna';X.Y.value=0;X.Y.bos=true;born=1;cells.forEach(o=>{o.k=0;o.wait=1.7+Math.hypot(cx(o.c)-px,cy(o.c,o.r)-py)*.24+Math.random()*.06;o.swap=false});
 clearTimeout(son);son=setTimeout(bitir,2700);const g=()=>{if(!son)return;X.Y.value=yum((performance.now()-t0)/1000/1.7-.08);wake();requestAnimationFrame(g)};g()}
B.addEventListener('pointerdown',()=>{if(son&&B.classList.contains('acil'))bitir()},true);$('logo').style.cursor='pointer';$('logo').onclick=acilis;
let ilk=true;try{ilk=!localStorage.luuzac;localStorage.luuzac=1}catch(e){}
if(ilk&&R&&!calm){B.classList.add('acil');X.Y.value=0;X.Y.bos=true;cells.forEach(o=>o.wait=99);const b=Date.now(),t=setInterval(()=>{if((init.ok&&tex[F.id].image)||Date.now()-b>4000){clearInterval(t);acilis()}},60)}
ui()}
/* --- kalp: kaydedilenler --- */
function kalpSay(){const n=fav.length;document.querySelectorAll('.kb').forEach(b=>{b.classList.toggle('dl',!!n);b.lastElementChild.textContent=n||'';b.setAttribute('aria-label',n?`Kaydettiklerim, ${n} poster`:'Kaydettiklerim, boş')})}
const kalpAc=()=>{lk=KY;drawList();$('list').scrollTop=0;if(!$('list').open){$('list').showModal();lduvar()}};$('kb').onclick=kalpAc;
$('all').onclick=()=>{if(lk===KY){lk='Tümü';drawList()}$('list').showModal();lduvar()};
const KLP='<svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z"/></svg>';
function kalpUc(b,ekle){const s=b.querySelector('svg');if(calm||!s.animate)return;
 if(!ekle){s.animate([{scale:1},{scale:.72,rotate:'-9deg',offset:.35},{scale:1.06,rotate:'5deg',offset:.7},{scale:1,rotate:'0deg'}],{duration:420,easing:'ease-out'});return}
 s.animate([{scale:1},{scale:.6,offset:.18},{scale:1.42,offset:.46},{scale:.9,offset:.7},{scale:1.06,offset:.86},{scale:1}],{duration:620,easing:'ease-out'});
 const q=s.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,k=document.createElement('div');k.className='kf';k.setAttribute('aria-hidden','true');k.style.cssText=`left:${x}px;top:${y}px`;
 k.innerHTML=[...Array(8)].map((_,i)=>`<i style="rotate:${i*45+12}deg"><u></u></i>`).join('')+`<b>${KLP}</b>`;document.body.append(k);
 k.querySelectorAll('u').forEach((u,i)=>u.animate([{translate:'0 -14px',scale:'1 .2',opacity:0},{translate:'0 -20px',scale:'1 1',opacity:1,offset:.35},{translate:`0 ${i%2?-31:-37}px`,scale:'1 .1',opacity:0}],{duration:560,delay:120,easing:'cubic-bezier(.2,.7,.3,1)',fill:'both'}));
 const h=$('kb'),t=h.getBoundingClientRect(),dx=t.left+t.width/2-x,dy=t.top+t.height/2-y,f=[];for(let i=0;i<=16;i++){const u=i/16,m=1-u,cx=dx*.15-46,cy=dy*.55;f.push({translate:`${2*m*u*cx+u*u*dx}px ${2*m*u*cy+u*u*dy}px`,scale:1.15-.5*u,rotate:`${Math.sin(u*Math.PI*2)*14}deg`,opacity:u>.94?0:1})}
 k.querySelector('b').animate(f,{duration:760,delay:230,easing:'cubic-bezier(.45,.05,.4,1)',fill:'both'}).onfinish=()=>{k.remove();h.querySelector('svg').animate([{scale:1},{scale:1.32,offset:.35},{scale:.92,offset:.7},{scale:1}],{duration:420,easing:'ease-out'})}}
$('fv').onclick=()=>{const h=fav.indexOf(F.id),ek=h<0;ek?fav.push(F.id):fav.splice(h,1);sync();ui();drawList();kalpUc($('fv'),ek);if(ek&&!calm){const n=fav.length;$('kb').lastElementChild.textContent=n-1||'';$('kb').classList.toggle('dl',n>1);setTimeout(kalpSay,960)}$('say').textContent=ek?'Kaydedildi':'Kaydedilenlerden çıkarıldı'};
kalpSay();
/* --- sanatçılar: aynı duvar, her sıra bir sanatçının. ART boşken menü hiç görünmez --- */
if(ART.length){
const B=document.body,SOZ='Burada sanatçının kendi cümlesi duracak. Neyi, nasıl ve neden yaptığını anlatacak.';
const nav=(b,h)=>{const n=document.createElement('nav');n.className='ort';b.before(n);n.append(b);n.insertAdjacentHTML('beforeend',h)};
nav($('all'),'<button id="snb" aria-pressed="false">Sanatçılar</button>');nav(document.querySelector('.lb .ls'),'<button class="sn2">Sanatçılar</button>');
$('back').insertAdjacentHTML('beforebegin',`<div id="sr" class="x" role="group" aria-label="Sanatçılar">${ART.map((a,i)=>`<button data-i="${i}">${a.n}</button>`).join('')}</div>`);
document.querySelector('.nr').insertAdjacentHTML('beforebegin','<p id="sn"></p>');
const ui0=ui;ui=function(){ui0();const a=san?ART[mod(-focusCell()[1],ART.length)]:null;$('snb').setAttribute('aria-pressed',gec?sanN:san);if(a){$('sn').textContent=`${a.n}, ${a.t.toLocaleLowerCase('tr')}`;$('sr').querySelectorAll('button').forEach((b,i)=>{const o=ART[i]===a;if(b.getAttribute('aria-pressed')!==String(o)){b.setAttribute('aria-pressed',o);if(o)$('sr').scrollTo({left:b.offsetLeft-18,behavior:'smooth'})}})}};
/* i: sanatçının sırası; duvar en kısa yoldan ona kayar */
sanGit=(on,i)=>{if(!R)return;if(det)leave();if(on&&san&&!gec){if(i==null)return;const[c,r]=focusCell(),n=ART.length,p=ART[i].p;let d=mod(i-mod(-r,n),n);if(d>n/2)d-=n;return setT(Math.round(c/p)*p,r-d)}
 if(on===san&&!gec)return;sanN=on;sanI=i||0;gec=true;$('hint').classList.add('off');ui();wake()};
gecis=()=>{gec=false;if(sanN&&!san)duv=[tx,ty];san=sanN;B.classList.toggle('san',san);CH=san?(dar()?2.36:2.3):1.78;if(san){tx=px=0;ty=py=-sanI*CH}else[tx,ty]=[px,py]=duv;zm=zt=san?(dar()?.84:.71):1;cells.forEach(o=>{o.c=null;o.k=0;o.f=0});born=0;sanU=0;F=item(...focusCell());ui();fit();
 if(san&&!ilk){ilk=true;$('hint').textContent='Yukarı aşağı sanatçılar, sağa sola işleri';$('hint').classList.remove('off');setTimeout(()=>$('hint').classList.add('off'),4200)}};
let ilk=false,duv=[0,0];
sanHemen=()=>{if(!san&&!gec)return;sanN=false;gecis()};
/* adlar duvara boyanır */
const mk=(f,w)=>{const c=document.createElement('canvas'),x=c.getContext('2d');f(c,x);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return{t,w:c.width,h:c.height}};
const boya=()=>{const m=dar(),s=m?.35:.56,k=m?.088:.078;ART.forEach(a=>{for(const q of[a.ad,a.no])q?.t.dispose();
  a.ad=mk((c,x)=>{const f='600 220px "Host Grotesk",sans-serif';x.font=f;x.letterSpacing='-11px';c.width=Math.ceil(x.measureText(a.n).width)+20;c.height=300;x.font=f;x.letterSpacing='-11px';x.fillStyle='#fff';x.fillText(a.n,6,232)});a.ad.u=s/220;a.ad.b=68;
  a.no=mk((c,x)=>{const W=[],f='500 48px "Host Grotesk",sans-serif',g=(m?1.3:1.75)/k*48;x.font=f;let l='';for(const w of a.s.split(' ')){if(x.measureText(l+' '+w).width>g){W.push(l);l=w}else l=l?l+' '+w:w}W.push(l);c.width=Math.ceil(g)+10;c.height=(W.length+1)*62+18;x.fillStyle='#fff';x.font=f.replace('500','700');x.fillText(a.t,2,46);x.font=f;W.forEach((t,i)=>x.fillText(t,2,46+62*(i+1)))});a.no.u=k/48;a.no.b=16});wake()};
ART.forEach(a=>{a.s=a.s||SOZ;a.f=0;a.p=Math.max(4,a.i.length)});
const NF2=LT+`uniform sampler2D T,W;uniform float A,U;varying vec2 v;void main(){float a=texture2D(T,v).a,g=texture2D(W,v*vec2(3.,.8)).z;a*=smoothstep(0.,.16,U*1.2-v.x)*A*(.9+.5*(g-.55));vec3 d=vec3(.105,.098,.086)*(1.+.9*lit()),n=vec3(1.,.975,.92)*(.72+.28*lamp());gl_FragColor=vec4(mix(d,n,N),min(1.,a*(1.+.25*N)));}`;
const AD=[],PG=new THREE.PlaneGeometry(1,1,24,1);let eg=0;
const levha=()=>{const u={T:{value:null},A:{value:1},U:{value:1},K:{value:0},W:X.W,N:X.N,C:X.C,Y:X.Y,R:X.R,O:X.O,Q:X.Q},m=new THREE.Mesh(PG,new THREE.ShaderMaterial({uniforms:u,vertexShader:SV,fragmentShader:NF2,transparent:true,depthWrite:false,depthTest:false}));m.frustumCulled=false;m.renderOrder=-1;scene.add(m);AD.push(m);return m};
adCiz=(dt,HX,K)=>{let k=0,busy=false;const hd=gec?0:san?1:0;if(sanU!==hd){sanU=calm?hd:hd>sanU?Math.min(1,sanU+dt/1.5):Math.max(0,sanU-dt/.35);busy=true}
 if(san){const n=ART.length,ar=ART[mod(-focusCell()[1],n)];for(const a of ART){const g=a===ar?1:0;a.f+=(g-a.f)*(calm?1:1-Math.exp(-dt*6));if(Math.abs(g-a.f)>.004)busy=true}
  const r0=Math.round(py/CH);for(let r=r0-3;r<=r0+3;r++){const a=ART[mod(-r,n)];if(!a.ad)continue;const P=a.p*CW;for(let q=Math.floor((px-HX-2)/P);q<=Math.ceil((px+HX+2)/P);q++)for(const no of[0,1]){const t=no?a.no:a.ad,w=t.w*t.u,h=t.h*t.u,x=q*P+(no?Math.floor(a.p/2)*CW:0)-px;if(Math.abs(x)>HX+w/2+.2)continue;
   const m=AD[k]||levha();k++;const u=m.material.uniforms;u.T.value=t.t;u.K.value=K;u.U.value=gec?1:Math.max(0,Math.min(1,sanU*1.5-(no?.3:0)-(a===ar?0:.12)));u.A.value=(.34+.58*a.f)*(1-D)*(gec?sanU:1);m.visible=u.A.value>.01;m.scale.set(w,h,1);m.position.set(x,cy(0,r)-py+.9+h/2-t.b*t.u,-.02)}}}
 for(;k<AD.length;k++)AD[k].visible=false;return busy};
if(R){const f='"Host Grotesk"';Promise.all([600,500,700].map(w=>document.fonts.load(`${w} 48px ${f}`,'AaÖöğşıİç'))).catch(()=>{}).then(boya);let gn=dar();addEventListener('resize',()=>{if(dar()!==gn){gn=!gn;boya();if(san){sanI=mod(-focusCell()[1],ART.length);sanN=true;gecis()}}})}
$('snb').onclick=()=>sanGit(!(gec?sanN:san));$('sr').onclick=e=>{const b=e.target.closest('button');if(b)sanGit(true,+b.dataset.i)};
document.querySelector('.lb .sn2').onclick=()=>{$('list').close();sanGit(true)};
const lg=$('logo').onclick;$('logo').onclick=()=>san?sanGit(false):lg();
if(location.hash==='#sanatcilar')setTimeout(()=>sanGit(true),600);
}
})();
