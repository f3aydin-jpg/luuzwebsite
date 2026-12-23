(()=>{
if(location.hash==='#yonetim')return;
/* f: çerçevesiz, çerçeveli. Fiyatlar açılışta yönetim panelindeki ürün koduna (k) göre güncellenir. */
const P=[
 {id:'kopek',n:'Two Dogs Chatting',k:'00004',f:{30:[600,750],50:[650,850]},c:['Portre']},
 {id:'kedi',n:'Kara Kedi',c:['Portre']},
 {id:'yuz',n:'Renkli Yüz',c:['Soyut','Portre']},
 {id:'ikili',n:'Line People',k:'00009',f:{30:[450,500],50:[550,600]},c:['Line Art']},
 {id:'deniz',n:'Açık Deniz',c:['Manzara']},
 {id:'geo',n:'Abstract 1',k:'00017',f:{30:[450,500],50:[550,600]},c:['Geometrik']},
 {id:'kahvekedi',n:'One Line Sipping Coffee with Cat',k:'00007',f:{30:[450,500],50:[550,600]},c:['Line Art']},
 {id:'neon',n:'Neon Ruhlar',k:'00011',f:{30:[450,650],50:[600,750]},c:['Soyut']},
 {id:'kutu',n:'Benekli Kutu',c:['Geometrik']},
 {id:'puma',n:'Puma Cat',k:'00016',f:{30:[500,600],50:[650,700]},c:['Portre']},
 {id:'leke',n:'Abstract 3',k:'00006',f:{30:[450,500],50:[550,600]},c:['Soyut','Geometrik']},
 {id:'pembe',n:'Sonsuz Parıltı',k:'00010',f:{30:[500,600],50:[550,750]},c:['Soyut']},
 {id:'ipler',n:'İpler',c:['Portre']}];
const EK=[];
const FR={yok:['Çerçevesiz','linear-gradient(135deg,#fff 46%,#d22 46% 54%,#fff 54%)'],ahsap:['Ahşap çerçeve','#a98258'],siyah:['Siyah çerçeve','#141414'],beyaz:['Beyaz çerçeve','#fff']},SZ={30:'30×40',50:'50×70'};
const $=i=>document.getElementById(i),by=id=>P.find(p=>p.id===id)||EK.find(p=>p.id===id),src=p=>p.u||`/duvar/${p.id}.jpg`,tl=n=>n.toLocaleString('tr-TR')+' TL';
const price=(p,s,f)=>p.f?Math.round(p.f[s][f==='yok'?0:1]*(1-(p.d||0)/100)):0,fy=(p,s,f)=>p.f?tl(price(p,s,f)):'Fiyat sor',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const DR={deniz:1,yuz:1,kutu:.9,leke:.8,ipler:1,kopek:.85,kedi:.8};let ins=false,gece=false,fav=[],size=50,frame='siyah',L=P,F=P[0],det=false;

/* sepet ve liste */
let cart=[],bekle=[],code=false;
try{const d=JSON.parse(localStorage.luuz2||'{}');cart=(d.cart||[]).filter(i=>by(i.id));bekle=(d.cart||[]).filter(i=>!by(i.id));code=!!d.code;fav=(d.fav||[]).filter(by);gece=!!d.gece}catch(e){}
const add=(id,s,f)=>{const i=cart.find(i=>i.id===id&&i.s===s&&i.f===f);i?i.q++:cart.push({id,s,f,q:1});sync();$('say').textContent=by(id).n+' sepete eklendi';window.gtag?.('event','add_to_cart',{currency:'TRY',value:price(by(id),s,f),items:[{item_id:by(id).k||id,item_name:by(id).n}]})};
const hit=()=>{$('cartb').classList.remove('hit');void $('cartb').offsetWidth;$('cartb').classList.add('hit')};
function sync(){
 try{localStorage.luuz2=JSON.stringify({cart:[...cart,...bekle],code,fav,gece})}catch(e){}
 const n=cart.reduce((a,i)=>a+i.q,0),s=cart.reduce((a,i)=>a+price(by(i.id),i.s,i.f)*i.q,0),d=code?Math.round(s*.15):0;sr=cart.filter(i=>!by(i.id).f).reduce((a,i)=>a+i.q,0);$('n').textContent=n;
 const m=encodeURIComponent('Merhaba, sipariş vermek istiyorum:\n'+cart.map(i=>{const p=by(i.id);return`${i.q} adet ${p.n}${p.k?` (${p.k})`:''}, ${SZ[i.s]} cm, ${FR[i.f][0]}: ${p.f?tl(price(p,i.s,i.f)*i.q):'fiyatını öğrenmek istiyorum'}`}).join('\n')+(d?'\nİndirim kodu HOSGELDIN15: -'+tl(d):'')+(s?'\nToplam: '+tl(s-d):''));
 $('cart').innerHTML=`<div class="hd"><h2>Sepet</h2><button data-x>Kapat</button></div><div class="its">${cart.map((i,k)=>{const p=by(i.id);return`<div class="it" data-k="${k}"><div class="ph"><img src="${src(p)}" alt=""></div><div><b>${p.n}</b><div class="s"><select data-e="s" aria-label="Boyut">${Object.keys(SZ).map(z=>`<option value="${z}" ${+z===i.s?'selected':''}>${SZ[z]} cm</option>`).join('')}</select><select data-e="f" aria-label="Çerçeve">${Object.keys(FR).map(z=>`<option value="${z}" ${z===i.f?'selected':''}>${FR[z][0]}</option>`).join('')}</select></div></div><div class="q">${p.f?tl(price(p,i.s,i.f)*i.q):'Fiyat sor'}<div><button data-q="-1" aria-label="Azalt">−</button>${i.q}<button data-q="1" aria-label="Artır">+</button></div></div></div>`}).join('')||'<div class="emp">Sepetin boş. Duvardan bir poster seç.<button class="pill" data-x>Duvara dön</button></div>'}</div>${n?`<div class="tt"><div>${code?`<span>HOSGELDIN15</span><span>−${tl(d)}</span>`:'<span>İlk siparişe %15 indirim</span><button class="lk" data-code>HOSGELDIN15 uygula</button>'}</div><div><span>Kargo, 2-4 iş günü</span><span>Ücretsiz</span></div>${sr?`<div><span>${sr} poster</span><span>Fiyatı WhatsApp’ta</span></div>`:''}<div class="T"><span>Toplam</span><span>${tl(s-d)}</span></div><a class="pill" data-wa target="_blank" rel="noopener" href="https://wa.me/905060342409?text=${m}">WhatsApp ile sipariş ver</a><small>Sepetin mesaj olarak hazır gelir. Ödeme ve teslimatı orada netleştiririz.</small></div>`:''}`}
$('cart').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('x'in d)$('cart').close();
 if(d.q){const k=+b.closest('.it').dataset.k;cart[k].q+=+d.q;if(!cart[k].q)cart.splice(k,1);sync()}if('code'in d){code=true;sync()}};
$('cart').addEventListener('click',e=>{if(e.target.closest('[data-wa]'))window.gtag?.('event','begin_checkout',{currency:'TRY'})});
$('cart').onchange=e=>{const k=e.target.dataset.e;if(k){const i=cart[+e.target.closest('.it').dataset.k];i[k]=k==='s'?+e.target.value:e.target.value;sync()}};
$('cartb').onclick=()=>$('cart').showModal();
const drawList=()=>$('list').innerHTML=`<div class="hd"><h2>Tüm posterler</h2><button data-x>Kapat</button></div><div class="g">${[...P,...EK].map(p=>`<div><button class="ph" ${p.u?'data-a':'data-o'}="${p.id}" aria-label="${p.n}"><img src="${src(p)}" alt="" loading="lazy"></button><b>${p.n}</b><small>${p.f?tl(price(p,30,'yok'))+'’den':'Fiyat sor'}</small><button class="pl" data-a="${p.id}" aria-label="${p.n}, 50×70 çerçevesiz, sepete ekle">+</button></div>`).join('')}</div><div class="fx"><p><b>Ücretsiz kargo</b>2-4 iş gününde kapında, koruyucu ambalajla.</p><p><b>14 gün iade</b>Duvarında istediğin gibi durmadıysa geri gönder.</p><p><b>200 gr mat kuşe</b>UV dayanıklı mürekkep. Çerçevelide ahşap çerçeve ve yansıma yapmayan cam.</p><p><b>Bize yaz</b><a href="https://wa.me/905060342409" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:info@luuz.com.tr">info@luuz.com.tr</a></p><p><b>Luuz</b>Özgün duvar posterleri, İstanbul.<a href="https://instagram.com/luuz.art" target="_blank" rel="noopener">Instagram</a></p></div>`;drawList();
$('list').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('x'in d)$('list').close();if(d.a){add(d.a,50,'yok');if(b.className==='pl'){b.textContent='✓';setTimeout(()=>b.textContent='+',1200)}}if(d.o){$('list').close();goTo(d.o)}};
$('all').onclick=()=>$('list').showModal();

