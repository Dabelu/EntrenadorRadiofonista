{
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const az=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), de=a=>a[az(0,a.length-1)];
const baraja=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=az(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const n=(x,d=1)=>(+x.toFixed(d)).toLocaleString('es-ES');

const TEMAS=[null,['Espacio aéreo, ATS y zonas geográficas','Espacio aéreo'],['Principios de radiotelefonía y comunicaciones','Principios'],['Radiotelefonía y comunicaciones','Fraseología'],['Procedimientos de radio','Procedim.'],['Procedimientos de emergencia','Emergencias'],['Fraseología específica de pilotos UAS','Equipo UAS'],['Planes de vuelo UAS','Plan de vuelo']];
// Perfiles de examen: T = primeras capítulos que entran, n = preguntas, min = minutos
const PERFILES={EX:{T:7,n:40,min:40}};

// ── Preguntas que cambian de datos cada vez ──
const OACI={A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu'};
const FALSO={A:'América',B:'Barcelona',C:'Carmen',D:'Dinamarca',E:'España',F:'Francia',G:'Granada',H:'Holanda',I:'Italia',J:'Jota',K:'Kenia',L:'Lisboa',M:'Madrid',N:'Navarra',O:'Oviedo',P:'París',Q:'Quito',R:'Roma',S:'Sevilla',T:'Toledo',U:'Uruguay',V:'Valencia',W:'Washington',X:'Xilófono',Y:'Yegua',Z:'Zaragoza'};
const CALC=[
[151,()=>{const f=de([100,150,200,300,500,1000]);return[`¿Cuántos metros son ${f} ft, aproximadamente?`,n(f*.3)+' m',[n(f*.5)+' m',n(f*.15)+' m',n(f*3)+' m'],`Un pie son unos 0,3 m: ${f} × 0,3 = ${n(f*.3)} m.`,'Conversión de unidades']}],
[152,()=>{const f=de([65,85,110,150,195,245]);return[`¿A cuántos pies corresponde el nivel de vuelo ${f}?`,`${f*100} ft`,[`${f*10} ft`,`${f*1000} ft`,`${f} ft`],`El nivel de vuelo se da en cientos de pies: ${f} × 100 = ${f*100} ft.`,'Temario radiofonista, cap. 4']}],
[351,()=>{const l=baraja(Object.keys(OACI)).slice(0,3),d=(k,i)=>l.map((c,j)=>j==i?FALSO[c]:OACI[c]).join(' ');return[`¿Cómo se deletrea ${l.join('')} por radio?`,d(0,-1),[0,1,2].map(i=>d(0,i)),`${l.map(c=>c+' es '+OACI[c]).join(', ')}. Solo valen las palabras del alfabeto de la OACI.`,'Temario radiofonista, cap. 3']}],
[352,()=>{const[a,b,c]=baraja(Object.keys(OACI));return[`Oyes «${OACI[a]} ${OACI[b]} ${OACI[c]}». ¿Qué letras anotas?`,a+b+c,[a+c+b,b+a+c,c+b+a],`${a} es ${OACI[a]}, ${b} es ${OACI[b]} y ${c} es ${OACI[c]}.`,'Temario radiofonista, cap. 3']}],
[353,()=>{const h=az(9,18),v=Math.random()<.5,d=v?2:1,f=x=>String(x).padStart(2,'0')+'00';return[`Tu reloj marca las ${h}:00 en la península, en ${v?'julio':'enero'}. ¿Qué hora UTC es?`,f(h-d),[f(h),f(h+d),f(h-3+d)],`La península va una hora por delante de UTC en invierno y dos en verano: ${h} − ${d} = ${h-d}.`,'Temario radiofonista, cap. 3']}],
[354,()=>{const C=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'],h=az(10,19),a=az(2,5);let b;do{b=az(2,9)}while(b==a);const M=s=>s[0].toUpperCase()+s.slice(1),H=C[1]+' '+C[h-10];return[`Son las ${h}${a}${b} UTC y no hay riesgo de confusión. ¿Cómo dices la hora por radio?`,M(C[a]+' '+C[b]),[M(H),M(C[b]+' '+C[a]),M(H+' '+C[a]+' '+C[b]+', hora local')],'Se dice dígito a dígito y normalmente basta con los minutos. Si puede haber dudas, se añade la hora delante.','Temario radiofonista, cap. 3']}],
[451,()=>{const e=['Ilegible','Legible de vez en cuando','Legible con dificultad','Legible','Perfectamente legible'],k=az(0,4);return[`Pides una verificación de radio y te contestan «${['uno','dos','tres','cuatro','cinco'][k]}». ¿Cómo te reciben?`,e[k],baraja(e.filter((_,i)=>i!=k)).slice(0,3),'1 ilegible, 2 de vez en cuando, 3 con dificultad, 4 legible y 5 perfectamente legible.','Temario radiofonista, cap. 4']}],
[751,()=>{const h=az(8,18),m=de(['00','15','30','45']),f=x=>String(x).padStart(2,'0')+m;return[`La EOBT de tu plan de vuelo es las ${f(h)} UTC. ¿Hasta qué hora UTC puedes presentarlo?`,f(h-1),[f(h),f(h-2),f(h-5)],`Se presenta como mínimo 60 minutos antes: ${f(h-1)}.`,'Temario radiofonista, cap. 7']}],
[752,()=>{const h=az(9,18),v=Math.random()<.5,d=v?2:1,f=x=>String(x).padStart(2,'0')+'30';return[`Quieres despegar a las ${h}:30, hora peninsular, en ${v?'agosto':'diciembre'}. ¿Qué EOBT escribes en el plan de vuelo?`,f(h-d),[f(h),f(h+d),f(h-3+d)],`El plan de vuelo va en UTC. En ${v?'verano se restan dos horas':'invierno se resta una hora'}: ${f(h-d)}.`,'Temario radiofonista, cap. 7']}],
[753,()=>{const s=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],i=az(0,6),g=k=>'El '+s[(i+7-k)%7]+' anterior';return[`Vuelas un ${s[i]}. ¿Desde qué día puedes presentar el plan de vuelo, como muy pronto?`,g(5),[g(1),g(2),g(3)],'Se admite hasta 120 horas antes de la EOBT, que son cinco días.','Temario radiofonista, cap. 7']}],
];
const BANCO=[...BANK_A,...BANK_B].map(q=>({id:q[0],t:q[0]/100|0,f:()=>[q[1],q[2],[q[3],q[4],q[5]],q[6],q[7]]})).concat(CALC.map(([id,f])=>({id,t:id/100|0,f})));
const POR=new Map(BANCO.map(q=>[q.id,q]));
const saca=q=>{const[t,ok,d,exp,ref]=q.f(),ops=baraja([ok,...d]);return{id:q.id,t:q.t,q:t,ops,ok:ops.indexOf(ok),exp,ref,r:null,m:false}};

// ── Progreso: q[id]=[aciertos, fallos, racha, hora]; sims=[{t,n,a,p,m}] ──
const K='rtf-entrenador-v1',KS='rtf-entrenador-sesion';
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}, pon=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const num=x=>Number.isFinite(+x)?+x:0;
const limpia=d=>{const o={v:1,reset:num(d?.reset),q:{},sims:[]};
  for(const[k,r]of Object.entries(d?.q||{}))if(POR.has(+k)&&Array.isArray(r)&&num(r[3])>o.reset)o.q[+k]=r.slice(0,4).map(num);
  for(const s of d?.sims||[])if(num(s?.t)>o.reset)o.sims.push({t:num(s.t),n:num(s.n)||PERFILES.EX.n,a:num(s.a),p:PERFILES[s.p]?s.p:'EX'});
  return o};
const junta=(a,b)=>{const r=Math.max(num(a?.reset),num(b?.reset)),o=limpia({...a,reset:r}),p=limpia({...b,reset:r});
  for(const[k,x]of Object.entries(p.q))if(!o.q[k]||x[3]>o.q[k][3])o.q[k]=x;
  const v=new Map([...o.sims,...p.sims].map(s=>[s.t,s]));o.sims=[...v.values()].sort((x,y)=>x.t-y.t).slice(-60);return o};
if(/Electron/.test(navigator.userAgent))$('guardado').textContent='Tu progreso se guarda en este equipo.';
let P=limpia(lee(K)), ses=lee(KS), nube=null, pend=0;
const guarda=()=>{const ok=pon(K,P);if(!ok&&!nube)$('guardado').textContent='Este navegador no deja guardar: el progreso se perderá al cerrar.';if(nube){clearTimeout(pend);pend=setTimeout(sube,1500)}};
const guardaSes=()=>pon(KS,ses);
let subiendo=false,otra=false;
const sube=async()=>{if(subiendo){otra=true;return}subiendo=true;try{await nube.set(JSON.parse(JSON.stringify(P)))}catch{}subiendo=false;if(otra){otra=false;sube()}};
const anota=(id,bien)=>{const r=P.q[id]||[0,0,0,0];P.q[id]=bien?[r[0]+1,r[1],r[2]+1,Date.now()]:[r[0],r[1]+1,0,Date.now()]};
const repaso=id=>{const r=P.q[id];return!!r&&r[1]>0&&r[2]<2}, domina=id=>{const r=P.q[id];return!!r&&r[2]>0&&!repaso(id)};
const cuenta=t=>{const l=BANCO.filter(q=>q.t==t);return{n:l.length,d:l.filter(q=>domina(q.id)).length,f:l.filter(q=>repaso(q.id)).length}};

// ── Vistas ──
const ir=v=>{for(const x of['inicio','previa','preg','res'])$('v-'+x).hidden=x!=v;scrollTo(0,0);if(v=='inicio')inicio()};
const DRON='<svg viewBox="0 0 60 26" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M3 5h20M37 5h20"/><path d="M13 5v7h34V5M22 18l-4 6M38 18l4 6"/></g><rect x="20" y="9" width="20" height="10" rx="4" fill="#fff"/><circle cx="30" cy="19" r="4" fill="#b8126f"/></svg>';
const TIERRA='<svg class="tierra" viewBox="0 0 1000 96" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--hill2)" d="M0 50 70 30 150 46 250 12 330 38 430 22 520 44 640 8 730 36 820 20 910 42 1000 24V96H0z"/><path fill="var(--hill1)" d="M0 56Q120 36 260 48T540 44T800 50T1000 40V96H0z"/></svg>';
const cielo=(el,vals,boton)=>{el.innerHTML=TIERRA+'<span class="ley">75 % para aprobar</span><div class="plot"><div class="raya" style="bottom:25%"></div><div class="raya" style="bottom:50%"></div><div class="raya" style="bottom:100%"></div><div class="raya meta" style="bottom:75%"></div><div class="cols">'
  +vals.map(([t,h,txt])=>`<${boton?'button':'div role="img"'} class="col" style="--h:0" data-h="${h}" ${boton?`data-t="${t}"`:''} aria-label="${esc(`Capítulo ${t}, ${TEMAS[t][0]}: ${txt}`)}"><i></i>${DRON}<b>${t}<small>${TEMAS[t][1]}</small></b></${boton?'button':'div'}>`).join('')+'</div></div>';
  el.querySelector('.cols').style.gridTemplateColumns=`repeat(${vals.length},minmax(0,1fr))`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelectorAll('.col').forEach(c=>c.style.setProperty('--h',c.dataset.h))))};
