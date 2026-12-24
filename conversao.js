(() => {
 const key='medicao-ads-v1';
 const panel=document.getElementById('escolha-ads');
 let active=false;
 function load(){
   if(active)return;
   active=true;
   window.dataLayer=window.dataLayer||[];
   function tag(){window.dataLayer.push(arguments)}
   tag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
   tag('js', new Date());
   tag('config','AW-18649181895',{allow_ad_personalization_signals:false});
   const script=document.createElement('script');
   script.async=true;
   script.src='https://www.googletagmanager.com/gtag/js?id=AW-18649181895';
   document.head.append(script);
   document.addEventListener('click',e=>{
     if(active && e.target.closest('a[href^="https://wa.me/"]'))
       tag('event','conversion',{send_to:'AW-18649181895/SVUrCMfgj9QdEMfdz7xF'});
   },true);
 }
 function choose(ok){
   panel.hidden=true;
   try{localStorage.setItem(key,ok?'sim':'nao')}catch{}
   if(ok) load();
   else if(active){
     active=false;
     window['ga-disable-AW-18649181895']=true;
     location.reload();
   }
 }
 document.getElementById("ler-politica").onclick=()=>document.getElementById("abrir-priv").click();
 document.getElementById('medir').onclick=()=>choose(true);
 document.getElementById('recusar').onclick=()=>choose(false);
 document.getElementById('preferencias').onclick=()=>{panel.hidden=false};
 let prior;
 try{prior=localStorage.getItem(key)}catch{}
 panel.hidden=!!prior;
 if(prior==='sim')load();
})();