/* alt panel */
$('opts').innerHTML=`<div class="seg" role="group" aria-label="Boyut">${[30,50].map(s=>`<button data-s="${s}" aria-pressed="${s===size}">${SZ[s]}</button>`).join('')}</div><div class="sw" role="group" aria-label="Çerçeve">${Object.keys(FR).map(f=>`<button data-f="${f}" aria-pressed="${f===frame}" aria-label="${FR[f][0]}" title="${FR[f][0]}"><i style="--c:${FR[f][1]}"></i></button>`).join('')}</div>`;
const syncOpts=()=>$('opts').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s?+x.dataset.s===size:x.dataset.f===frame));
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s)size=+b.dataset.s;else frame=b.dataset.f;
 $('opts').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s?+x.dataset.s===size:x.dataset.f===frame));snapF=0;ui();wake()};
let shown='';
function ui(){const f=det?frame:'yok',b=document.body;b.classList.toggle('det',det);b.classList.toggle('gece',gece);b.classList.toggle('ins',ins);$('ing').classList.toggle('var',!!DR[F.id]);$('back').lastChild.data=ins?'Dışarı çık':'Duvara dön';
 $('logo').src=`/duvar/logo-${gece?'white':'black'}.png`;$('mode').textContent=gece?'Gündüz':'Akşam';$('pr').textContent=fy(F,size,f);$('look').textContent=det?'Duvarımda':'İncele';
 const h=fav.includes(F.id);$('fv').setAttribute('aria-pressed',h);$('fv').setAttribute('aria-label',h?'Kaydedilenlerden çıkar':'Kaydet');
 if(shown!==F.id){shown=F.id;$('nm').innerHTML=`<span>${F.n}</span>`;$('nm').classList.toggle('uzun',F.n.length>17)}fit()}