const inicio=()=>{
  const c=TEMAS.map((_,t)=>t&&cuenta(t)),vistas=Object.keys(P.q).length,f=c.slice(1).reduce((s,x)=>s+x.f,0),alto=c.slice(1).filter(x=>x.d/x.n>=.75).length;
  $('estado').textContent=!vistas?'Cada dron es un capítulo del temario. Sube cuando dominas sus preguntas.':alto==TEMAS.length-1?'Los siete capítulos están por encima del 75 %. Confírmalo con otro simulacro.':`${alto} de ${TEMAS.length-1} capítulos por encima del 75 %. Cada dron sube con las preguntas que dominas; las falladas vuelven a contar tras dos aciertos seguidos.`;
  $('b-fallos').textContent=f?`Repasar fallos (${f})`:'Repasar fallos';$('b-fallos').disabled=!f;
  cielo($('cielo'),c.slice(1).map((x,i)=>[i+1,x.d/x.n,`${x.d} de ${x.n} dominadas. Practicar`]),true);
  $('mats').innerHTML=c.slice(1).map((x,i)=>`<div class="mat"><b>${i+1}</b><div><h3>${TEMAS[i+1][0]}</h3><p>${x.d} de ${x.n} dominadas${x.f?`, ${x.f} en repaso`:''}</p></div><button class="b" data-t="${i+1}" aria-label="Practicar ${TEMAS[i+1][0]}">Practicar</button></div>`).join('');
  $('s-hist').hidden=!P.sims.length;
  $('hist').innerHTML=P.sims.slice(-12).reverse().map(s=>{const p=s.a/s.n,ok=p>=.75;return`<div class="sm"><span>${new Date(s.t).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})}</span><span class="pista"><i class="${ok?'':'no'}" style="width:${Math.min(100,p*100)}%"></i></span><b>${s.a}/${s.n} ${ok?'Apto':'No apto'}</b></div>`}).join('')};

