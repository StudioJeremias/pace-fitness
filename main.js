const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href=`https://wa.me/5514996226080?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Pace Fitness e quero agendar uma aula experimental. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const v=scrollY>$(".topo").offsetHeight*.7;nav.classList.toggle("on",v);$(".wa").classList.toggle("off",!v||scrollY+innerHeight>document.body.scrollHeight-160)};addEventListener("scroll",rola,{passive:true});rola();
// entradas, uma vez só
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2});$$("[data-v]").forEach(e=>io.observe(e));
// marque o seu passo
const pista=$("[data-pista]"),marcas=$("[data-marcas]"),pulo=$("[data-pulo]"),per=$(".per",pulo),bra=$(".bra",pulo),MOM=["Estou começando","Estou voltando a treinar","Já treino"];
let toques=[],ritmo=0,nome="",mom=0,timer,visivel=false;
const passada=ms=>{if(calmo)return;const o={duration:Math.min(ms*.9,520),easing:"ease-in-out"};
[[pulo,"translateY(-8px)"],[per,"rotate(-46deg)"],[bra,"rotate(-34deg)"]].forEach(([el,t])=>{el.getAnimations().forEach(a=>a.cancel());el.animate([{transform:"none"},{transform:t,offset:.45},{transform:"none"}],o)});
const m=document.createElement("i");marcas.append(m);const d=pista.offsetWidth*.5+40;m.animate([{transform:"translateX(0) skewX(-34deg)"},{transform:`translateX(${-d}px) skewX(-34deg)`}],{duration:d/.15,easing:"linear"}).onfinish=()=>m.remove()};
const segue=()=>{clearTimeout(timer);if(!ritmo||calmo)return;const ms=6e4/ritmo;timer=setTimeout(function vai(){if(!visivel||document.hidden)return;passada(ms);timer=setTimeout(vai,ms)},ms)};
const recado=()=>liga($("[data-envia]"),ritmo?`Olá! No site da Pace Fitness marquei o meu passo: ${ritmo} por minuto, ${nome.toLowerCase()}. ${MOM[mom]} e quero agendar uma aula experimental. Como funciona?`:`Olá! Vi o site da Pace Fitness. ${MOM[mom]} e quero agendar uma aula experimental. Como funciona?`);
pista.onclick=()=>{clearTimeout(timer);const t=performance.now(),u=toques.at(-1);if(u&&t-u>2500||pista.dataset.seguindo)toques=[];delete pista.dataset.seguindo;const dt=toques.length?t-toques.at(-1):450;toques.push(t);passada(Math.max(dt,180));
const f=4-toques.length;if(f>0){$("[data-frase]").textContent=f>1?`Faltam ${f} toques.`:"Falta 1 toque.";timer=setTimeout(()=>{if(ritmo){mostra();pista.dataset.seguindo=1;segue()}},2600);return}
const iv=toques.slice(-7).map((x,i,a)=>i?x-a[i-1]:0).slice(1).sort((a,b)=>a-b),k=iv.length>>1,md=iv.length%2?iv[k]:(iv[k-1]+iv[k])/2;ritmo=Math.min(240,Math.max(24,Math.round(6e4/md)));mostra();timer=setTimeout(()=>{pista.dataset.seguindo=1;segue()},6e4/ritmo*1.9)};
const mostra=()=>{let fr;[nome,fr]=ritmo<80?["Passo de passeio","Devagar também chega."]:ritmo<115?["Passo firme","Constante, do começo ao fim."]:ritmo<150?["Trote","Tem energia aí."]:["Corrida","Quem segura você?"];$("[data-num]").textContent=ritmo;$("[data-nome]").textContent=nome;$("[data-frase]").textContent=fr;$("[data-dica]").textContent="Toque de novo para mudar o ritmo";recado()};
new IntersectionObserver(([e])=>{visivel=e.isIntersecting;visivel&&pista.dataset.seguindo&&segue()}).observe(pista);document.addEventListener("visibilitychange",()=>!document.hidden&&visivel&&pista.dataset.seguindo&&segue());
$$("[data-q]").forEach((b,i)=>b.onclick=()=>{mom=i;$$("[data-q]").forEach(x=>x.setAttribute("aria-pressed",x==b));recado()});recado();
// horário de Lins e a volta do dia
const H=[null,[5,22],[5,22],[5,22],[5,22],[5,22],[8,12]],DN=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],DIAS=[["Segunda a sexta",[5,22],[5,9,13,17,22]],["Sábado",[8,12],[8,9,10,11,12]],["Domingo",null,[]]],vp=$("[data-volta]"),NS="http://www.w3.org/2000/svg";
let sel=null,visto=false;const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour+p.minute/60]};
const grupo=d=>d==0?2:d==6?1:0;
const desenha=()=>{const[d,t]=agora(),[n,h,ts]=DIAS[sel],hoje=grupo(d)==sel,f=h&&hoje?Math.min(1,Math.max(0,(t-h[0])/(h[1]-h[0]))):0,on=hoje&&f>0&&f<1,T=vp.getTotalLength();
$$("[data-dia]").forEach((b,i)=>b.setAttribute("aria-pressed",i==sel));vp.style.strokeDasharray=`${visto?f*1000:0} 1000`;const q=vp.getPointAtLength(T*(on?f:0));$("[data-bola]").setAttribute("cx",q.x);$("[data-bola]").setAttribute("cy",q.y);
$("[data-horas]").replaceChildren(...ts.map((x,i)=>{const l=T*(x-h[0])/(h[1]-h[0]),a=vp.getPointAtLength(l),b=vp.getPointAtLength((l+2)%T),k=Math.hypot(b.x-a.x,b.y-a.y),e=document.createElementNS(NS,"text"),fim=i==ts.length-1;e.setAttribute("x",i?fim?160:a.x+(b.y-a.y)/k*46:222);e.setAttribute("y",i&&!fim?a.y-(b.x-a.x)/k*44:-10);e.textContent=x+"h";return e}));
$("[data-vt]").textContent=on?`${Math.floor(t)}h${String(Math.floor(t%1*60+1e-6)).padStart(2,"0")}`:h?`${h[0]}h às ${h[1]}h`:"Pausa";$("[data-vs]").textContent=on?`agora, aberta até as ${h[1]}h`:h?n:"A volta recomeça na segunda, às 5h"};
const hora=()=>{const[d,t]=agora(),h=H[d],on=h&&t>=h[0]&&t<h[1];let s;if(on)s=`Até as ${h[1]}h de hoje`;else if(h&&t<h[0])s=`Abre hoje às ${h[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;const x=(d+k)%7;s=`Abre ${k==1?"amanhã":DN[x]} às ${H[x][0]}h`}
document.body.classList.toggle("aberta",!!on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s;if(sel==null)sel=grupo(d);desenha()};
$$("[data-dia]").forEach((b,i)=>b.onclick=()=>{sel=i;desenha()});new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){visto=true;desenha();o.disconnect()}}),{threshold:.3}).observe($(".volta"));if(calmo)visto=true;hora();setInterval(hora,20000);