$('mode').onclick=()=>{gece=!gece;sync();ui();wake()};
let cat='Tümü';const KAY='Kaydettiklerim';
function drawCats(){const cats=['Tümü',...(fav.length?[KAY]:[]),...[...new Set(P.flatMap(p=>p.c))].filter(c=>P.filter(p=>p.c.includes(c)).length>1)];$('cats').innerHTML=cats.map(c=>`<button aria-pressed="${c===cat}">${c}</button>`).join('')}
function setCat(c){cat=c;L=c==='Tümü'?P:c===KAY?P.filter(p=>fav.includes(p.id)):P.filter(p=>p.c.includes(c));cells.forEach(m=>{if(item(m.c,m.r)!==m.it)m.swap=true});F=item(...focusCell());ui();wake()}
$('cats').onclick=e=>{const b=e.target.closest('button');if(!b)return;setCat(b.textContent);[...$('cats').children].forEach(x=>x.setAttribute('aria-pressed',x===b));b.scrollIntoView({inline:'center',block:'nearest'})};
$('fv').onclick=()=>{const h=fav.indexOf(F.id);h<0?fav.push(F.id):fav.splice(h,1);sync();if(cat===KAY)setCat(fav.length?KAY:'Tümü');else ui();drawCats();$('say').textContent=h<0?'Kaydedildi':'Kaydedilenlerden çıkarıldı'};
const step=k=>{ins=false;const[c,r]=focusCell();snapF=0;fk=0;setT(c+k,r)};$('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);

/* ===== duvarımda: saat, dizilim, öneri ===== */
const PAL={"kedi":[[9,-1,-1,0.28],[62,-17,-11,0.21],[78,-6,-1,0.2],[31,-3,-2,0.15],[54,-6,-2,0.13],[49,15,4,0.03]],"yuz":[[81,-6,75,0.3],[58,50,5,0.18],[30,-25,21,0.17],[76,10,-2,0.12],[33,25,-56,0.12],[50,62,47,0.11]],"ikili":[[90,0,0,0.45],[88,0,0,0.34],[95,0,0,0.1],[70,0,0,0.05],[80,0,0,0.04],[54,0,0,0.02]],"deniz":[[61,-2,-23,0.22],[72,-1,-14,0.18],[42,6,-42,0.17],[40,-2,-22,0.16],[53,-1,-32,0.15],[82,1,2,0.12]],"geo":[[39,-5,-12,0.22],[58,38,22,0.2],[50,45,28,0.18],[81,5,10,0.17],[19,-1,0,0.15],[52,-1,-2,0.08]],"kahvekedi":[[90,0,0,0.62],[95,0,0,0.19],[84,0,1,0.08],[75,0,1,0.07],[64,-1,1,0.03],[47,-2,0,0.01]],"neon":[[46,26,-50,0.2],[62,-22,-2,0.19],[66,-31,15,0.19],[51,12,-38,0.15],[57,-4,-22,0.14],[69,-36,36,0.13]],"kopek":[[86,0,0,0.24],[79,-4,38,0.24],[77,-12,-11,0.19],[59,-2,40,0.14],[89,-2,17,0.13],[56,6,4,0.05]],"kutu":[[51,62,44,0.29],[81,-7,73,0.26],[69,34,0,0.19],[34,-27,16,0.11],[55,11,-45,0.08],[17,10,-22,0.07]],"puma":[[8,1,0,0.23],[23,3,1,0.18],[40,6,2,0.18],[72,9,2,0.16],[57,12,2,0.14],[51,-4,-4,0.12]],"leke":[[14,-1,0,0.45],[85,1,6,0.22],[93,0,3,0.1],[28,-1,0,0.1],[44,-1,0,0.1],[68,0,2,0.03]],"pembe":[[73,18,-6,0.23],[78,12,-3,0.22],[64,35,-12,0.17],[69,27,-9,0.13],[67,20,-19,0.13],[60,41,-14,0.12]],"ipler":[[84,0,83,0.46],[1,0,0,0.31],[35,55,-89,0.13],[96,0,2,0.07],[43,-1,42,0.02],[52,24,-4,0.02]]};
const RW=350,RH=350/1.5,RB=-2.67; /* fotoğrafın kapladığı duvar, cm */
const RO={salon:{x:-16,y:150,cx:-10},konsol:{x:26,y:152,cx:10}};
const LAY={tek:['Tek',1],ikili:['İkili',2],uclu:['Üçlü',3],asim:['Asimetrik',3]};
const TABS=()=>room==='own'?[['oda','Oda'],['oneri','Öneri'],['dizi','Dizilim'],['poster','Poster'],['cerceve','Çerçeve'],['boy','Boyut']]:[['oda','Oda'],['saat','Saat'],['dizi','Dizilim'],['poster','Poster'],['cerceve','Çerçeve']];
let room='salon',tab='saat',lay='tek',items=[],act=0,mx=0,my=0,own=null,oneri=null,pan=[0,0],SW=0,SH=0,q4=null,hour=15,szv=36,play=0;
const FCM=f=>f==='yok'?0:1.7,dims=i=>{const[a,b]=i.s===30?[30,40]:[50,70],k=FCM(i.f);return[a+2*k,b+2*k,k]};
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
let gq=0;const gDraw=()=>{if(!gq)gq=requestAnimationFrame(gRender)};
function gRender(){gq=0;if(room==='own'||!G||!$('mine').open)return;const o=TX[room];if(!o||!o.ok)return;const u=G.u,h=hour,rm=$('rm'),w=rm.clientWidth,H=rm.clientHeight;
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
 const n=items.length,t=items.reduce((a,i)=>a+price(by(i.id),i.s,i.f),0);$('madd').innerHTML=`<span>${n>1?(n===2?'İkisini':'Üçünü')+' sepete ekle':'Sepete ekle'}</span><span>${items.some(i=>by(i.id).f)?tl(t)+(items.some(i=>!by(i.id).f)?' +':''):'Fiyat sor'}</span>`}
const th=(id,on,ex='')=>`<button class="tp" data-p="${id}" aria-pressed="${on}" aria-label="${by(id).n}"><img src="${src(by(id))}" alt="">${ex}</button>`;
function panel(){$('tabs').innerHTML=TABS().map(([k,n])=>`<button data-t="${k}" aria-pressed="${k===tab}">${n}</button>`).join('');const it=items[act];let h='';
 if(tab==='oda')h=`<div class="rs x">${[['salon','Salon'],['konsol','Konsol']].map(([k,n])=>`<button class="ch" data-r="${k}" aria-pressed="${room===k}">${n}</button>`).join('')}${own?`<button class="ch" data-r="own" aria-pressed="${room==='own'}">Kendi odam</button>`:''}<label class="ch" for="ph">${own?'Başka fotoğraf':'Kendi odam'}</label></div>`;
 if(tab==='saat')h=`<div class="tm"><output id="ht" for="hr">${saat(hour)}</output><input type="range" id="hr" min="6.5" max="23" step=".02" value="${hour}" aria-label="Günün saati"><button class="ch" id="pl">${play?'Dur':'Günü oynat'}</button></div>`;
 if(tab==='dizi')h=`<div class="rs x">${Object.entries(LAY).map(([k,[n]])=>`<button class="ch" data-l="${k}" aria-pressed="${lay===k}">${n}</button>`).join('')}<button class="ch dol" id="pln">Asma planı</button></div>`;
 if(tab==='poster')h=`<div class="tr x">${P.map(p=>th(p.id,items.some(i=>i.id===p.id))).join('')}</div>`;
 if(tab==='cerceve')h=`<div class="op"><div class="seg" role="group" aria-label="Boyut">${[30,50].map(s=>`<button data-s="${s}" aria-pressed="${it.s===s}">${SZ[s]}</button>`).join('')}</div><div class="sw" role="group" aria-label="Çerçeve">${Object.keys(FR).map(f=>`<button data-f="${f}" aria-pressed="${it.f===f}" aria-label="${FR[f][0]}" title="${FR[f][0]}"><i style="--c:${FR[f][1]}"></i></button>`).join('')}</div></div>`;
 if(tab==='boy')h=`<div class="tm"><output>Boyut</output><input type="range" id="sz" min="4" max="${Math.max(120,szv*3)}" value="${szv}" aria-label="Posterin fotoğraftaki boyutu"></div>`;
 if(tab==='oneri'&&oneri)h=`<div class="on"><div class="ob"><span class="dots" role="img" aria-label="Odandaki renkler">${oneri.renk.map(c=>`<i style="background:${c}"></i>`).join('')}</span><button class="ch dol" id="uc">Üçünü as</button></div><div class="ok x">${oneri.sec.map(o=>`<button class="or" data-p="${o.id}" aria-pressed="${items.length===1&&items[0].id===o.id}"><img src="${src(by(o.id))}" alt=""><span><b>${by(o.id).n}</b>${o.neden}</span></button>`).join('')}</div></div>`;
 $('pn').innerHTML=h;const on=$('pn').querySelector('.tr [aria-pressed=true]');if(on)on.parentNode.scrollLeft=on.offsetLeft-60;hint()}
function hint(){$('hl').textContent={oda:room==='own'?'Köşelerden çekip duvarının açısına oturt.':'Bu odada posterler gerçek ölçüsünde.',saat:'Kaydır, güneş odada dolaşsın.',dizi:items.length>1?'Sürükleyince hepsi birlikte taşınır.':'Birden fazla posteri birlikte dene.',poster:items.length>1?`Duvardan birine dokun, yerine yenisini seç.`:'Duvardaki posteri değiştir.',cerceve:items.length>1?`Seçili: ${by(items[act].id).n}`:'Boyut ve çerçeve',oneri:'Fotoğrafın cihazından çıkmaz, renklere göre seçtik.',boy:'Göz kararı ayarla. Fotoğraftan gerçek ölçü bilinmez.'}[tab]||''}
function openMine(){items=[{id:F.id,s:size,f:frame,x:0,y:0}];lay='tek';act=0;arrange();if(gece&&hour<18)hour=21;$('mine').showModal();if(room==='own'&&own)q4=null;build()}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;place();panel()}};
$('pn').addEventListener('input',e=>{if(e.target.id==='hr'){play=0;$('pl').textContent='Günü oynat';hour=+e.target.value;$('ht').textContent=saat(hour);gDraw()}if(e.target.id==='sz'){const v=+e.target.value,k=v/szv,c=mid();szv=v;q4=q4.map(p=>[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k]);place()}});
$('pn').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,old=bbox();
 if(d.r){if(d.r!==room){room=d.r;tab='oda';build()}return}if(b.id==='pl'){play=play?0:1;if(play&&hour>22.5)hour=6.5;panel();if(play)tickDay(performance.now());return}if(b.id==='pln')return plan();
 if(b.id==='uc'){items=oneri.sec.map(o=>({id:o.id,s:items[0].s,f:items[0].f}));act=0;setLay('uclu');regroup(old);place();panel();return}
 if(d.l){setLay(d.l);if(room!=='own')yer()}else if(d.p){if(tab==='oneri'){items=[{id:d.p,s:items[0].s,f:items[0].f}];lay='tek';act=0}else{const k=items.findIndex(i=>i.id===d.p);if(k>=0){if(k!==act)items[k].id=items[act].id}items[act].id=d.p}arrange()}
 else if(d.s||d.f){if(d.s)items[act].s=+d.s;else items[act].f=d.f;if(items.length===1){size=items[0].s;frame=items[0].f}arrange()}
 regroup(old);place();panel()};
