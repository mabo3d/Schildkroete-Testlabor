/* Startup diagnostics for unsupported JS/blocked assets; no network and no personal data. */
(function(){'use strict';function show(m){var p=document.getElementById('progress');if(p)p.textContent='Start-/Skriptfehler: '+String(m).slice(0,300)+' · Keine Laufzeitfreigabe.';var peer=document.getElementById('peer-status');if(peer)peer.textContent=p?p.textContent:'Startfehler.';}
 window.addEventListener('error',function(e){if(!window.SKLabBootReady)show(e.message||'Ressource oder Syntax nicht verfügbar');},true);
 window.addEventListener('unhandledrejection',function(e){if(!window.SKLabBootReady)show(e.reason&&e.reason.message||'Initialisierung fehlgeschlagen');});
 window.addEventListener('load',function(){setTimeout(function(){if(!window.SKLabBootReady)show('Labor nicht initialisiert; Module oder Browser-APIs fehlen');},2000);});
})();

/* UI.3: local viewport diagnostics and bounded rotation reconciliation. */
(function(){
 'use strict';
 var root=document.documentElement, timers=[], frame=0, lastWidth=0;
 function sync(){
  frame=0;
  var vv=window.visualViewport;
  var scale=vv&&vv.scale>0?vv.scale:1;
  var visual=vv?vv.width:0;
  var width=visual>0?Math.round(visual*scale):Math.round(window.innerWidth||root.clientWidth);
  if(width>0&&width!==lastWidth){
   root.style.setProperty('--lab-viewport-width',width+'px');
   lastWidth=width;
  }
  var out=document.getElementById('viewport-diagnostics');
  if(out){
   var main=document.querySelector('main');
   var box=main?Math.round(main.getBoundingClientRect().width):0;
   var msg='UI.3 | Fenster '+window.innerWidth+' | Layout '+root.clientWidth+' | Sichtbar '+Math.round(visual||width)+' | Zoom '+scale.toFixed(2)+' | Inhalt '+box+' | Scrollbreite '+root.scrollWidth+' px';
   if(out.textContent!==msg)out.textContent=msg;
  }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(sync);}
 function settle(){
  timers.forEach(clearTimeout);
  timers=[60,180,400,800,1400].map(function(ms){return setTimeout(queue,ms);});
  queue();
 }
 window.addEventListener('resize',queue,{passive:true});
 window.addEventListener('orientationchange',settle,{passive:true});
 window.addEventListener('pageshow',settle);
 if(window.screen&&screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',settle);
 if(window.visualViewport)window.visualViewport.addEventListener('resize',queue,{passive:true});
 document.addEventListener('visibilitychange',function(){if(!document.hidden)settle();});
 settle();
})();
