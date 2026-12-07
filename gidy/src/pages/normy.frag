<!--meta {"title":"Как посадить дом на участке · Human House","search":"Шпаргалка Human House по нормам размещения дома на участке с интерактивным планировщиком: дом и баню можно перетаскивать по участку в масштабе, схема показывает отступы до улицы, границ и соседского дома и подсвечивает нарушения. Таблица отступов, противопожарные расстояния между домами по материалам стен, напоминание про ГПЗУ.","desc":"Отступы от улицы, соседей и бани. Двигайте дом по участку — схема покажет нарушения."} -->
<style>
.pl{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(16px,2.6vw,32px);align-items:start}
@media (max-width:900px){.pl{grid-template-columns:minmax(0,1fr)}}
.board{background:var(--card);border:1px solid var(--line);border-radius:var(--rl);overflow:hidden}
.board svg{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none}
.drag{cursor:grab;touch-action:none}.drag:active{cursor:grabbing}
.drag:focus{outline:none}.drag:focus-visible rect.body{stroke:var(--gold);stroke-width:4}
.tl{font-weight:700}
.chk{display:grid;gap:8px}
.chk div{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--line);font-size:15px;line-height:1.35}
.chk i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;color:#fff;font-size:15px}
.chk .ok i{background:var(--ok)}.chk .no i{background:var(--bad)}
.chk .no{background:var(--badbg);border-color:transparent}
.chk b{font-variant-numeric:tabular-nums;white-space:nowrap}
.chk small{display:block;color:var(--mute);font-size:13px}
.opts{display:grid;gap:14px}
.rng{display:grid;gap:10px;margin-top:6px}
.rrow{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:12px;align-items:center;font-size:15px}
.rtrack{position:relative;height:26px;border-radius:8px;background:var(--bg);border:1px solid var(--line)}
.rtrack i{position:absolute;top:3px;bottom:3px;border-radius:6px;background:var(--gold)}
.rtrack span{position:absolute;top:50%;transform:translateY(-50%);font-size:13px;font-weight:700;white-space:nowrap;padding-left:6px}
.axis{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:12px;font-size:13px;color:var(--mute)}
.axis div{display:flex;justify-content:space-between}
@media (max-width:520px){.rrow,.axis{grid-template-columns:minmax(0,8em) minmax(0,1fr)}}
</style>
<section class="hero" style="padding-bottom:0"><div class="wrap">
<span class="kicker"><i class="mark"></i>Гид 4 из 9 · шпаргалка</span>
<h1>Как посадить дом на&nbsp;участке: отступы от границ и соседей</h1>
<p class="lead">Три ключевых расстояния: до улицы — 5+ м, до соседского дома — 6+ м по пожарным нормам, до границы с соседом — 3+ м. Двигайте дом и баню пальцем или мышкой — схема сразу покажет, где нарушены отступы.</p>
</div></section>

<section class="band" style="padding-top:clamp(20px,3vw,32px)" id="plan"><div class="wrap pl">
<div>
<div class="board" id="board"></div>
<div class="legend"><span><i style="background:#B5643E"></i>ваш дом — перетаскивается; кровля по проекту: Опал — двускатная, Гранат — вальмовая, с террасой</span><span><i style="background:#C9A77C"></i>баня 4 × 4 м — перетаскивается</span><span><i style="background:#77716A"></i>дом соседа: 3 м от общей границы</span><span><i style="background:transparent;border:1.5px dashed var(--soft)"></i>пятно застройки: 5 м от улицы, 3 м от границ</span><span><i style="background:var(--ok)"></i>норма соблюдена</span><span><i style="background:var(--bad)"></i>нарушение</span></div>
</div>
<aside class="opts">
<div class="card" style="padding:18px 20px">
<span class="lbl">Участок</span>
<div class="seg" id="o-plot" style="margin-top:8px"><button data-v="20x30" aria-pressed="true">6 соток · 20 × 30</button><button data-v="25x40" aria-pressed="false">10 соток · 25 × 40</button><button data-v="30x40" aria-pressed="false">12 соток · 30 × 40</button></div>
<span class="lbl" style="display:block;margin-top:14px">Дом</span>
<div class="seg" id="o-house" style="margin-top:8px"><button data-v="opal" aria-pressed="true">Опал · 13 × 8 м</button><button data-v="granat" aria-pressed="false">Гранат · 15,2 × 10,4 м</button><button data-v="rot" aria-pressed="false">Повернуть на 90°</button></div>
<span class="lbl" style="display:block;margin-top:14px">Стены</span>
<div style="display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:center;margin-top:8px;font-size:15px">
<span>ваш дом</span><div class="seg" id="o-me"><button data-v="s" aria-pressed="true">камень</button><button data-v="w" aria-pressed="false">дерево</button></div>
<span>у соседа</span><div class="seg" id="o-nb"><button data-v="s" aria-pressed="true">камень</button><button data-v="w" aria-pressed="false">дерево</button></div>
</div>
</div>
<div class="card" style="padding:18px 20px">
<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><h3>Проверка</h3><span class="small" id="c-sum"></span></div>
<div class="chk" id="chk" style="margin-top:12px" aria-live="polite"></div>
</div>
</aside>
</div></section>