// ── Elegir preguntas ──
const peso=q=>{const r=P.q[q.id];return(repaso(q.id)?0:!r?1:domina(q.id)&&r[1]==0&&r[0]>2?3:2)+Math.random()*.9};
const practica=(lista,tit)=>{const l=lista.map(q=>[peso(q),q]).sort((a,b)=>a[0]-b[0]).slice(0,20).map(x=>x[1]);ses={tipo:'prac',tit,ids:lista.map(q=>q.id),items:baraja(l).map(saca),i:0};guardaSes();pinta()};
// Reparto por igual; las preguntas que sobran van a capítulos al azar.
const simulacro=p=>{const{T,n:N,min}=PERFILES[p],mas=new Set(baraja([...Array(T).keys()]).slice(0,N%T)),it=[];
  for(let t=1;t<=T;t++)it.push(...BANCO.filter(q=>q.t==t).map(q=>[(P.q[q.id]?.[3]||0)/Date.now()*.6+Math.random(),q]).sort((a,b)=>a[0]-b[0]).slice(0,(N/T|0)+mas.has(t-1)).map(x=>saca(x[1])));
  ses={tipo:'sim',p,items:baraja(it),i:0,fin:Date.now()+min*6e4};guardaSes();pinta()};

// ── Pregunta ──
const L='ABCD';
const pinta=(foco=true)=>{ir('preg');const s=ses,x=s.items[s.i],sim=s.tipo=='sim',vista=!sim&&x.r!==null,N=s.items.length;
  $('p-num').textContent=`Pregunta ${s.i+1} de ${N}`;$('p-av').style.width=(sim?s.items.filter(y=>y.r!==null).length:s.i+(vista?1:0))/N*100+'%';
  $('p-tema').textContent=`Capítulo ${x.t}: ${TEMAS[x.t][0]}`;$('p-tema').hidden=sim;$('p-q').textContent=x.q;
  $('p-ops').innerHTML=x.ops.map((o,k)=>{const b=vista&&k==x.ok,m=vista&&k==x.r&&k!=x.ok;return`<button class="op ${b?'bien':m?'mal':sim&&k==x.r?'sel':''}" data-k="${k}" ${vista?'disabled':''} ${sim?`aria-pressed="${k==x.r}"`:''}><b>${L[k]}</b><span>${b||m?`<em>${b?(x.r==k?'Correcta, bien':'Correcta'):'Tu respuesta'}</em>`:''}${esc(o)}</span></button>`}).join('');
  $('p-exp').hidden=!vista;$('p-exp').innerHTML=vista?`<p>${esc(x.exp)}</p><p>${esc(x.ref)}</p>`:'';
  $('b-ant').hidden=$('b-marca').hidden=!sim;$('b-ant').disabled=!s.i;$('b-marca').textContent=x.m?'Quitar marca':'Marcar para revisar';
  $('b-sig').hidden=!sim&&!vista;$('b-sig').disabled=sim&&s.i==N-1;$('b-sig').textContent=!sim&&s.i==N-1?'Ver resultado':'Siguiente';
  $('p-lado').hidden=!sim;$('lienzo').classList.toggle('sim',sim);$('reloj').hidden=!sim;
  if(sim){$('mapa').innerHTML=s.items.map((y,k)=>`<button data-i="${k}" class="${y.r!==null?'r ':''}${y.m?'m ':''}${k==s.i?'aqui':''}" aria-label="Pregunta ${k+1}${y.r!==null?', respondida':', sin responder'}${y.m?', marcada':''}">${k+1}</button>`).join('');late()}
  if(vista)$('b-sig').focus({preventScroll:true});else if(foco)$('p-q').focus({preventScroll:true})};
