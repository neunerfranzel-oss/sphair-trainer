// Gemeinsames Trainingsprotokoll und Level-System für alle Module.
// Speichert nur lokal im Browser (localStorage).
(function(){
  const LOG='sphair-log', LV='sphair-lvl-';
  function all(){try{return JSON.parse(localStorage.getItem(LOG)||'[]')}catch(e){return[]}}
  function add(mod,entry){
    const a=all();a.push(Object.assign({m:mod,d:Date.now()},entry));
    try{localStorage.setItem(LOG,JSON.stringify(a.slice(-2000)))}catch(e){}
  }
  function of(mod){return all().filter(x=>x.m===mod)}
  function level(mod,def){const v=parseInt(localStorage.getItem(LV+mod),10);return isFinite(v)?v:(def||1)}
  function setLevel(mod,v){try{localStorage.setItem(LV+mod,String(v))}catch(e){}}
  // Automatischer Levelwechsel: ab 85 % eine Stufe hoch, unter 55 % eine zurück.
  function adapt(mod,pct,max,up,down){
    up=up||85;down=down||55;const cur=level(mod);let nv=cur,txt='';
    if(pct>=up&&cur<max){nv=cur+1;txt='Stark! Nächstes Mal Level '+nv+'.'}
    else if(pct<down&&cur>1){nv=cur-1;txt='Zu schwer: nächstes Mal wieder Level '+nv+'.'}
    else if(pct>=up)txt='Höchstes Level gemeistert.';
    else txt='Auf Level '+cur+' weiter üben (ab '+up+' % geht es eine Stufe hoch).';
    setLevel(mod,nv);return{level:nv,text:txt};
  }
  window.SphairLog={all,add,of,level,setLevel,adapt};
})();
