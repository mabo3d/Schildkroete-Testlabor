/* Startup diagnostics for unsupported JS/blocked assets; no network and no personal data. */
(function(){'use strict';function show(m){var p=document.getElementById('progress');if(p)p.textContent='Start-/Skriptfehler: '+String(m).slice(0,300)+' · Keine Laufzeitfreigabe.';var peer=document.getElementById('peer-status');if(peer)peer.textContent=p?p.textContent:'Startfehler.';}
 window.addEventListener('error',function(e){if(!window.SKLabBootReady)show(e.message||'Ressource oder Syntax nicht verfügbar');},true);
 window.addEventListener('unhandledrejection',function(e){if(!window.SKLabBootReady)show(e.reason&&e.reason.message||'Initialisierung fehlgeschlagen');});
 window.addEventListener('load',function(){setTimeout(function(){if(!window.SKLabBootReady)show('Labor nicht initialisiert; Module oder Browser-APIs fehlen');},2000);});
})();
