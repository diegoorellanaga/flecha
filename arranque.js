// Arranque secuencial: el body ya existe antes de crear la tienda.
(async () => {
  const mensaje = document.getElementById('info');
  function cargar(src) {
    return new Promise((resolve,reject) => {
      const script=document.createElement('script');
      script.src=src; script.onload=resolve;
      script.onerror=()=>{script.remove();reject(new Error('No se pudo cargar '+src));};
      document.body.appendChild(script);
    });
  }
  async function biblioteca(local,cdn,global) {
    if(window[global])return;
    try{await cargar(local);}catch(error){await cargar(cdn);}
    if(!window[global])throw new Error('No se inició '+global);
  }
  try {
    await biblioteca('babylon.js','https://cdn.jsdelivr.net/npm/babylonjs@7.54.3/babylon.js','BABYLON');
    await biblioteca('HavokPhysics_umd.js','https://cdn.jsdelivr.net/npm/@babylonjs/havok@1.3.10/lib/umd/HavokPhysics_umd.js','HavokPhysics');
    for(const src of ['assets.js','poderes.js','sonido.js','etapas.js','tienda.js','gameover.js','juego.js'])await cargar(src);
  } catch(error) {
    console.error(error);
    mensaje.textContent=error.message+' — comprueba que todos los archivos estén en la misma carpeta.';
  }
})();