<section class="band alt"><div class="wrap g2" style="align-items:start">
<div>
<div class="sec-h"><h2>Ключевые отступы</h2><p>Минимальные расстояния до границ участка.</p></div>
<div class="rng" id="r1"></div>
<div class="axis" style="margin-top:8px"><span></span><div><span>0</span><span>5 м</span><span>10 м</span><span>15 м</span></div></div>
</div>
<div>
<div class="sec-h"><h2>Между вашим домом и соседским</h2><p>Противопожарные расстояния зависят от материала стен обоих домов.</p></div>
<div class="rng" id="r2"></div>
<div class="axis" style="margin-top:8px"><span></span><div><span>0</span><span>5 м</span><span>10 м</span><span>15 м</span></div></div>
</div>
</div></section>

<section class="band"><div class="wrap g2" style="align-items:start">
<div class="tip"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 13h6M10 17h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span><div><h3>Обязательно получите ГПЗУ</h3><p style="margin-top:6px;color:var(--soft)">Градостроительный план земельного участка выдаёт местная администрация. Это главный документ со всеми ограничениями для вашего участка — по нему проверяют и отступы, и посадку дома.</p></div></div>
<div class="tip" style="background:var(--card);border-color:var(--line)"><span class="ic" style="background:var(--line)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v6M12 17h.01" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/></svg></span><div><h3>Про баню</h3><p style="margin-top:6px;color:var(--soft)">До границы с соседом бане, гаражу или сараю достаточно 1 м. А от жилого дома до отдельно стоящей бани нормы для садовых участков (СП 53.13330.2019) требуют 8 м — планировщик проверяет и это. Для ИЖС сверьтесь с ГПЗУ.</p></div></div>
</div></section>
<!--script-->
<script>
{
var st=HH.get('normy-st',null)||{W:20,D:30,house:'opal',rot:0,hx:3.5,hy:4,bx:2,by:17,me:'s',nb:'s'};
if(!st.house){st.house=Math.max(st.hw||13,st.hd||8)>14?'granat':'opal';st.rot=(st.hd>st.hw)?1:0}
/* Контуры по чертежам: Опал 13 × 8 м, двускатная кровля, конёк вдоль длинной стороны.
   Гранат 15,2 × 10,39 м: основной объём 11,43 × 10,39 и терраса 3,77 × 4,67 под общей вальмовой кровлей. */
var SH={
 opal:{W0:13,D0:8,rects:[[0,0,13,8]],poly:[[0,0],[13,0],[13,8],[0,8]],faces:[[[0,0],[13,0],[13,4],[0,4]]],lines:[[0,4,13,4]],main:0},
 granat:{W0:15.2,D0:10.39,rects:[[0,0,11.43,10.39],[11.43,0,3.77,4.67]],poly:[[0,0],[15.2,0],[15.2,4.67],[11.43,4.67],[11.43,10.39],[0,10.39]],
  faces:[[[0,0],[5.195,5.195],[0,10.39]],[[11.43,10.39],[6.235,5.195],[9.095,2.335],[11.43,4.67]],[[15.2,0],[12.865,2.335],[15.2,4.67]]],
  lines:[[0,0,5.195,5.195],[0,10.39,5.195,5.195],[5.195,5.195,6.235,5.195],[11.43,10.39,6.235,5.195],[6.235,5.195,9.095,2.335],[9.095,2.335,12.865,2.335],[11.43,4.67,9.095,2.335],[15.2,0,12.865,2.335],[15.2,4.67,12.865,2.335]],main:0}
};
function geo(){var h=SH[st.house],r=st.rot||0,W0=h.W0,D0=h.D0;
  function T(u,v){return r===0?[u,v]:r===1?[D0-v,u]:r===2?[W0-u,D0-v]:[v,W0-u]}
  st.hw=r%2?D0:W0;st.hd=r%2?W0:D0;
  function P(p){var q=T(p[0],p[1]);return [st.hx+q[0],st.hy+q[1]]}
  return {rects:h.rects.map(function(a){var p1=P([a[0],a[1]]),p2=P([a[0]+a[2],a[1]+a[3]]);return [Math.min(p1[0],p2[0]),Math.min(p1[1],p2[1]),Math.abs(p2[0]-p1[0]),Math.abs(p2[1]-p1[1])]}),
    poly:h.poly.map(P),faces:h.faces.map(function(f){return f.map(P)}),lines:h.lines.map(function(l){var a=P([l[0],l[1]]),b=P([l[2],l[3]]);return [a[0],a[1],b[0],b[1]]}),main:h.main}}
var NB={w:9,d:9,gap:3,y:6};
var board=document.getElementById('board'),drag=null;
function fx(x){return (Math.round(x*10)/10).toFixed(1).replace('.',',').replace(',0','')}
function rd(a,b){var dx=Math.max(b[0]-(a[0]+a[2]),a[0]-(b[0]+b[2]),0),dy=Math.max(b[1]-(a[1]+a[3]),a[1]-(b[1]+b[3]),0);return Math.hypot(dx,dy)}
function fireReq(){return st.me==='s'&&st.nb==='s'?{m:6,t:'6 м — оба дома каменные'}:st.me==='w'&&st.nb==='w'?{m:10,t:'10–15 м — оба деревянные'}:{m:8,t:'8–10 м — каменный и деревянный'}}
function clamp(){geo();st.hx=Math.max(0,Math.min(st.W-st.hw,st.hx));st.hy=Math.max(0,Math.min(st.D-st.hd,st.hy));st.bx=Math.max(0,Math.min(st.W-4,st.bx));st.by=Math.max(0,Math.min(st.D-4,st.by))}
function render(){
  clamp();
  var S=18,M=2,ST=5,EX=NB.gap+NB.w+2,VW=(M+st.W+EX)*S,VH=(ST+st.D+M)*S,ox=M*S,oy=ST*S;
  function X(m){return ox+m*S}function Y(m){return oy+m*S}
  var GE=geo(),H=[st.hx,st.hy,st.hw,st.hd],B=[st.bx,st.by,4,4],N=[st.W+NB.gap,NB.y,NB.w,NB.d];
  function rmin(t){var best=null;GE.rects.forEach(function(r){var d=rd(r,t);if(!best||d<best.d)best={d:d,r:r}});return best}
  var dStreet=st.hy,dL=st.hx,dR=st.W-st.hx-st.hw,dBack=st.D-st.hy-st.hd,dSide=Math.min(dL,dR,dBack);
  var nN=rmin(N),dN=nN.d,fr=fireReq();
  var bStreet=st.by,bSide=Math.min(st.bx,st.W-st.bx-4,st.D-st.by-4),nB=rmin(B),bH=nB.d;
  var C=[
    {ok:dStreet>=5,t:'Дом — граница с улицей',n:'не менее 5 м',v:dStreet},
    {ok:dSide>=3,t:'Дом — граница с соседом',n:'не менее 3 м',v:dSide},
    {ok:dN>=fr.m,t:'Дом — дом соседа',n:fr.t,v:dN},
    {ok:bStreet>=5,t:'Баня — граница с улицей',n:'не менее 5 м, как для хозпостроек',v:bStreet},
    {ok:bSide>=1,t:'Баня — граница с соседом',n:'не менее 1 м',v:bSide},
    {ok:bH>=8,t:'Баня — ваш дом',n:'8 м по СП 53.13330.2019',v:bH}
  ];
  var okn=C.filter(function(c){return c.ok}).length;
  document.getElementById('chk').innerHTML=C.map(function(c){return '<div class="'+(c.ok?'ok':'no')+'"><i>'+(c.ok?'✓':'!')+'</i><span>'+c.t+'<small>'+c.n+'</small></span><b>'+fx(c.v)+' м</b></div>'}).join('');
  document.getElementById('c-sum').textContent=okn+' из '+C.length+' в норме';
  if(okn===C.length)HH.mark('normy','done');
  var col=function(ok){return ok?'var(--ok)':'var(--bad)'};
  var FS=Math.max(15,13*VW/Math.max(300,board.clientWidth||VW)),PW=FS*4.6,PH=FS*1.85;
  function dim(x1,y1,x2,y2,label,ok,lx,ly){var c=col(ok);return '<g><path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="3" stroke-dasharray="7 5"/><circle cx="'+x1+'" cy="'+y1+'" r="4" fill="'+c+'"/><circle cx="'+x2+'" cy="'+y2+'" r="4" fill="'+c+'"/>'+
    '<rect x="'+(lx-PW/2)+'" y="'+(ly-PH/2)+'" width="'+PW+'" height="'+PH+'" rx="'+PH/2+'" fill="'+c+'"/><text x="'+lx+'" y="'+(ly+FS*.35)+'" text-anchor="middle" class="tl" style="font-size:'+FS+'px" fill="#fff">'+label+'</text></g>'}
  var hx1=X(st.hx),hy1=Y(st.hy),hx2=X(st.hx+st.hw),hy2=Y(st.hy+st.hd),hcx=(hx1+hx2)/2,hcy=(hy1+hy2)/2;
  var g='';
  g+='<rect width="'+VW+'" height="'+VH+'" fill="var(--grass)"/>';
  g+='<rect width="'+VW+'" height="'+(oy-8)+'" fill="#8E897F"/><text x="'+(ox)+'" y="'+(oy-30)+'" class="tl" style="font-size:'+FS+'px" fill="#fff">улица</text>';
  g+='<rect x="'+X(st.W)+'" y="'+oy+'" width="'+((EX)*S)+'" height="'+st.D*S+'" fill="var(--grass)" stroke="var(--fence)" stroke-width="2"/>';
  g+='<rect x="'+ox+'" y="'+oy+'" width="'+st.W*S+'" height="'+st.D*S+'" fill="var(--card)" fill-opacity=".35" stroke="var(--ink)" stroke-width="3"/>';
  // зона, где можно ставить дом
  g+='<rect x="'+X(3)+'" y="'+Y(5)+'" width="'+Math.max(0,(st.W-6))*S+'" height="'+Math.max(0,(st.D-8))*S+'" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="4 6" opacity=".8"/>';
  g+='<text x="'+X(3)+'" y="'+(Y(st.D-3)+20)+'" style="font-size:'+(FS*.85)+'px;font-weight:600" fill="var(--soft)">пятно застройки</text>';
  // сосед
  g+='<rect x="'+X(N[0])+'" y="'+Y(N[1])+'" width="'+N[2]*S+'" height="'+N[3]*S+'" fill="#77716A"/><rect x="'+X(N[0])+'" y="'+Y(N[1])+'" width="'+N[2]*S+'" height="'+(N[3]*S/2)+'" fill="#5B5650"/>';
  g+='<text x="'+X(N[0]+N[2]/2)+'" y="'+(Y(N[1]+N[3])+22)+'" text-anchor="middle" class="tl" style="font-size:'+FS+'px" fill="var(--ink)">дом соседа</text>';
  // размеры
  g+=dim(hcx,Y(0),hcx,hy1,fx(dStreet)+' м',dStreet>=5,hcx+44,(Y(0)+hy1)/2);
  var sides=[{v:dL,x1:X(0),x2:hx1},{v:dR,x1:hx2,x2:X(st.W)}];sides.sort(function(a,b){return a.v-b.v});
  if(dBack<sides[0].v){g+=dim(hcx,hy2,hcx,Y(st.D),fx(dBack)+' м',dBack>=3,hcx+44,(hy2+Y(st.D))/2)}
  else{var sd=sides[0],yy=hy1+18;g+=dim(sd.x1,yy,sd.x2,yy,fx(sd.v)+' м',sd.v>=3,(sd.x1+sd.x2)/2,yy+30)}
  // до соседского дома
  var NR=nN.r,nrx2=X(NR[0]+NR[2]),ny=Math.max(Y(NR[1]),Y(N[1])),ny2=Math.min(Y(NR[1]+NR[3]),Y(N[1]+N[3]));var nyy=ny<ny2?(ny+ny2)/2+8:Y(N[1]+N[3]/2);
  if(ny<ny2)g+=dim(nrx2,nyy,X(N[0]),nyy,fx(dN)+' м',dN>=fr.m,(nrx2+X(N[0]))/2,nyy-28);
  else g+='<path d="M'+hx2+' '+(hcy)+'L'+X(N[0])+' '+Y(N[1]+N[3]/2)+'" stroke="'+col(dN>=fr.m)+'" stroke-width="3" stroke-dasharray="7 5"/>'+'<rect x="'+((hx2+X(N[0]))/2-34)+'" y="'+((hcy+Y(N[1]+N[3]/2))/2-14)+'" width="68" height="28" rx="14" fill="'+col(dN>=fr.m)+'"/><text x="'+((hx2+X(N[0]))/2)+'" y="'+((hcy+Y(N[1]+N[3]/2))/2+5)+'" text-anchor="middle" class="tl" fill="#fff">'+fx(dN)+' м</text>';
  // баня — дом: между ближайшими точками
  (function(){var a=nB.r,b=B;function ax(a1,a2,b1,b2){if(a2<b1)return [a2,b1];if(b2<a1)return [a1,b2];var m=(Math.max(a1,b1)+Math.min(a2,b2))/2;return [m,m]}
   var xx=ax(a[0],a[0]+a[2],b[0],b[0]+b[2]),yy=ax(a[1],a[1]+a[3],b[1],b[1]+b[3]);
   var x1=X(xx[0]),y1=Y(yy[0]),x2=X(xx[1]),y2=Y(yy[1]);
   g+=dim(x1,y1,x2,y2,fx(bH)+' м',bH>=8,(x1+x2)/2+(Math.abs(x2-x1)<20?44:0),(y1+y2)/2+(Math.abs(y2-y1)<20?-24:0));})();
  // дом: контур и кровля по проекту
  function pts(a){return a.map(function(p){return X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)}).join(' ')}
  var MR=GE.rects[GE.main],lcx=X(MR[0]+MR[2]/2),lcy=Y(MR[1]+MR[3]/2),okH=dStreet>=5&&dSide>=3&&dN>=fr.m;
  g+='<g class="drag" tabindex="0" role="button" aria-label="Ваш дом, двигайте стрелками" data-o="h">'+
    '<polygon class="body" points="'+pts(GE.poly)+'" fill="#B5643E" stroke="'+(okH?'#14120F':'var(--bad)')+'" stroke-width="3" stroke-linejoin="round"/>'+
    GE.faces.map(function(f){return '<polygon points="'+pts(f)+'" fill="#8E4A2E" pointer-events="none"/>'}).join('')+
    GE.lines.map(function(l){return '<path d="M'+X(l[0])+' '+Y(l[1])+'L'+X(l[2])+' '+Y(l[3])+'" stroke="#5A2E1C" stroke-width="2" pointer-events="none"/>'}).join('')+
    '<rect x="'+(lcx-FS*2.6)+'" y="'+(lcy-FS*.85)+'" width="'+FS*5.2+'" height="'+FS*1.7+'" rx="'+FS*.85+'" fill="rgba(20,18,15,.55)" pointer-events="none"/>'+
    '<text x="'+lcx+'" y="'+(lcy+FS*.35)+'" text-anchor="middle" class="tl" style="font-size:'+FS+'px" fill="#fff" pointer-events="none">Ваш дом</text></g>';
  // баня
  var bx1=X(st.bx),by1=Y(st.by),bc=bH>=8&&bStreet>=5&&bSide>=1;
  g+='<g class="drag" tabindex="0" role="button" aria-label="Баня, двигайте стрелками" data-o="b"><rect class="body" x="'+bx1+'" y="'+by1+'" width="'+4*S+'" height="'+4*S+'" fill="#C9A77C" stroke="'+(bc?'#16130F':'var(--bad)')+'" stroke-width="3"/>'+
    '<text x="'+(bx1+2*S)+'" y="'+(by1+2*S+5)+'" text-anchor="middle" class="tl" style="font-size:'+FS+'px" fill="#14120F" pointer-events="none">баня</text></g>';
  g+='<text x="'+(ox+st.W*S/2)+'" y="'+(VH-8)+'" text-anchor="middle" style="font-size:'+(FS*.85)+'px;font-weight:600" fill="var(--soft)">участок '+st.W+' × '+st.D+' м, всё в масштабе</text>';
  board.innerHTML='<svg viewBox="0 0 '+VW+' '+VH+'" role="img" aria-label="Схема участка: дом, баня и соседский дом">'+g+'</svg>';
  HH.set('normy-st',st);
}
function pt(e){var svg=board.querySelector('svg'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
board.addEventListener('pointerdown',function(e){var g=e.target.closest('.drag');if(!g)return;e.preventDefault();var p=pt(e),o=g.dataset.o;drag={o:o,px:p.x,py:p.y,x:o==='h'?st.hx:st.bx,y:o==='h'?st.hy:st.by};try{board.setPointerCapture(e.pointerId)}catch(_){}});
board.addEventListener('pointermove',function(e){if(!drag)return;var p=pt(e),S=18,nx=drag.x+(p.x-drag.px)/S,ny=drag.y+(p.y-drag.py)/S;nx=Math.round(nx*10)/10;ny=Math.round(ny*10)/10;if(drag.o==='h'){st.hx=nx;st.hy=ny}else{st.bx=nx;st.by=ny}render()});
function end(){if(drag){drag=null;var f=board.querySelector('.drag:focus');}}
board.addEventListener('touchstart',function(e){if(e.target.closest('.drag'))e.preventDefault()},{passive:false});
board.addEventListener('pointerup',end);board.addEventListener('pointercancel',end);
board.addEventListener('keydown',function(e){var g=e.target.closest('.drag');if(!g)return;var d={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[e.key];if(!d)return;e.preventDefault();var o=g.dataset.o;if(o==='h'){st.hx+=d[0];st.hy+=d[1]}else{st.bx+=d[0];st.by+=d[1]}render();var n=board.querySelector('.drag[data-o="'+o+'"]');if(n)n.focus()});
function seg(id,cur,cb){var s=document.getElementById(id);s.querySelectorAll('button').forEach(function(b){if(b.dataset.v!=='rot')b.setAttribute('aria-pressed',b.dataset.v===cur)});s.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.v!=='rot')s.querySelectorAll('button').forEach(function(x){if(x.dataset.v!=='rot')x.setAttribute('aria-pressed',x===b)});cb(b.dataset.v);render()})}
seg('o-plot',st.W+'x'+st.D,function(v){var a=v.split('x');st.W=+a[0];st.D=+a[1]});
seg('o-house',st.house,function(v){if(v==='rot'){st.rot=((st.rot||0)+1)%4;return}if(v!==st.house){st.house=v;st.rot=v==='granat'?2:0}});
seg('o-me',st.me,function(v){st.me=v});seg('o-nb',st.nb,function(v){st.nb=v});
render();
if('ResizeObserver' in window){var lw=board.clientWidth;new ResizeObserver(function(){if(Math.abs(board.clientWidth-lw)>20&&!drag){lw=board.clientWidth;render()}}).observe(board)}
// справочные графики
function rows(el,data){document.getElementById(el).innerHTML=data.map(function(d){var a=d[1]/15*100,b=d[2]/15*100,bars=a===b?'<i style="left:0;width:'+b+'%"></i>':'<i style="left:0;width:'+a+'%;opacity:.3"></i><i style="left:'+a+'%;width:'+(b-a)+'%"></i>';return '<div class="rrow"><span>'+d[0]+'</span><div class="rtrack">'+bars+'<span style="left:'+Math.min(b,80)+'%;'+(b>80?'color:#fff':'')+'">'+d[3]+'</span></div></div>'}).join('')}
rows('r1',[['Дом — улица',5,5,'5 м'],['Дом — граница с соседом',3,3,'3 м'],['Сарай для птицы и скота — граница',4,4,'4 м'],['Баня, гараж, сарай — граница',1,1,'1 м'],['Хозпостройки — улица',5,5,'5 м']]);
rows('r2',[['Оба дома каменные',6,6,'6 м'],['Каменный и деревянный',8,10,'8–10 м'],['Оба деревянные',10,15,'10–15 м']]);
}
</script>