const responde=k=>{const x=ses.items[ses.i];if(ses.tipo=='sim'){const y=scrollY;x.r=x.r==k?null:k;guardaSes();pinta(false);scrollTo(0,y);$('p-ops').children[k].focus({preventScroll:true});return}
  if(x.r!==null)return;x.r=k;anota(x.id,k==x.ok);guarda();guardaSes();const y=scrollY;pinta();scrollTo(0,y);$('b-sig').scrollIntoView({block:'nearest'})};
const mueve=d=>{const j=ses.i+d;if(j<0)return;if(j>=ses.items.length){if(ses.tipo=='prac')finPrac();return}ses.i=j;guardaSes();pinta()};
const late=()=>{if(ses?.tipo!='sim')return;const q=Math.max(0,Math.ceil((ses.fin-Date.now())/1000));$('reloj').textContent=`${q/60|0}:${String(q%60).padStart(2,'0')}`;$('reloj').classList.toggle('poco',q<300);if(!q)entrega(true)};
setInterval(late,500);

// ── Resultados ──
const lista=(it)=>it.map(x=>`<article class="rev"><h3>${esc(x.q)}</h3><p><span class="k">${x.r===null?'Sin responder':'Tu respuesta:'}</span> ${x.r===null?'':esc(x.ops[x.r])}</p><p><span class="o">Correcta:</span> ${esc(x.ops[x.ok])}</p><p>${esc(x.exp)}</p><small>${esc(x.ref)}</small></article>`).join('');
let otraVez=null;
const muestra=(it,tit,txt,btn,fn)=>{const t=[...new Set(it.map(x=>x.t))].sort();ir('res');$('r-tit').textContent=tit;$('r-txt').textContent=txt;$('r-1').textContent=btn;otraVez=fn;
  cielo($('r-cielo'),t.map(k=>{const l=it.filter(x=>x.t==k),a=l.filter(x=>x.r==x.ok).length;return[k,a/l.length,`${a} de ${l.length} aciertos`]}),false);
  const f=it.filter(x=>x.r!==x.ok);$('r-h').textContent=f.length?`Repasa ${f.length==1?'este fallo':`estos ${f.length} fallos`}`:'Ni un solo fallo';$('r-lista').innerHTML=lista(f);$('r-tit').focus({preventScroll:true})};