$('madd').onclick=()=>{$('mine').close();play=0;const k=items.slice();if(k.length===1&&k[0].id===F.id){size=k[0].s;frame=k[0].f;syncOpts();ui();buy()}else{k.forEach(i=>add(i.id,i.s,i.f));hit()}};
$('mine').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&'x'in b.dataset)$('mine').close()});$('mine').addEventListener('close',()=>{play=0});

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
let CW=1.34;const cv=$('gl'),CH=1.78,NC=13,NR=7;let cells=[],snapF=1,R,cam,scene;
let px=0,py=0,tx=0,ty=0,vx=0,vy=0,bend=0,D=0,ry=0,rx=0,tr=0,trx=0,wpp=.004,fly=0,raf=0,last=0,born=0;
const mod=(a,n)=>((a%n)+n)%n,cx=c=>c*CW,cy=(c,r)=>r*CH+(mod(c,2)?CH/2:0);
const item=(c,r)=>L[mod(c*(L.length>7?5:1)+r*(L.length>7?3:L.length>2?2:1),L.length)];
function near(x,y){const c=Math.round(x/CW);return[c,Math.round((y-(mod(c,2)?CH/2:0))/CH)]}
const focusCell=()=>near(tx,ty);
const setT=(c,r)=>{tx=cx(c);ty=cy(c,r);const n=item(c,r);if(n!==F){F=n;ui()}wake()};
function goTo(id){$('hint').classList.add('off');L=P;cat='Tümü';drawCats();cells.forEach(m=>{if(item(m.c,m.r)!==m.it)m.swap=true});const[c,r]=focusCell();let b,m=1e9;for(let i=-6;i<7;i++)for(let j=-6;j<7;j++)if(item(c+i,r+j).id===id&&i*i+j*j<m){m=i*i+j*j;b=[c+i,r+j]}setT(...b);det=true;snapF=0;ui()}
function fit(){if(!cam)return;const w=innerWidth,h=innerHeight,a=w/h,t=$('top').getBoundingClientRect().bottom,b=$('dock').getBoundingClientRect().top;
 const wide=w>=900,nw=wide?1.34:1.15;if(nw!==CW){const[c,r]=focusCell();CW=nw;tx=px=cx(c);ty=py=cy(c,r)}
 const room=(wide?h-70-24:b-t)-16,V=Math.max((wide?1.98:1.72)*h/room,1.7/a);
 cam.aspect=a;V0=V;zmin=Math.max(.36,V*a/((NC-2.4)*CW),V/((NR-2.4)*CH));CY0=-V*((h/2-(wide?(det?74+(h-250)/2+10:h*.47):(t+b)/2))/h);W0=V/h;R.setSize(w,h,false);R.getDrawingBufferSize(X.R.value);cam.updateProjectionMatrix();kam();zui();
 dz=Math.min(1.5,(wide?h-250:b-t-24)*W0/1.56,(w-44)*W0/1.16);wake()}
/* yakınlık: zt hedef, zm o anki; posteri incelerken 1'e döner */
let zm=1,zt=1,zmin=.4,V0=2,W0=.004,CY0=0,ZE=1;const ZMAX=2.4;
function kam(){ZE=Math.exp(Math.log(zm)*(1-D));const V=V0/ZE;cam.position.z=V/2/Math.tan(cam.fov*Math.PI/360);camY=CY0/ZE;wpp=W0/ZE;X.V.value.set(V*cam.aspect,V)}
function zui(){$('zo').disabled=zt<=zmin+.01;$('zi').disabled=zt>=ZMAX-.01}
/* x,y verilirse o nokta parmağın altında sabit kalır */
function zoom(z,x,y){z=Math.max(zmin,Math.min(ZMAX,z));if(!R||det)return;$('hint').classList.add('off');
 if(x!==undefined){const k=1/zm-1/z,sx=(x-innerWidth/2)*W0,sy=CY0-(y-innerHeight/2)*W0;tx+=sx*k;ty+=sy*k;px+=sx*k;py+=sy*k;zm=z;const n=item(...focusCell());if(n!==F){F=n;ui()}}
 zt=z;zui();wake()}
