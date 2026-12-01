window.TIENDA = (() => {
 let saldo=0,fuerza=0,duracion=0,explosiones=0,bombas=0,lento=0,abierta=false,api;
 const estilo=document.createElement('style');estilo.textContent=`
 #tiendaOverlay{position:fixed;inset:0;background:#101827ee;z-index:40;display:none;align-items:center;justify-content:center;color:white;font:16px system-ui;overflow:auto}
 #tiendaPanel{background:#243349;padding:22px;border:2px solid #ffd166;border-radius:16px;width:min(90vw,540px);max-height:85dvh;overflow:auto}
 #tiendaPanel button,#consumibles button{min-height:44px;padding:10px;border:0;border-radius:8px;cursor:pointer;margin:4px;background:#ffd166;color:#172131}
 #tiendaPanel button:disabled,#consumibles button:disabled{opacity:.45;cursor:default}
 #consumibles{position:fixed;bottom:calc(90px + env(safe-area-inset-bottom));right:8px;z-index:10;display:flex;flex-direction:column;font:13px system-ui}
 `;document.head.appendChild(estilo);
 const overlay=document.createElement('div');overlay.id='tiendaOverlay';overlay.innerHTML='<section id="tiendaPanel"></section>';document.body.appendChild(overlay);
 const barra=document.createElement('div');barra.id='consumibles';document.body.appendChild(barra);
 function precios(){return {explosion:150,bomba:70,fuerza:100*(fuerza+1),duracion:90*(duracion+1)};}
 function reset(){saldo=0;fuerza=0;duracion=0;explosiones=0;bombas=0;lento=0;abierta=false;overlay.style.display='none';dibujar();}
 function comprar(id){if(!abierta)return;const p=precios()[id];if(saldo<p)return;saldo-=p;
 if(id==='explosion')explosiones++;if(id==='bomba')bombas++;if(id==='fuerza')fuerza++;if(id==='duracion')duracion++;dibujar();api.cambio();}
 function dibujar(){
 const p=precios();
 document.getElementById('tiendaPanel').innerHTML=`<h2>Etapa completada</h2><p>Saldo: ${saldo} · Fuerza nivel ${fuerza} · Duración nivel ${duracion}</p><p>Conservas tus mejoras y el poder del Titán al continuar.</p>`+
 [['explosion','Explosión: una carga (jefe: −1 vida)'],['bomba',`Bomba de tiempo: una carga (${5+2*duracion} s)`],['fuerza',`Fuerza: +15% por nivel (actual +${15*fuerza}%)`],['duracion','Mejorar duración: +2 s por nivel']].map(([id,t])=>`<div><button data-compra="${id}" ${saldo<p[id]?'disabled':''}>${t} — ${p[id]} puntos</button></div>`).join('')+'<hr><button data-siguiente>Siguiente etapa</button>';
 barra.innerHTML=`<button data-uso="explosion">Explosión ×${explosiones}</button><button data-uso="bomba">Tiempo ×${bombas}${lento>0?' · '+Math.ceil(lento)+' s':''}</button>`;
 barra.querySelectorAll('button').forEach(b=>b.disabled=abierta||!api||!api.activo()||(b.dataset.uso==='explosion'?explosiones<1:bombas<1));
 }
 overlay.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.compra)comprar(b.dataset.compra);if(b.hasAttribute('data-siguiente')){abierta=false;overlay.style.display='none';api.continuar();dibujar();}});
 barra.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api.activo()||abierta)return;
 if(b.dataset.uso==='explosion'&&explosiones>0){explosiones--;api.explotar();}
 if(b.dataset.uso==='bomba'&&bombas>0){bombas--;lento+=5+2*duracion;}dibujar();});
 return {iniciar(a){api=a;reset();},reset,ganar(n){saldo+=n;dibujar();},abrir(){abierta=true;overlay.style.display='flex';dibujar();},actualizar(dt){lento=Math.max(0,lento-dt);dibujarBarra();},get saldo(){return saldo;},factorFuerza:()=>1+.15*fuerza,factorTiempo:()=>lento>0?.15:1};
 function dibujarBarra(){barra.querySelectorAll('button').forEach(b=>{b.disabled=abierta||!api||!api.activo()||(b.dataset.uso==='explosion'?explosiones<1:bombas<1);if(b.dataset.uso==='bomba')b.textContent=`Tiempo ×${bombas}${lento>0?' · '+Math.ceil(lento)+' s':''}`;});}
})();
