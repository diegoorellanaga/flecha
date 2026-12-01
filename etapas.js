window.ETAPAS = (() => {
 let numero, emitidos, jefeEmitido, jefeMuerto, fase;
 function reset(){numero=1; iniciar();}
 function iniciar(){emitidos=0;jefeEmitido=false;jefeMuerto=false;fase='oleada';}
 function siguiente(){numero++;iniciar();}
 function actualizar(vivos){
   if(fase==='oleada' && emitidos>=objetivo()){fase='jefe';jefeEmitido=true;return 'jefe';}
   if(fase==='jefe' && jefeMuerto && vivos===0){fase='tienda';return 'tienda';}
   return null;
 }
 function objetivo(){return 12+(numero-1)*4;}
 reset();
 return {reset,siguiente,actualizar,objetivo,emitir(){emitidos++;},derrotarJefe(){jefeMuerto=true;},
 get numero(){return numero;},get emitidos(){return emitidos;},get fase(){return fase;}};
})();