const otur=()=>{if(zt<=1.15)setT(...focusCell());else wake()};
const adim=y=>{zoom(zt*(y>0?1.45:1/1.45));if(Math.abs(zt-1)<.12)zoom(1);otur()};
let J=0,EY=null,ex=0,ey=0,camY=0,dz=1,fk=0,N=0,clock=0,idle=0,wallM;
const X={N:{value:0},Q:{value:null},R:{value:null},O:{value:null},V:{value:null},P:{value:null},W:{value:null},C:{value:0},D:{value:0}};
const VS=`uniform float U,K,A;varying vec2 v;varying float a,l;
vec3 curl(vec3 p){float d=.7-p.y,L=U*1.4;a=0.;l=L-d;if(d>L){float R=.085;a=(d-L)/R;float r=R-.0028*a;p.y=.7-L-sin(a)*r;p.z+=R-cos(a)*r;}return p;}
void main(){v=uv;vec4 w=modelMatrix*vec4(curl(position),1.);w.z+=K*(w.x*w.x+w.y*w.y);gl_Position=projectionMatrix*viewMatrix*w;}`;
const LT=`uniform float N,C;uniform vec2 R,O;uniform sampler2D Q;
float lit(){vec2 q=(gl_FragCoord.xy-.5*R)/max(R.x,R.y)+.5+O;float a=texture2D(Q,q+vec2(sin(C*.55)*.006,cos(C*.4)*.004)).r,b=texture2D(Q,q*.94+.03+vec2(sin(C*.38+1.)*.012,cos(C*.3)*.006)).g,p=texture2D(Q,q).b;return p*(1.-.85*max(a,b*.8));}
float lamp(){vec2 q=(gl_FragCoord.xy-vec2(.5,.60)*R)/min(R.x*1.25,R.y);return exp(-dot(q*vec2(1.,.82),q*vec2(1.,.82))*3.4);}
`;
const WS=LT+`uniform sampler2D W;uniform vec2 V,P;uniform float D;void main(){vec2 w=(gl_FragCoord.xy/R-.5)*V+P;float h=texture2D(W,w*.34).r*.62+texture2D(W,w*.093+.37).g*.38-.5;vec3 d=vec3(.775,.765,.725)*(1.+h*.30),n=vec3(.165,.152,.132)*(1.+h*.7);float l=lit(),m=lamp();d*=mix(vec3(.83,.835,.84),vec3(1.10,1.09,1.065),l);n*=vec3(.62)+vec3(1.75,1.52,1.2)*m+.12*l;gl_FragColor=vec4(mix(d,n,N),1.);}`;
const FS=LT+`uniform sampler2D T;uniform sampler2D H,H2;uniform float A,B,S,G,U,Z,I,Sea;uniform vec2 E;varying vec2 v;varying float a,l;
float dh(vec2 p){return textureLod(H,p,0.).r;}
vec2 su(vec2 p){if(Sea<.5)return p;float s=smoothstep(.206,.196,p.y);float k=clamp((.2-p.y)*5.,0.,1.);vec2 o=vec2(sin(p.y*(210.-120.*k)+C*1.7)*(.0012+.0045*k)+sin(p.y*60.-C*1.1+p.x*9.)*.002*k,sin(p.x*26.+C*1.2+p.y*40.)*.0022*k)*s;o+=vec2(sin(p.y*7.+C*.22)+.6*sin(p.x*9.-C*.17),.5*sin(p.x*6.+C*.2))*.0042*smoothstep(.22,.42,p.y);return p+o;}
vec3 icine(vec2 q){float k=.24*I;vec2 p0=.5+(q-.5)/(1.+k),dr=E*I+(q-.5)*k/(1.+k);vec2 p=p0,pp=p0;float h=1.,ph=1.,hit=0.;const float N2=56.;for(int i=1;i<=56;i++){pp=p;ph=h;h=1.-float(i)/N2;p=p0+dr*(1.-h);vec3 z=textureLod(H,p,0.).rgb;if(z.b<.02&&z.r>=h&&z.r-h<.085){hit=1.;break;}if(z.g>=h){hit=2.;break;}}
vec2 lo=p;float hl=h;for(int i=0;i<5;i++){vec2 mp=(pp+lo)*.5;float mh=(ph+hl)*.5;vec3 z=textureLod(H,mp,0.).rgb;if((hit<1.5&&z.b<.02&&z.r>=mh&&z.r-mh<.085)||(hit>1.5&&z.g>=mh)){lo=mp;hl=mh;}else{pp=mp;ph=mh;}}p=lo;h=hl;
vec3 c=hit>1.5?textureLod(H2,su(p),0.).rgb:textureLod(T,su(p),0.).rgb;if(hit>1.5&&abs(textureLod(H,p,0.).r-textureLod(H,p,0.).g)<.02)c=textureLod(T,su(p),0.).rgb;
vec2 e=vec2(.006,.0043);vec2 g=vec2(dh(p+vec2(e.x,0.))-dh(p-vec2(e.x,0.)),dh(p+vec2(0.,e.y))-dh(p-vec2(0.,e.y)));c*=1.+I*clamp(dot(g,vec2(.9,-1.1)),-.42,.22);
float s=0.;for(int i=1;i<=12;i++){float z=float(i)/12.;s=max(s,(dh(p+vec2(-.075,.095)*z)-h-z*.62-.03)*(1.-z*.5));}c*=1.-I*.62*smoothstep(0.,.16,s);c*=1.-I*.20*(1.-h);
vec2 w=min(p,1.-p);c*=mix(1.,smoothstep(-.01,.03,min(w.x,w.y)),I*(1.-h)*.6);return c;}
void main(){vec3 c=gl_FrontFacing?(I>.002?icine(v):texture2D(T,v).rgb):vec3(.93,.92,.89);float n=abs(sin(a)*.42+cos(a)*.91);c*=mix(.5,1.04,n);
if(U<.99&&l>0.)c*=1.-.35*exp(-l*12.);float s=v.x*.62+v.y*.38-.5-S;c+=G*.2*(smoothstep(.16,.0,abs(s))+.5*smoothstep(.04,.0,abs(s-.24)));float y=dot(c,vec3(.3,.59,.11));c=mix(vec3(y)*vec3(1.01,1.,.97),c,Z)*B;c*=mix(mix(.86,1.05,lit()),.5+.58*lamp(),N);gl_FragColor=vec4(c,A);}`;
const SF=`uniform float A,U,N;varying vec2 v;void main(){vec2 p=(v-.5)*vec2(1.7,2.1);float h=.7*U+.05;p.y-=.7-h;p+=vec2(-.045,.075);vec2 q=abs(p)-vec2(.46,h-.04);float d=length(max(q,0.))+min(max(q.x,q.y),0.);gl_FragColor=vec4(0.,0.,0.,A*mix(.42,.7,N)*smoothstep(.22,-.08,d));}`;
const SV=`uniform float K;varying vec2 v;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);w.z+=K*(w.x*w.x+w.y*w.y);gl_Position=projectionMatrix*viewMatrix*w;}`;
const tex={};let fg,bars,AL;
function plaster(n){ /* döşenebilir sıva dokusu: R ince kabartma, G geniş leke */
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,sm=t=>t*t*(3-2*t);
 const oct=(fx,fy)=>{const g=Float32Array.from({length:fx*fy},rnd),o=new Float32Array(n*n);for(let y=0;y<n;y++){const v=y/n*fy,j=v|0,b=sm(v-j),J=(j+1)%fy;for(let x=0;x<n;x++){const u=x/n*fx,i=u|0,a=sm(u-i),I=(i+1)%fx;o[y*n+x]=(g[j*fx+i]*(1-a)+g[j*fx+I]*a)*(1-b)+(g[J*fx+i]*(1-a)+g[J*fx+I]*a)*b}}return o};
 const H=[[5,9,1],[14,22,.55],[34,60,.3],[90,120,.16],[220,220,.09]].map(([a,b,w])=>[oct(a,b),w]),B=[[3,4,1],[7,6,.6],[17,13,.3]].map(([a,b,w])=>[oct(a,b),w]);
 const sum=(S,i)=>S.reduce((t,[o,w])=>t+o[i]*w,0),h=new Float32Array(n*n);for(let i=0;i<n*n;i++)h[i]=sum(H,i);
 const d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,e=h[i]-h[y*n+(x+2)%n]+h[i]-h[((y+n-2)%n)*n+x];d[i*4]=Math.max(0,Math.min(255,128+e*210));d[i*4+1]=Math.max(0,Math.min(255,128+(sum(B,i)/1.9-.5)*330));d[i*4+3]=255}return d}