const entrega=auto=>{if($('dlg').open)$('dlg').close();const s=ses,it=s.items;ses=null;guardaSes();
  if(it.every(x=>x.r===null)){ir('inicio');return}
  const a=it.filter(x=>x.r===x.ok).length,N=it.length,min=Math.ceil(N*.75),ok=a>=min;
  it.forEach(x=>anota(x.id,x.r===x.ok));P.sims.push({t:Date.now(),n:N,a,p:s.p});guarda();
  const f=it.filter(x=>x.r!==x.ok).map(x=>POR.get(x.id)).filter(Boolean);
  muestra(it,`${ok?'Apto':'No apto'}: ${a} de ${N}`,`${auto?'Se acabó el tiempo. ':''}${ok?`Hacían falta ${min}, vas con ${a-min} de margen.`:`Hacían falta ${min}, te ${min-a==1?'ha':'han'} faltado ${min-a}.`} Cada dron muestra tus aciertos en un capítulo.`,f.length?'Practicar estos fallos':'Hacer otro simulacro',()=>f.length?practica(f,'fallos'):ir('previa'))};
const finPrac=()=>{const s=ses,it=s.items.filter(x=>x.r!==null);ses=null;guardaSes();if(!it.length){ir('inicio');return}
  const a=it.filter(x=>x.r===x.ok).length,l=(s.ids||[]).map(i=>POR.get(i)).filter(Boolean),re=s.tit=='fallos'?l.filter(q=>repaso(q.id)):l;
  muestra(it,`${a} de ${it.length} aciertos`,'Lo que has fallado queda en repaso hasta que lo aciertes dos veces seguidas.',re.length?'Hacer otra tanda':'Hacer un simulacro',()=>re.length?practica(re,s.tit):ir('previa'))};