function gobo(n){ /* pencere ışığı ve zeytin dalı gölgesi */
 const pic=(f)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle=x.strokeStyle='#fff';f(x);const a=x.getImageData(0,0,n,n).data;return Float32Array.from({length:n*n},(_,i)=>a[i*4+3]/255)};
 const blur=(a,r)=>{for(let p=0;p<3;p++)for(const[s,t]of[[1,n],[n,1]]){const o=new Float32Array(n*n);for(let j=0;j<n;j++){let v=0;const at=k=>a[j*t+Math.max(0,Math.min(n-1,k))*s];for(let k=-r;k<=r;k++)v+=at(k);for(let k=0;k<n;k++){o[j*t+k*s]=v/(2*r+1);v+=at(k+r+1)-at(k-r)}}a=o}return a};
 let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const branch=(x,X0,Y0,an,len,sz)=>{let px=X0,py=Y0;x.lineWidth=sz*.16;for(let i=0;i<len;i++){const nx=px+Math.cos(an)*sz*.62,ny=py+Math.sin(an)*sz*.62;x.beginPath();x.moveTo(px,py);x.lineTo(nx,ny);x.stroke();for(const s of[-1,1]){const a=an+s*(.55+rnd()*.5),l=sz*(.8+rnd()*.5)*(1-.45*i/len);x.beginPath();x.ellipse(nx+Math.cos(a)*l*.55,ny+Math.sin(a)*l*.55,l*.58,l*.15,a,0,7);x.fill()}px=nx;py=ny;an+=(rnd()-.42)*.2}};
 const A=blur(pic(x=>{branch(x,n*.98,n*.02,2.5,15,n*.075);branch(x,n*.72,-n*.02,1.9,11,n*.07)}),3),B=blur(pic(x=>{branch(x,n*1.02,n*.3,2.75,13,n*.1);branch(x,n*.35,-n*.03,1.35,8,n*.095)}),7);
 const W=blur(pic(x=>{x.transform(1,.16,-.34,1,n*.2,-n*.03);for(const i of[0,1])for(const j of[0,1,2])x.fillRect(n*(.2+i*.29),n*(.02+j*.31),n*.265,n*.285)}),6);
 const d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let i=0;i<n;i++){const a=(n-1-y)*n+i,b=(y*n+i)*4;d[b]=A[a]*255;d[b+1]=B[a]*255;d[b+2]=W[a]*255;d[b+3]=255}return d}
function init(){
 const T=THREE;R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));
 scene=new T.Scene();cam=new T.PerspectiveCamera(38,1,.1,40);
 EY=new T.Vector2();for(const k of['R','O','V','P'])X[k].value=new T.Vector2();
 const map=(d,n,rep)=>{const t=new T.DataTexture(d,n,n);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.needsUpdate=true;return t};
 X.W.value=map(plaster(512),512,true);X.Q.value=map(gobo(512),512,false);
 wallM=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:X,vertexShader:'void main(){gl_Position=vec4(position.xy,.9999,1.);}',fragmentShader:WS,depthWrite:false,depthTest:false}));wallM.frustumCulled=false;wallM.renderOrder=-5;scene.add(wallM);
 const tl=new T.TextureLoader();P.forEach(p=>{tex[p.id]=tl.load(src(p),()=>wake());tex[p.id].anisotropy=4});const DT={};init.dt=(id,x='png')=>DT[id]||(DT[id]=Object.assign(tl.load(`/duvar/derin-${id}.${x}`,()=>wake()),{generateMipmaps:false,minFilter:T.LinearFilter}));
 const G=new T.PlaneGeometry(1,1.4,1,56),SG=new T.PlaneGeometry(1.7,2.1);
 for(let i=0;i<NC*NR;i++){const u={T:{value:null},U:{value:0},K:{value:0},A:{value:1},B:{value:1},S:{value:0},G:{value:0},Z:{value:1},H:{value:null},H2:{value:null},I:{value:0},Sea:{value:0},E:{value:EY},N:X.N,C:X.C,R:X.R,O:X.O,Q:X.Q};
  const m=new T.Mesh(G,new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,transparent:true})),s=new T.Mesh(SG,new T.ShaderMaterial({uniforms:u,vertexShader:SV,fragmentShader:SF,transparent:true,depthWrite:false}));
  m.frustumCulled=s.frustumCulled=false;s.renderOrder=0;m.renderOrder=1;scene.add(m,s);cells.push({m,s,u,i:i%NC,j:i/NC|0,c:null,r:null,k:0,f:0,wait:0})}
 fg=new T.Group();const mat=new T.MeshStandardMaterial({roughness:.55});const b=.05,dp=.07;
 bars=[[1+2*b,b,0,.7+b/2],[1+2*b,b,0,-.7-b/2],[b,1.4,-.5-b/2,0],[b,1.4,.5+b/2,0]].map(([w,h,x,y])=>{const o=new T.Mesh(new T.BoxGeometry(w,h,dp),mat);o.position.set(x,y,0);fg.add(o);return o});
 const bk=new T.Mesh(new T.PlaneGeometry(1,1.4),new T.MeshStandardMaterial({color:0x8d6b48,side:T.BackSide}));bk.position.z=-.03;fg.add(bk);fg.userData.mat=mat;scene.add(fg);
 AL=new T.AmbientLight(0xfff6e8,1.5);scene.add(AL);const dl=new T.DirectionalLight(0xffffff,2.6);dl.position.set(-2,3,4);scene.add(dl);
 new ResizeObserver(fit).observe(document.body);
}
const wake=()=>{if(!raf&&R){clearTimeout(idle);last=performance.now()-16;raf=requestAnimationFrame(tick)}};
const rest=()=>{if(document.hidden||document.querySelector('dialog[open]'))idle=setTimeout(rest,400);else wake()};
const COL={ahsap:0x94714a,siyah:0x101010,beyaz:0xf6f6f4};
function tick(now){
 const dt=Math.max(.002,Math.min(.05,(now-last)/1000));last=now;born+=dt;const e=k=>calm?1:1-Math.exp(-dt*k);
 const ox=px,oy=py;px+=(tx-px)*e(8);py+=(ty-py)*e(8);const sp=Math.hypot(px-ox,py-oy)/dt;
 bend+=(Math.min(sp,9)*.011-bend)*e(7);D+=((det?1:0)-D)*e(6);zm+=(zt-zm)*e(7);kam();ry+=(tr-ry)*e(9);rx+=(trx-rx)*e(9);J+=((ins?1:0)-J)*e(3.4);const sx=ins?ex+Math.sin(clock*.55)*.030*(dg?0:1):0,sy=ins?ey+Math.cos(clock*.43)*.018*(dg?0:1):0;EY.x+=(sx-EY.x)*e(4);EY.y+=(sy-EY.y)*e(4);snapF+=((det&&D>.55&&fk>.9?1:0)-snapF)*e(10);N+=((gece?1:0)-N)*e(3.2);clock+=dt;X.N.value=N;X.C.value=clock;X.P.value.set(px,py+camY);X.O.value.set(-Math.sin(px*.16)*.05,-Math.sin(py*.16)*.05);AL.intensity=1.5-.75*N;
 let busy=Math.abs(zt-zm)*2+Math.abs(tx-px)+Math.abs(ty-py)+bend+Math.abs((det?1:0)-D)+Math.abs(tr-ry)+Math.abs(trx-rx)+(det?1-snapF:snapF)+(ins?1:J)+Math.abs((gece?1:0)-N)>.004||fly>0;
 if(fly>0){fly+=dt/1.25;if(fly>=1)fly=0}
 const c0=Math.round(px/CW)-(NC>>1),r0=Math.round(py/CH)-(NR>>1),[fc,fr]=focusCell(),K=(.045-bend)*(1-D)*Math.min(1,ZE*ZE),HW=V0/ZE/2,HX=HW*cam.aspect,uz=Math.max(0,Math.min(1,(1-ZE)*2.4));cam.position.x=0;cam.position.y=camY;
 fg.visible=false;
 for(const o of cells){
  const c=c0+mod(o.i-c0,NC),r=r0+mod(o.j-r0,NR);
  if(c!==o.c||r!==o.r){o.c=c;o.r=r;o.it=item(c,r);o.u.T.value=tex[o.it.id];o.k=calm?1:0;o.swap=false;o.wait=born<1?Math.hypot(cx(c)-tx,cy(c,r)-ty)*.13+.25:Math.min(.25,Math.hypot(cx(c)-tx,cy(c,r)-ty)*.13)}
  const on=c===fc&&r===fr;let g=1;
  if(o.swap||(D>.02&&det&&!on))g=0;
  if(o.wait>0){o.wait-=dt;busy=true}else{o.k+=(g-o.k)*e(g?4.2:8);if(o.swap&&o.k<.03){o.it=item(c,r);o.u.T.value=tex[o.it.id];o.swap=false;o.wait=.04+Math.random()*.25}}
  if(Math.abs(g-o.k)>.003||o.swap)busy=true;else o.k=g;
  o.f+=((on?1:0)-o.f)*e(8);if(Math.abs((on?1:0)-o.f)>.004)busy=true;
  const u=o.u,z=on?1+.1*o.f+(dz*(size===30?.76:1)-1.1)*D*o.f:1+.1*o.f;let U=o.k*(.972+.028*D*o.f),x=cx(c)-px,y=cy(c,r)-py,zz=.22*o.f,sc=z,A=on?1:1-D,tilt=0;
  if(on&&fly>0){const a=Math.min(1,fly/.34),b=Math.max(0,Math.min(1,(fly-.34)/.36)),q=b*b*(3-2*b),V=cam.position.z*2*Math.tan(cam.fov*Math.PI/360);
   if(fly<.7){U*=(1-a*a);x+=(V*cam.aspect/2-.25-x)*q;y+=(V/2+camY-.7*sc*(1-q*.75)-.05-y)*q;sc*=1-q*.75;tilt=-q*1.1;zz+=.3*Math.sin(b*3.14);if(b>=1)A=0}else{const w=(fly-.7)/.3;U*=w*w*(3-2*w)}
   if(fly>=.68&&!o.hit){o.hit=1;hit()}}else o.hit=0;
  u.U.value=Math.max(.0001,U);u.K.value=K;u.A.value=A;u.B.value=1;u.Z.value=.5+.5*Math.max(o.f,uz);if(on&&J>.002&&DR[o.it.id]){u.H.value=init.dt(o.it.id);u.H2.value=init.dt(o.it.id+'-arka','jpg');u.I.value=J*DR[o.it.id];u.Sea.value=o.it.id==='deniz'?1:0;const V2=cam.position.z*2*Math.tan(cam.fov*Math.PI/360),big=cam.aspect<1?Math.max(V2*cam.aspect*1.0,V2/1.4)*.97:V2/1.4*1.12;sc+=(big-sc)*J;y+=(camY-y)*J}else u.I.value=0;if(on)fk=o.k;u.S.value=ry*.55+rx*.3+.35;u.G.value=on?D*(frame==='yok'?.35:1):0;
  o.m.visible=o.s.visible=A>.02&&(on||Math.abs(x)<HX+1.1&&Math.abs(y-camY)<HW+1.3);o.m.position.set(x,y,zz);o.m.scale.setScalar(sc);o.m.rotation.set(on?rx*D:0,on?ry*D:0,tilt);o.m.renderOrder=on?5:1;
  o.s.position.set(x+.03*D,y-.05*o.f,on?-.05-.1*D:-.03);o.s.scale.setScalar(sc*(1+.03*o.f));o.s.renderOrder=on?4:0;if(on&&fly>0)o.s.visible=false;
  if(on&&det&&frame!=='yok'&&snapF>.02&&!fly){fg.visible=true;fg.position.set(x,y,zz+.0);fg.rotation.copy(o.m.rotation);const k=1+(1-snapF)*.5;fg.scale.set(sc*k,sc*k,sc);fg.userData.mat.color.setHex(COL[frame]);fg.userData.mat.transparent=snapF<.98;fg.userData.mat.opacity=snapF}
 }
 R.render(scene,cam);raf=busy?requestAnimationFrame(tick):0;if(!raf&&!calm){clearTimeout(idle);idle=setTimeout(rest,45)}
}
let dg=null,pz=null;const pt=new Map(),ara=()=>{const[a,b]=[...pt.values()];return[Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])),(a[0]+b[0])/2,(a[1]+b[1])/2]};
cv.onpointerdown=e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2&&!det){cv.setPointerCapture(e.pointerId);dg=null;pz=[...ara(),zm];return}if(dg||pz)return;cv.setPointerCapture(e.pointerId);dg={id:e.pointerId,c:focusCell(),x:e.clientX,y:e.clientY,tx,ty,m:0,h:[[e.timeStamp,e.clientX,e.clientY]]}};
cv.onpointermove=e=>{if(pt.has(e.pointerId))pt.set(e.pointerId,[e.clientX,e.clientY]);
 if(pz){if(pt.size<2)return;const[d,x,y]=ara(),k=wpp;tx-=(x-pz[1])*k;px-=(x-pz[1])*k;ty+=(y-pz[2])*k;py+=(y-pz[2])*k;pz[1]=x;pz[2]=y;return zoom(pz[3]*d/pz[0],x,y)}
 if(!dg||e.pointerId!==dg.id)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;dg.m=Math.max(dg.m,Math.hypot(dx,dy));dg.h.push([e.timeStamp,e.clientX,e.clientY]);if(dg.h.length>6)dg.h.shift();if(dg.m<5)return;
 if(ins){ex=Math.max(-.12,Math.min(.12,-dx*.0011));ey=Math.max(-.12,Math.min(.12,dy*.0009))}else if(det){tr=dx*.011;trx=Math.max(-.6,Math.min(.6,dy*.006))}else{$('hint').classList.add('off');const q=wpp*(zt>1.15?1.05:1.35);tx=dg.tx-dx*q;ty=dg.ty+dy*q;const n=item(...focusCell());if(n!==F){F=n;ui()}}wake()};