// ── Diálogo ──
const pide=(t,p,si,fn)=>{$('d-t').textContent=t;$('d-p').textContent=p;$('d-si').textContent=si;$('d-si').onclick=()=>{$('dlg').close();fn()};$('dlg').showModal()};
$('d-no').onclick=()=>$('dlg').close();

// ── Eventos ──
const porTema=e=>{const b=e.target.closest('[data-t]');if(b)practica(BANCO.filter(q=>q.t==b.dataset.t),'tema')};
$('cielo').onclick=$('mats').onclick=porTema;
$('b-sim').onclick=()=>{ir('previa');$('v-previa').querySelector('h2').focus()};
$('b-todo').onclick=()=>practica(BANCO,'todo');
$('b-fallos').onclick=()=>practica(BANCO.filter(q=>repaso(q.id)),'fallos');
$('b-arranca').onclick=()=>simulacro('EX');
document.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>ir(b.dataset.ir));
$('p-ops').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&!b.disabled)responde(+b.dataset.k)};
$('b-sig').onclick=()=>mueve(1);$('b-ant').onclick=()=>mueve(-1);
$('b-marca').onclick=()=>{const x=ses.items[ses.i];x.m=!x.m;guardaSes();pinta(false);$('b-marca').focus()};
$('mapa').onclick=e=>{const b=e.target.closest('[data-i]');if(b){ses.i=+b.dataset.i;guardaSes();pinta()}};
$('b-entrega').onclick=()=>{const v=ses.items.filter(x=>x.r===null).length;pide('¿Entregar el examen?',v?`Te ${v==1?'queda 1 pregunta':`quedan ${v} preguntas`} sin responder. ${v==1?'Contará':'Contarán'} como fallo.`:'Has respondido todas las preguntas.','Entregar',()=>entrega(false))};
$('b-salir').onclick=()=>{if(ses.tipo=='prac'){finPrac();return}pide('¿Abandonar el simulacro?','Se descartan las respuestas y no quedará en tu historial.','Abandonar',()=>{ses=null;guardaSes();ir('inicio')})};
$('r-1').onclick=()=>otraVez?.();
$('b-borrar').onclick=()=>pide('¿Borrar todo el progreso?','Se eliminan las preguntas dominadas, los fallos en repaso y los simulacros. No se puede deshacer.','Borrar',()=>{P=limpia({reset:Date.now()});guarda();inicio()});
addEventListener('keydown',e=>{if($('v-preg').hidden||!ses||$('dlg').open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),i='abcd'.indexOf(k)>=0&&k.length==1?'abcd'.indexOf(k):'1234'.indexOf(k)>=0&&k.length==1?'1234'.indexOf(k):-1;
  if(i>=0){e.preventDefault();responde(i)}else if(k=='arrowright'&&!$('b-sig').hidden&&!$('b-sig').disabled)mueve(1);else if(k=='arrowleft'&&ses.tipo=='sim')mueve(-1)});

// ── Arranque: retoma lo que quedó a medias ──
const valida=s=>s&&Array.isArray(s.items)&&s.items.length&&s.items.every(x=>POR.has(x.id)&&Array.isArray(x.ops))&&s.i<s.items.length;
if(valida(ses)){if(ses.tipo=='sim'&&ses.fin<=Date.now())entrega(true);else pinta(false)}else{ses=null;ir('inicio')}

// Publicada en claude.ai, sincroniza el progreso entre dispositivos. En el archivo suelto no hace nada.
(async()=>{try{const u=window.claude?.use;if(!u)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  const doc=db.doc(`data/users/${id}/progreso`),s=await doc.get();if(s.metadata?.fromCache&&!s.exists)return;
  P=junta(P,s.exists?s.data():null);nube=doc;guarda();$('guardado').textContent='Tu progreso se guarda en tu cuenta y lo ves en todos tus dispositivos.';if(!$('v-inicio').hidden)inicio()}catch{}})();
window.__app={BANCO,saca,junta,limpia};
}