cv.onpointerup=cv.onpointercancel=e=>{pt.delete(e.pointerId);if(pz){if(!pt.size){pz=null;otur()}return}if(!dg||e.pointerId!==dg.id)return;const h=dg.h,a=h[0],m=dg.m,s0=dg.c,DX=e.clientX-dg.x,DY=e.clientY-dg.y;dg=null;
 if(ins){ex=ey=0;if(m<5)leave();return wake()}if(det){tr=trx=0;if(m<5)leave();return wake()}
 if(m<5){const c=near(tx+(e.clientX-innerWidth/2)*wpp,ty+camY-(e.clientY-innerHeight/2)*wpp),f=focusCell();if(zt<.8){zoom(1);return setT(...c)}return c[0]===f[0]&&c[1]===f[1]?enter():setT(...c)}
 const t=Math.max(16,e.timeStamp-a[0]),sx=(e.clientX-a[1])/t,sy=(e.clientY-a[2])/t;tx-=sx*wpp*190;ty+=sy*wpp*190;if(zt>1.15){const n=item(...focusCell());if(n!==F){F=n;ui()}return wake()}let[c,r]=focusCell();if(c===s0[0]&&r===s0[1]&&Math.max(Math.abs(DX),Math.abs(DY))>36){if(Math.abs(DX)>Math.abs(DY)){c-=Math.sign(DX);r=near(cx(c),ty)[1]}else r+=Math.sign(DY)}setT(c,r)};
let wt;cv.addEventListener('wheel',e=>{e.preventDefault();if(det)return;$('hint').classList.add('off');if(e.ctrlKey||e.metaKey){zoom(zm*Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.009),e.clientX,e.clientY);clearTimeout(wt);wt=setTimeout(otur,220);return}tx+=e.deltaX*wpp;ty-=e.deltaY*wpp;const n=item(...focusCell());if(n!==F){F=n;ui()}wake();clearTimeout(wt);wt=setTimeout(otur,130)},{passive:false});
/* Safari (Mac) dokunmatik yüzeyde kendi olayını gönderir */
let gz=1;cv.addEventListener('gesturestart',e=>{e.preventDefault();gz=zm});cv.addEventListener('gesturechange',e=>{e.preventDefault();if(!pt.size)zoom(gz*e.scale,e.clientX,e.clientY)});cv.addEventListener('gestureend',e=>{e.preventDefault();if(!pt.size)otur()});
$('zi').onclick=()=>adim(1);$('zo').onclick=()=>adim(-1);
cv.onkeydown=e=>{const[c,r]=focusCell(),k={ArrowLeft:[-1,mod(c,2)?0:0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(k&&!det){e.preventDefault();$('hint').classList.add('off');setT(c+k[0],r+k[1])}else if(e.key==='Enter')enter();else if(!e.ctrlKey&&!e.metaKey&&!det){if(e.key==='+'||e.key==='=')adim(1);else if(e.key==='-')adim(-1);else if(e.key==='0'){zoom(1);otur()}}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&det&&!document.querySelector('dialog[open]'))leave()});
function enter(){det=true;snapF=0;setT(...focusCell());$('hint').classList.add('off');tr=.5;ui();wake();setTimeout(()=>{if(!dg){tr=0;wake()}},650)}
$('ing').onclick=()=>{init.dt(F.id);init.dt(F.id+'-arka','jpg');$('hint').classList.add('off');ins=true;ex=ey=0;tr=trx=0;ui();wake();$('say').textContent='Posterin içindesin. Sürükleyerek etrafına bak.'};
function leave(){if(ins){ins=false;ui();return wake()}det=false;tr=trx=0;ui();wake()}
function buy(){add(F.id,size,det?frame:'yok');if(R&&!calm){fly=.001;wake()}else hit()}
$('look').onclick=()=>{if(det){openMine()}else enter()};$('back').onclick=leave;$('add').onclick=()=>{if(!fly)buy()};
sync();
try{init()}catch(e){R=null;$('hint').textContent='Bu cihaz 3B duvarı açamadı, listeden seçebilirsin';$('list').showModal()}
F=item(0,0);drawCats();ui();
/* yönetim panelindeki güncel fiyatlar; görseli açılan diğer ürünler listeye eklenir */
fetch('https://firestore.googleapis.com/v1/projects/luuz-poster/databases/(default)/documents/products?pageSize=200').then(r=>r.ok?r.json():Promise.reject()).then(j=>{
 const esc=t=>String(t).slice(0,80).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),say=v=>v?+(v.integerValue??v.doubleValue??v.stringValue??0):0;
 for(const doc of j.documents||[]){const f=doc.fields||{},k=f.productCode?.stringValue,u=say(f.priceUnframed),c=say(f.priceFramed),t=[say(f.price30x40Unframed)||Math.round(u*.7),say(f.price30x40Framed)||Math.round(c*.7),say(f.price50x70Unframed)||u,say(f.price50x70Framed)||c];if(!t.every(x=>x>0))continue;
  const F2={30:[t[0],t[1]],50:[t[2],t[3]]},d=say(f.discount),p=P.find(p=>p.k&&p.k===k);if(p){p.f=F2;p.d=d;continue}
  const img=f.images?.arrayValue?.values?.[0]?.stringValue||f.image?.stringValue;if(!/^https:\/\/firebasestorage\.googleapis\.com\/[^\s"'<>]+$/.test(img||'')||f.stock&&say(f.stock)<1)continue;const i=new Image();i.onload=()=>{const id='x'+doc.name.split('/').pop();EK.push({id,k,n:esc(f.name?.stringValue||'Poster'),f:F2,d,u:img});cart.push(...bekle.filter(b=>b.id===id));bekle=bekle.filter(b=>b.id!==id);drawList();sync()};i.src=img}
 drawList();sync();ui()}).catch(()=>{});
})();
