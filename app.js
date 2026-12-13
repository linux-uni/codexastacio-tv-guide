"use strict";
const app=document.getElementById("app");
const CFG={url:"https://dzlkpulknbpxibcvdhom.supabase.co",key:"sb_publishable_v4v_GxlTHZNqSYqO-Ij7bQ_IPPFU7sk",admin:"pecristoastacio@gmail.com"};
const channels=[
{n:"140",name:"ESPN",sat:"119°W",fmt:"HD",sports:["NFL","NBA","MLB","NHL","Fútbol","Tenis"]},
{n:"150",name:"FS1",sat:"110°W",fmt:"HD",sports:["NFL","MLB","Fútbol","UFC/MMA"]},
{n:"152",name:"MLB Network",sat:"119°W",fmt:"HD",sports:["MLB"]},
{n:"154",name:"NFL Network",sat:"119°W",fmt:"HD",sports:["NFL"]},
{n:"156",name:"NBA TV",sat:"110°W",fmt:"HD",sports:["NBA"]},
{n:"400",name:"Tennis Channel",sat:"110°W",fmt:"HD",sports:["Tenis"]},
{n:"404",name:"SEC Network",sat:"119°W",fmt:"HD",sports:["NFL","NCAA"]}
];
const providers=[{name:"DISH",tag:"110°W / 119°W",sports:"NFL NBA MLB NHL Fútbol Tenis NCAA"},{name:"Disney+",tag:"Streaming",sports:"ESPN deportes fútbol hockey tenis"},{name:"DAZN",tag:"Streaming",sports:"Boxeo NFL fútbol MMA CFL Grey Cup"},{name:"Netflix",tag:"Streaming",sports:"Eventos deportivos especiales"},{name:"Paramount+",tag:"Streaming",sports:"Fútbol UEFA deportes CBS"}];
const events=[
{sport:"NFL",title:"NFL • Próximos partidos",network:"NFL Network",channel:"154",status:"PROGRAMACIÓN"},
{sport:"NBA",title:"NBA • Próximos partidos",network:"NBA TV",channel:"156",status:"PROGRAMACIÓN"},
{sport:"MLB",title:"MLB • Próximos partidos",network:"MLB Network",channel:"152",status:"PROGRAMACIÓN"},
{sport:"Fútbol",title:"Fútbol • Agenda deportiva",network:"FS1 / ESPN",channel:"150 / 140",status:"PROGRAMACIÓN"},
{sport:"Tenis",title:"Tenis • Agenda de torneos",network:"Tennis Channel",channel:"400",status:"PROGRAMACIÓN"},
{sport:"UFC/MMA",title:"UFC/MMA • Próximos eventos",network:"FS1 / Sports",channel:"Consultar listing",status:"PROGRAMACIÓN"},
{sport:"NHL",title:"NHL • Próximos partidos",network:"ESPN",channel:"140",status:"PROGRAMACIÓN"}
];
const APP_LANGUAGE_KEY="cx-tv-language-v1";
const COMBAT_CATEGORY="Boxeo / UFC-MMA";
function detectDeviceLanguage(){
 try{const saved=localStorage.getItem(APP_LANGUAGE_KEY);if(saved==="en"||saved==="es")return saved}catch{}
 const langs=[...(navigator.languages||[]),navigator.language||""].map(x=>String(x).toLowerCase());
 for(const lang of langs){if(lang.startsWith("en"))return "en";if(lang.startsWith("es"))return "es"}
 return "es";
}
const ENGLISH_COPY=[
 ["Todo el deporte.","All sports."],["Una sola guía.","One guide."],["Evento deportivo","Sports event"],["No hay próximos eventos confirmados","No upcoming events confirmed"],["Sin evento confirmado","No confirmed event"],["No hay eventos disponibles","No events available"],["Actualiza la agenda y vuelve a intentarlo.","Refresh the schedule and try again."],["Este partido no tiene hora de inicio disponible.","This game has no start time available."],["Prueba otro período o cambia los filtros.","Try another date range or adjust the filters."],
 ["Programación deportiva","Sports schedule"],["programación deportiva","sports schedule"],
 ["Partidos de la categoría seleccionada. Se actualizan automáticamente cada 5 minutos.","Events for the selected category. Updates automatically every 5 minutes."],
 ["Partidos y avisos de tus favoritos","Your favorite teams and alerts"],["Partidos y eventos","Matches and events"],
 ["Agrega equipos favoritos desde los botones ☆ de cada partido.","Add favorite teams using the ☆ buttons on each game."],
 ["Desactiva “Solo favoritos” o sigue equipos desde sus partidos.","Turn off “Favorites only” or follow teams from their games."],
 ["No hay partidos que coincidan con estos filtros.","No games match these filters."],["Prueba otro período o cambia los filtros.","Try another date range or adjust the filters."],
 ["Fuente no disponible. Consulta el calendario oficial.","Source unavailable. Check the official schedule."],
 ["No fue posible cargar la programación en este momento.","The schedule could not be loaded right now."],
 ["Cargando agenda deportiva…","Loading sports schedule…"],["Actualizando feeds…","Updating feeds…"],["Actualizado","Updated"],["Sin conexión al feed","Feed unavailable offline"],
 ["Busca equipo, deporte, liga, canal o plataforma…","Search teams, sports, leagues, channels, or platforms…"],
 ["Buscar partido, liga o deporte…","Search games, leagues, or sports…"],["Busca canales, deportes y plataformas","Find channels, sports, and streaming platforms"],
 ["Encuentra tus deportes","Find your sports"],["Plataformas digitales","Streaming platforms"],["Canales destacados","Featured channels"],
 ["Ahora y próximos deportes","Live and upcoming sports"],["Próximos eventos deportivos","Upcoming sports events"],["Próximos eventos","Upcoming events"],
 ["Próximos partidos","Upcoming games"],["Próximos 7 días","Next 7 days"],["Próximos 30 días","Next 30 days"],
 ["Hoy","Today"],["Mañana","Tomorrow"],["Todos","All"],["Próximos","Upcoming"],
 ["Programación","Schedule"],["Inicio","Home"],["Agenda","Schedule"],["Canales","Channels"],["Ligas","Leagues"],["Favoritos","Favorites"],
 ["Instalar app","Install app"],["Instalar","Install"],["Mi cuenta","My account"],["Mi perfil","My profile"],["Cerrar sesión","Sign out"],
 ["Bienvenido","Welcome"],["Inicia sesión para continuar","Sign in to continue"],["Usuario o correo","Username or email"],
 ["Contraseña","Password"],["Mostrar contraseña","Show password"],["Recordar mi usuario en este dispositivo","Remember my username on this device"],["Si el navegador te ofrece guardar la contraseña, puedes aceptarlo. La aplicación no guarda contraseñas.","If the browser offers to save your password, you can allow it. The app does not store passwords."],["¿Problemas para entrar? Recuperar acceso","Trouble signing in? Recover access"],["Entrar","Sign in"],["¿Olvidaste tu contraseña?","Forgot your password?"],
 ["No se pudo cargar el servicio de acceso.","Could not load the sign-in service."],
 ["No se pudo conectar el servicio de acceso. Recarga e intenta nuevamente.","Could not connect to sign-in. Reload and try again."],
 ["El navegador todavía no ofrece el botón directo.","Your browser does not offer one-tap installation yet."],
 ["Instalar TV Listing App","Install TV Listing App"],["TV Listing App en tu dispositivo","TV Listing App on your device"],
 ["Detectamos:","Detected:"],["App instalada","App installed"],["Añadir al iPhone o iPad","Add to iPhone or iPad"],
 ["Instalar en Android","Install on Android"],["Instalar en computadora","Install on desktop"],
 ["Si aparece el botón de instalación, tócalo y confirma.","If the install button appears, tap it and confirm."],
 ["Abre esta página en","Open this page in"],["Toca","Tap"],["Compartir","Share"],
 ["Añadir a pantalla de inicio","Add to Home Screen"],["Selecciona","Select"],["y luego toca","then tap"],
 ["Puedes instalarla después desde esta pestaña.","You can install it later from this tab."],
 ["PRÓXIMO","UPCOMING"],["EN VIVO","LIVE"],["FINALIZADO","FINAL"],["PROGRAMACIÓN","SCHEDULE"],
 ["Por confirmar","To be confirmed"],["Estado por actualizar","Status pending update"],["Transmisión confirmada","Broadcast confirmed"],
 ["La fuente no informa la transmisión","Broadcast information unavailable"],["Dónde verlo / streaming:","Where to watch / streaming:"],
 ["Dónde verlo:","Where to watch:"],["Plataforma de streaming pendiente de confirmar","Streaming platform to be confirmed"],
 ["Consultar guía oficial","Check official guide"],["Hora por confirmar · RD","Time to be confirmed · DR"],["Hora por confirmar","Time to be confirmed"],
 ["Recordarme · 5 min antes","Remind me · 5 min before"],["Aviso activo","Reminder active"],["Compartir por WhatsApp","Share on WhatsApp"],
 ["Solo favoritos","Favorites only"],["Avisarme al confirmar","Notify me when confirmed"],["Avisos de transmisión activos","Broadcast alerts on"],
 ["Liga","League"],["Equipo","Team"],["Plataforma","Platform"],["Fútbol americano","American football"],["Baloncesto","Basketball"],
 ["Béisbol","Baseball"],["Hockey","Hockey"],["Fútbol","Soccer"],["Tenis","Tennis"],["Boxeo","Boxing"],["Fórmula 1","Formula 1"],
 ["No encontramos coincidencias.","No matches found."],["Escribe al menos 2 caracteres.","Enter at least 2 characters."],
 ["Puedes buscar equipos, deportes, ligas, canales, números o plataformas.","Search teams, sports, leagues, channels, numbers, or platforms."],
 ["Prueba con el equipo, una abreviatura, el canal o la plataforma.","Try a team, abbreviation, channel, or platform."],
 ["Partidos y eventos","Games and events"],["Canales DISH","DISH channels"],["Plataformas y señales","Platforms and networks"],["Deportes y ligas","Sports and leagues"],
 ["Cuenta","Account"],["Cancelar","Cancel"],["Guardar","Save"],["Eventos deportivos especiales","Special sports events"],
 ["La tarjeta se actualizará cuando haya un evento anunciado.","This card will update when an event is announced."],
 ["Programación por actualizar","Schedule to be updated"]
 ,["AGENDA DEL DÍA","TODAY’S SCHEDULE"],["Eventos deportivos de hoy","Today’s sports events"],["Boxeo · UFC · MMA · BKFC/BKB · MLB · NFL · NHL · Fórmula 1 · Champions League y soccer destacado","Boxing · UFC/MMA · MLB · NFL · NHL · Formula 1 · Champions League and top soccer"],["Cargando eventos deportivos…","Loading sports events…"],["Sin eventos activos ahora","No active events right now"],["La agenda se actualiza automáticamente. Los eventos finalizados se retiran.","The schedule updates automatically. Finished events are removed."],["Sin eventos activos","No active events"],["eventos","events"],["Horario por confirmar","Time to be confirmed"]
 , ["Boxeo / UFC-MMA","Boxing / UFC-MMA"], ["Boxeo profesional y artes marciales mixtas","Boxing and mixed martial arts"],
 ["Centro de ajustes","Settings Center"],["GESTIONA TU CUENTA Y TUS PREFERENCIAS","MANAGE YOUR ACCOUNT AND PREFERENCES"],
 ["Ajustes","Settings"],
 ["CUENTA Y ACCESO","ACCOUNT AND ACCESS"],["DATOS PERSONALES","PERSONAL DETAILS"],["SEGURIDAD Y ACCESO","SECURITY AND ACCESS"],
 ["Actualiza la información de tu perfil y mantén tu cuenta al día.","Update your profile information and keep your account current."],
 ["Administra tu acceso y tus preferencias desde un solo lugar.","Manage your access and preferences in one place."],
 ["Nombre completo","Full name"],["Nombre de usuario","Username"],["Correo electrónico","Email address"],["Teléfono","Phone"],
 ["Administrador","Administrator"],["Contable","Accountant"],["Estado de la cuenta","Account status"],
 ["Búsqueda permitida","Search allowed"],["Búsqueda restringida","Search restricted"],
 ["Protege el acceso a tu cuenta actualizando tu contraseña.","Protect your account by updating your password."],
 ["Cerrar sesión en este dispositivo","Sign out on this device"],["Volver a la guía","Back to guide"],
 ["Guardar cambios","Save changes"],["Datos personales","Personal details"],["Activa","Active"],["Restringida","Restricted"],
 ["PERFIL","PROFILE"],["MI PERFIL","MY PROFILE"],["ESTADO DE LA CUENTA","ACCOUNT STATUS"],
 ["ESTADO","STATUS"],["SEGURIDAD","SECURITY"],["Seguridad y acceso","Security and access"],
 ["CUENTA PERSONAL","PERSONAL ACCOUNT"],["ADMIN","ADMIN"],["Usuario","User"]
].sort((a,b)=>b[0].length-a[0].length);
function translateCopy(value){
 if(state.language!=="en"||!value)return value;
 let output=value;
 for(const [source,target] of ENGLISH_COPY)output=output.split(source).join(target);
 return output;
}
function translateInterface(root){
 if(!root||state.language!=="en")return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  if(node.parentElement?.closest("script,style,textarea"))continue;
  const next=translateCopy(node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;
 }
 const elements=[root,...root.querySelectorAll("*")];
 for(const el of elements)for(const attr of ["placeholder","title","aria-label"]){
  if(el.hasAttribute?.(attr)){const value=el.getAttribute(attr),next=translateCopy(value);if(next!==value)el.setAttribute(attr,next)}
 }
}
function languageToggleButton(){
 const label=state.language==="en"?"Change language":"Cambiar idioma";
 return '<button type="button" id="languageToggle" class="btn language-toggle" aria-label="'+label+'" title="'+label+'" onclick="toggleAppLanguage()"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg></button>';
}
function toggleAppLanguage(){
 state.language=state.language==="en"?"es":"en";
 try{localStorage.setItem(APP_LANGUAGE_KEY,state.language)}catch{}
 if(currentUser)dashboard();else login();
}
let localeObserver=null;
function observeInterfaceLanguage(){
 document.documentElement.lang=state.language;
 if(localeObserver||!app||typeof MutationObserver==="undefined")return;
 localeObserver=new MutationObserver(records=>{
  if(state.language!=="en")return;
  for(const record of records){
   if(record.type==="characterData")translateInterface(record.target.parentElement);
   for(const node of record.addedNodes||[])if(node.nodeType===1)translateInterface(node);else if(node.nodeType===3)translateInterface(node.parentElement);
  }
 });
 localeObserver.observe(app,{childList:true,subtree:true,characterData:true});
}
let combatFilter="Todos";
let sb=null,currentUser=null,currentProfile=null,scheduleEvents=[],scheduleRange="today",channelFilter="Todos",sliderTimer=null,sliderEvents=[],slideIndex=0,scheduleRefreshTimer=null,scheduleRefreshBound=false,scheduleRequestId=0,sliderRefreshTimer=null,sliderVisibilityBound=false,sliderLastRefresh=0,sliderLoadedDay="",sliderLoading=false,reminderEventIndex=new Map(),reminderInteractionsBound=false,reminderTicker=null,deferredInstallPrompt=null,scheduleFilters={league:"",team:"",platform:"",favoritesOnly:false},favoriteInteractionsBound=false,state={view:"home",sport:"Todos",language:detectDeviceLanguage()};
const OFFICIAL_SCHEDULES={
 UCL:"https://www.uefa.com/uefachampionsleague/fixtures-results/",
 NFL:"https://www.nfl.com/schedules/",
 NHL:"https://www.nhl.com/schedule",
 MLB:"https://www.mlb.com/schedule",
 NBA:"https://www.nba.com/schedule",
 BOXEO:"https://www.espn.com/boxing/story/_/id/12508267/boxing-fight-schedule",
 UFC:"https://www.ufc.com/events",
 BKFC:"https://www.bkfc.com/events",
 BKB:"https://bkbbareknuckle.com/schedule/",
 CFL:"https://www.cfl.ca/schedule/"
};
function officialScheduleLink(e){const k=leagueKey(e);return e?._sourceUrl||OFFICIAL_SCHEDULES[k]||""}
function combatCategory(e){
 const value=String([e?.strSport,e?.sport,e?.strLeague,e?.title,e?.strEvent].filter(Boolean).join(" ")).toLowerCase();
 if(/\bbkfc\b|\bbkb\b|bare[\s-]*knuckle|boxeo\s*bk/.test(value))return "BARE KNUCKLE";
 if(/\bufc\b|ultimate fighting/.test(value))return "UFC";
 if(/\bmma\b|mixed martial|\bpfl\b|bellator|\brizin\b|one championship/.test(value))return "MMA";
 if(/boxing|boxeo|professional boxing/.test(value))return "BOXEO";
 return "";
}
function combatEventKey(e){
 const norm=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
 const names=[e?.strHomeTeam,e?.strAwayTeam].filter(Boolean).map(norm).sort();
 return String(e?.dateEvent||"").slice(0,10)+"|"+(combatCategory(e)==="BARE KNUCKLE"?"BARE KNUCKLE":combatCategory(e))+"|"+(names.length===2?names.join("|"):norm(e?.strEvent));
}
function leagueKey(e){const s=String(e?.strSport||e?.sport||"").toLowerCase(),l=String(e?.strLeague||e?.title||"").toLowerCase();if(isChampionsLeague(e))return "UCL";if(/\bcfl\b|grey cup|canadian football league/.test(l)||/canadian football/.test(s))return "CFL";if(l.includes("nfl")||s.includes("american football"))return "NFL";if(l.includes("nhl")||s.includes("ice hockey"))return "NHL";if(l.includes("mlb")||s.includes("baseball"))return "MLB";if(l.includes("nba")||(l.includes("national basketball association")))return "NBA";const combat=combatCategory(e);if(combat==="BARE KNUCKLE")return /\bbkb\b/.test(l)?"BKB":"BKFC";if(combat==="BOXEO")return "BOXEO";if(combat==="UFC")return "UFC";if(combat==="MMA")return "MMA";if(/formula 1|formula one|\bf1\b/.test(l+" "+s))return "F1";if(/tennis|\batp\b|\bwta\b/.test(l+" "+s))return "TENIS";if(/ncaa|college|division 1/.test(l+" "+s))return "NCAA";if(/soccer|fútbol/.test(s)||/premier league|la liga|serie a|bundesliga|uefa/.test(l))return "SOCCER";if(s.includes("basketball"))return "NBA";return ""}

function teamLogo(e,side){return side==="home"?(e.strHomeTeamBadge||e.strHomeTeamLogo||e.strHomeTeamBanner||""):(e.strAwayTeamBadge||e.strAwayTeamLogo||e.strAwayTeamBanner||"")}
function teamName(e,side){return side==="home"?(e.strHomeTeam||"Local"):(e.strAwayTeam||"Visitante")}
function sportArtInfo(e){
 const value=String([e?.strSport,e?.sport,e?.strLeague,e?.title,e?.strEvent].filter(Boolean).join(" ")).toLowerCase();
 if(/badminton/.test(value))return {key:"badminton",label:"BADMINTON",icon:"🏸"};
 if(/american football|\bnfl\b|football league/.test(value))return {key:"football",label:"FÚTBOL AMERICANO",icon:"🏈"};
 if(/ice hockey|\bnhl\b|hockey/.test(value))return {key:"hockey",label:"HOCKEY",icon:"🏒"};
 if(/baseball|\bmlb\b/.test(value))return {key:"baseball",label:"BÉISBOL",icon:"⚾"};
 if(/basketball|\bnba\b/.test(value))return {key:"basketball",label:"BALONCESTO",icon:"🏀"};
 if(/tennis|tenis|\batp\b|\bwta\b/.test(value))return {key:"tennis",label:"TENIS",icon:"🎾"};
 if(combatCategory(e)==="BARE KNUCKLE")return {key:"combat",label:"BARE KNUCKLE",icon:"🥊"};
 if(combatCategory(e))return {key:"combat",label:combatCategory(e)==="BOXEO"?"BOXEO":combatCategory(e)==="UFC"?"UFC":"MMA",icon:"🥊"};
 if(/formula 1|formula one|\bf1\b|motor racing|motorsport|racing/.test(value))return {key:"racing",label:"MOTORSPORT",icon:"🏁"};
 if(/soccer|fútbol|\bucl\b|champions league/.test(value))return {key:"soccer",label:"FÚTBOL",icon:"⚽"};
 if(/volleyball|voleibol/.test(value))return {key:"volleyball",label:"VOLEIBOL",icon:"🏐"};
 if(/rugby/.test(value))return {key:"rugby",label:"RUGBY",icon:"🏉"};
 if(/golf/.test(value))return {key:"golf",label:"GOLF",icon:"⛳"};
 if(/cricket/.test(value))return {key:"cricket",label:"CRICKET",icon:"🏏"};
 if(/swimming|natación|aquatics/.test(value))return {key:"aquatics",label:"NATACIÓN",icon:"🏊"};
 if(/cycling|ciclismo/.test(value))return {key:"cycling",label:"CICLISMO",icon:"🚴"};
 if(/athletics|atletismo/.test(value))return {key:"athletics",label:"ATLETISMO",icon:"🏃"};
 return {key:"sports",label:String(e?.strSport||"DEPORTE").toUpperCase(),icon:"🏆"};
}
function sportArtwork(e,variant="card"){
 const art=sportArtInfo(e),league=String(e?.strLeague||"Evento deportivo");
 return '<div class="sport-art sport-art-'+variant+' art-'+art.key+'" role="img" aria-label="Ilustración de '+esc(art.label.toLowerCase())+'"><span class="sport-art-orb"></span><span class="sport-art-lines"></span><span class="sport-art-icon" aria-hidden="true">'+art.icon+'</span><div class="sport-art-copy"><strong>'+esc(art.label)+'</strong><small>'+esc(league)+'</small></div></div>';
}
const BOXING_FIGHTER_PHOTOS={
 "chris billam-smith":"https://www.ringmagazine.com/_next/image?q=75&url=https%3A%2F%2Fimages.ctfassets.net%2Flg76kxmf55ue%2F5l4ifPqWH99vnm0kCHbqw%2Fdd49599d471170d85f54d4ec2379c3c0%2Fbillam-smith.jpg%3Fw%3D1920%26q%3D80%26fm%3Dwebp&w=3840",
 "cheavon clarke":"https://www.ringmagazine.com/_next/image?q=75&url=https%3A%2F%2Fimages.ctfassets.net%2Flg76kxmf55ue%2F7a1C2hX09AcLyFDfnAVlmx%2Fef6f8ce4c5a0f7cea7f5095ca1a55eb2%2FCheavonClarke.png%3Fw%3D1920%26q%3D80%26fm%3Dwebp&w=3840",
 "alycia baumgardner":"https://images.ctfassets.net/lg76kxmf55ue/1jPaB1eOV15qNcHQYODMsT/966341930edb4265c43590ab67d58822/Alycia-Baumgardner.png?fm=webp&q=80&w=1920",
 "elif nur turhan":"https://images.ctfassets.net/lg76kxmf55ue/34XaSemkteT6rRba3cLfcm/a70aa492e7d51eefda5f7f5faa63e84f/Elif-Nur-Turhan.png?fm=webp&q=80&w=1920",
 "tyson fury":"https://derivates.kicker.de/image/upload/c_crop%2Cx_0%2Cy_181%2Cw_3010%2Ch_1691/w_1000%2Cq_auto/v1/2026/01/04/875ab467-bd04-4eb2-969b-2db1bc1b5ede.jpg",
 "anthony joshua":"https://photo.boxingscene.com/uploads/anthony-joshua7_1680039597.jpg",
 "dmitry bivol":"https://a.espncdn.com/photo/2025/0128/06_dmitry-bivol.png",
 "callum smith":"https://boxrec.com/wiki/images/thumb/8/81/631178.jpeg/500px-631178.jpeg"
};
function boxingFighterPhoto(name){const key=String(name||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9 ]/g,"").trim();return BOXING_FIGHTER_PHOTOS[key]||""}
function boxingPoster(e,compact=false){
 const home=teamName(e,"home"),away=teamName(e,"away"),eventName=String(e?.strEvent||"");
 const words=(home+" "+away+" "+eventName).toLowerCase();
 const officialPosters=[
  {match:/daniel dubois.*fabio wardley|fabio wardley.*daniel dubois/,src:"https://www.theo2.co.uk/assets/img/Run-It-Back-Dubois-vs-Wardley-2-1080x1080-87e9c9cf27.jpg"},
  {match:/emanuel navarrete.*o.?shaquie foster|o.?shaquie foster.*emanuel navarrete/,src:"https://api.toprank.com/storage/uploads/1027/conversions/261024_NavarreteFoster_16x9_ENG-thumb.webp"}
 ];
 const src=officialPosters.find(x=>x.match.test(words))?.src||[e?.strEventThumb,e?.strThumb,e?._poster,e?._image].find(v=>typeof v==="string"&&/^https?:\/\//i.test(v))||"";
 const homePhoto=e?.strHomePlayerThumb||e?.strHomePlayerLogo||e?._homePhoto||teamLogo(e,"home")||boxingFighterPhoto(home);
 const awayPhoto=e?.strAwayPlayerThumb||e?.strAwayPlayerLogo||e?._awayPhoto||teamLogo(e,"away")||boxingFighterPhoto(away);
 const fighterPhoto=(name,image)=>'<div class="mma-fighter-photo'+(image?' has-photo':'')+'"><b>'+esc(name.slice(0,2).toUpperCase())+'</b>'+(image?'<img src="'+esc(image)+'" alt="Foto de '+esc(name)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove();this.parentElement.classList.remove(\'has-photo\')">':'')+'</div>';
 const imageLayer=src?'<img class="boxing-event-poster" src="'+esc(src)+'" alt="Foto del evento '+esc(home)+' vs '+esc(away)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'<div class="mma-fighter-photos boxing-fighter-photos">'+fighterPhoto(home,homePhoto)+fighterPhoto(away,awayPhoto)+'</div>';
 const location=String(e?.strLeague||"Boxeo"),bare=combatCategory(e)==="BARE KNUCKLE";
 return '<div class="boxing-poster '+(bare?"bare-knuckle-poster ":"")+(compact?"compact":"")+(src?" has-image":"")+'" role="img" aria-label="Cartelera '+(bare?"bare knuckle":"de boxeo")+': '+esc(home)+' contra '+esc(away)+'">'+
  imageLayer+
  '<span class="boxing-poster-glow"></span><span class="boxing-poster-label">'+(bare?esc(leagueKey(e))+' · BARE KNUCKLE':'FIGHT NIGHT')+'</span>'+
  '<span class="boxing-poster-match"><b>'+esc(home)+'</b><strong>VS</strong><b>'+esc(away)+'</b></span>'+
  '<span class="boxing-poster-location">'+esc(location)+'</span></div>';
}
function mmaPoster(e,compact=false){
 const home=teamName(e,"home"),away=teamName(e,"away");
 const officialSrc=[e?.strEventThumb,e?.strThumb,e?.strPoster,e?._poster].find(v=>typeof v==="string"&&/^https?:\/\//i.test(v))||"";
 const homePhoto=teamLogo(e,"home"),awayPhoto=teamLogo(e,"away");
 const league=String(e?.strLeague||"UFC · MMA");
 const fighterPhoto=(name,src)=>'<div class="mma-fighter-photo'+(src?' has-photo':'')+'"><b>'+esc(name.slice(0,2).toUpperCase())+'</b>'+(src?'<img src="'+esc(src)+'" alt="Foto de '+esc(name)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove();this.parentElement.classList.remove(\'has-photo\')">':'')+'</div>';
 return '<div class="boxing-poster mma-poster '+(compact?"compact":"")+(officialSrc?" has-image":"")+'" role="img" aria-label="Cartelera UFC/MMA: '+esc(home)+' contra '+esc(away)+'">'+
  (officialSrc?'<img class="mma-event-poster" src="'+esc(officialSrc)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'<div class="mma-fighter-photos">'+fighterPhoto(home,homePhoto)+fighterPhoto(away,awayPhoto)+'</div>')+
  '<span class="boxing-poster-glow"></span><span class="boxing-poster-label">'+(combatCategory(e)==="UFC"?"UFC":"MMA")+'</span>'+
  '<span class="boxing-poster-match"><b>'+esc(home)+'</b><strong>VS</strong><b>'+esc(away)+'</b></span>'+
  '<span class="boxing-poster-location">'+esc(league)+'</span></div>';
}
function matchupVisual(e,compact=false){const home=teamLogo(e,"home"),away=teamLogo(e,"away"),hn=teamName(e,"home"),an=teamName(e,"away"),k=leagueKey(e)||e.strSport||"SPORTS";if(["BOXEO","BARE KNUCKLE"].includes(combatCategory(e)))return boxingPoster(e,compact);if(["UFC","MMA"].includes(combatCategory(e)))return mmaPoster(e,compact);if(!home&&!away)return compact?sportArtwork(e,"card"):"";const logo=(src,name)=>src?'<img src="'+esc(src)+'" alt="'+esc(name)+'" loading="lazy" referrerpolicy="no-referrer">':'<span class="team-fallback">'+esc(name.slice(0,2).toUpperCase())+'</span>';return '<div class="matchup-visual '+(compact?"compact":"")+'"><div class="team-side">'+logo(home,hn)+'<b>'+esc(hn)+'</b></div><div class="versus"><small>'+esc(k)+'</small><strong>VS</strong></div><div class="team-side">'+logo(away,an)+'<b>'+esc(an)+'</b></div></div>'}
function feedVisual(e){const type=combatCategory(e);if(type==="UFC"||type==="MMA")return mmaPoster(e,true);if(type==="BOXEO"||type==="BARE KNUCKLE")return boxingPoster(e,true);return sportArtwork(e,"card")}

const esc=v=>String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));

function canView(view){
 if(currentProfile?.role==="admin")return true;
 if(view==="schedule")return currentProfile?.can_view_schedule!==false;
 if(view==="channels")return currentProfile?.can_view_channels!==false;
 if(view==="leagues")return currentProfile?.can_view_leagues!==false;
 if(view==="providers")return currentProfile?.can_view_providers!==false;
 return true;
}
function safeDateTime(value){if(!value)return "Sin fecha";const d=new Date(value);return Number.isNaN(d.getTime())?"Sin fecha":d.toLocaleString()}

async function loadManagedContent(){
 if(!sb||!currentUser)return;
 const oldChannels=[...channels],oldProviders=[...providers];
 const [ch,pr,svc]=await Promise.all([
  sb.from("channels").select("id,channel_number,name,satellite,transponder,format,active").eq("active",true).order("channel_number"),
  sb.from("providers").select("id,code,name,is_base,active").eq("active",true).order("name"),
  sb.from("user_services").select("provider_id,enabled").eq("user_id",currentUser.id)
 ]);
 if(!ch.error&&ch.data?.length){channels.splice(0,channels.length,...ch.data.map(x=>{const old=oldChannels.find(o=>String(o.n)===String(x.channel_number)||o.name===x.name);return {id:x.id,n:x.channel_number,name:x.name,sat:x.satellite||"",fmt:x.format||"HD",sports:old?.sports||["Sports"]}}))}
 if(!pr.error&&pr.data?.length){const enabled=new Set((svc.data||[]).filter(x=>x.enabled).map(x=>String(x.provider_id)));const visible=currentProfile?.role==="admin"?pr.data:pr.data.filter(x=>x.is_base||enabled.has(String(x.id)));providers.splice(0,providers.length,...visible.map(x=>{const old=oldProviders.find(o=>o.name===x.name);return {id:x.id,code:x.code,name:x.name,is_base:x.is_base,tag:old?.tag||(x.is_base?"Base":"Streaming"),sports:old?.sports||"Sports"}}))}
}
function passwordRecovery(){
 app.innerHTML='<main class="wrap"><section class="panel login"><div class="login-hero"><div class="cx-emblem">CX</div><div class="cx-login-title">Nueva contraseña</div><div class="cx-login-sub">CODEXASTACIO</div></div><h2>Restablecer acceso</h2><p class="muted">Crea una nueva contraseña para tu cuenta.</p><form id="recoveryForm"><input id="newPassword" class="input" type="password" minlength="8" autocomplete="new-password" placeholder="Nueva contraseña (mínimo 8 caracteres)" required><br><br><input id="confirmPassword" class="input" type="password" minlength="8" autocomplete="new-password" placeholder="Confirmar contraseña" required><br><br><button class="btn primary" style="width:100%">Guardar contraseña</button></form><div id="recoveryMsg" class="small muted" style="margin-top:12px"></div></section></main>';
 document.getElementById("recoveryForm").onsubmit=async e=>{e.preventDefault();const pw=document.getElementById("newPassword").value,cp=document.getElementById("confirmPassword").value,msg=document.getElementById("recoveryMsg");if(pw!==cp){msg.className="danger small";msg.textContent="Las contraseñas no coinciden.";return}const {error}=await sb.auth.updateUser({password:pw});if(error){msg.className="danger small";msg.textContent=error.message;return}history.replaceState({},document.title,location.pathname);msg.className="ok small";msg.textContent="Contraseña actualizada. Abriendo la guía…";setTimeout(async()=>{const {data}=await sb.auth.getUser();if(data?.user)await openSession(data.user);else login()},700)}
}
function nav(){
 const items=[["home","Inicio"],["schedule","Programación"],["channels","Canales"],["leagues","Ligas"],["favorites","Favoritos"],["install","Instalar app"]].filter(([v])=>v==="home"||v==="install"||canView(v));
 return '<nav class="nav desktop-nav">'+items.map(x=>'<button data-view="'+x[0]+'" class="btn '+(state.view===x[0]?"active":"")+'">'+x[1]+'</button>').join("")+'</nav>'
}

function detectInstallDevice(){
 const ua=navigator.userAgent||"",platform=navigator.userAgentData?.platform||navigator.platform||"";
 const ios=/iPhone|iPad|iPod/i.test(ua)||(/MacIntel/i.test(platform)&&navigator.maxTouchPoints>1);
 const android=/Android/i.test(ua),mobile=ios||android||!!navigator.userAgentData?.mobile;
 const browser=navigator.brave?"Brave":/Edg\//i.test(ua)?"Microsoft Edge":/SamsungBrowser/i.test(ua)?"Samsung Internet":/Brave/i.test(ua)?"Brave":/CriOS|Chrome\//i.test(ua)?"Chrome":/FxiOS|Firefox\//i.test(ua)?"Firefox":/Safari/i.test(ua)?"Safari":"Navegador web";
 let installed=false;try{installed=matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===true}catch{}
 return {ios,android,mobile,installed,browser,device:ios?(/iPad/i.test(ua)||(/MacIntel/i.test(platform)&&navigator.maxTouchPoints>1)?"iPad":"iPhone"):android?"Android":mobile?"Dispositivo móvil":"Computadora"};
}
function installPanel(){
 const d=detectInstallDevice();
 const status=d.installed?'<div class="install-status installed">✓ TV Listing App ya está instalada en este dispositivo.</div>':deferredInstallPrompt?'<button id="installAppButton" class="btn primary install-cta">⬇ Instalar TV Listing App</button>':'';
 let steps;
 if(d.installed)steps='<p>Abre la app desde el ícono de TV Listing en la pantalla de inicio o en el menú de aplicaciones.</p>';
 else if(d.ios)steps='<ol><li>Abre esta página en <strong>Safari</strong> si todavía estás en otro navegador o dentro de otra app.</li><li>Toca <strong>Compartir</strong> (□↑) en el menú del navegador.</li><li>Selecciona <strong>Añadir a pantalla de inicio</strong> y luego toca <strong>Añadir</strong>.</li></ol>';
 else if(d.android)steps='<ol><li>Si aparece el botón de instalación, tócalo y confirma.</li><li>Si no aparece, abre el menú <strong>⋮</strong> del navegador y elige <strong>Instalar aplicación</strong> o <strong>Añadir a pantalla de inicio</strong>.</li></ol>';
 else if(!d.mobile)steps='<ol><li>Usa el botón de instalación si está disponible.</li><li>También puedes abrir el menú de Chrome o Edge y elegir <strong>Instalar TV Listing App</strong>.</li></ol>';
 else steps='<ol><li>Abre el menú de tu navegador.</li><li>Selecciona <strong>Instalar aplicación</strong> o <strong>Añadir a pantalla de inicio</strong>.</li></ol>';
 const note=!d.installed&&!deferredInstallPrompt?'<p class="small muted install-note">El navegador todavía no ofrece el botón directo. Usa los pasos indicados; la opción puede aparecer después de abrir la página en el navegador completo.</p>':"";
 return '<div class="install-page"><div class="install-hero"><span class="install-icon">CX</span><div><span class="badge">INSTALACIÓN PARA TU EQUIPO</span><h2>TV Listing App en tu dispositivo</h2><p class="muted">Detectamos: <strong>'+esc(d.device)+' · '+esc(d.browser)+'</strong></p></div></div><article class="card install-card"><h3>'+(d.installed?"App instalada":d.ios?"Añadir al iPhone o iPad":d.android?"Instalar en Android":"Instalar en computadora")+'</h3>'+status+'<div class="install-steps">'+steps+'</div>'+note+'</article><article class="install-benefits"><strong>Acceso directo a tu guía deportiva</strong><p class="small muted">Al instalarla, TV Listing se abre desde tu pantalla de inicio o menú de aplicaciones como una app.</p></article></div>';
}
async function installTvListingApp(){
 if(!deferredInstallPrompt)return;
 const prompt=deferredInstallPrompt;deferredInstallPrompt=null;
 try{await prompt.prompt();const choice=await prompt.userChoice;showReminderToast(choice?.outcome==="accepted"?"Instalación iniciada.":"Puedes instalarla después desde esta pestaña.");if(choice?.outcome==="accepted")setTimeout(()=>{if(state.view==="install")dashboard()},700)}
 catch(e){showReminderToast("No se pudo abrir el instalador. Sigue los pasos de esta pantalla.")}
}
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredInstallPrompt=event;if(state.view==="install")dashboard()});
window.addEventListener("appinstalled",()=>{deferredInstallPrompt=null;if(state.view==="install")dashboard()});

function chips(){const selectedCombat=state.sport===COMBAT_CATEGORY||state.sport==="Boxeo"||state.sport==="UFC/MMA"||state.sport==="BKFC/BKB";return `<div class="chips">${["Todos","NFL","NBA","MLB","NHL",COMBAT_CATEGORY,"Champions League","Fútbol","Tenis","NCAA","Fórmula 1"].map(x=>`<button data-sport="${x}" class="chip ${(x===COMBAT_CATEGORY?selectedCombat:state.sport===x)?"active":""}">${x}</button>`).join("")}</div>`}
function providerCards(){return `<div id="providerGrid" class="grid provider-grid"><div class="notice">Actualizando próximos eventos por plataforma…</div></div>`}
function netflixUpcomingEvent(){
 const today=dateKey();
 const schedule=[
  {dateEvent:"2026-11-25",strEvent:"Green Bay Packers vs Los Angeles Rams",strHomeTeam:"Los Angeles Rams",strAwayTeam:"Green Bay Packers",strHomeTeamBadge:"https://a.espncdn.com/i/teamlogos/nfl/500/lar.png",strAwayTeamBadge:"https://a.espncdn.com/i/teamlogos/nfl/500/gb.png",strSport:"American Football",strLeague:"NFL • Netflix",strTime:"Hora por confirmar · RD",_netflixSchedule:true},
  {dateEvent:"2026-12-25",strEvent:"Green Bay Packers vs Chicago Bears",strHomeTeam:"Chicago Bears",strAwayTeam:"Green Bay Packers",strHomeTeamBadge:"https://a.espncdn.com/i/teamlogos/nfl/500/chi.png",strAwayTeamBadge:"https://a.espncdn.com/i/teamlogos/nfl/500/gb.png",strSport:"American Football",strLeague:"NFL • Netflix",strTime:"2:00 p. m. RD",_netflixSchedule:true},
  {dateEvent:"2026-12-25",strEvent:"Buffalo Bills vs Denver Broncos",strHomeTeam:"Denver Broncos",strAwayTeam:"Buffalo Bills",strHomeTeamBadge:"https://a.espncdn.com/i/teamlogos/nfl/500/den.png",strAwayTeamBadge:"https://a.espncdn.com/i/teamlogos/nfl/500/buf.png",strSport:"American Football",strLeague:"NFL • Netflix",strTime:"5:30 p. m. RD",_netflixSchedule:true},
  {dateEvent:"2027-01-09",strEvent:"NFL Semana 18 • equipos por confirmar",strSport:"American Football",strLeague:"NFL • Netflix",strTime:"2:00 p. m. RD",_netflixSchedule:true}
 ];
 return schedule.find(e=>e.dateEvent>=today)||null;
}
function providerEventDate(e){
 if(!e?.dateEvent)return "";
 const [y,m,d]=e.dateEvent.split("-").map(Number),date=new Date(Date.UTC(y,m-1,d,12));
 return [date.toLocaleDateString("es-DO",{timeZone:"America/Santo_Domingo",day:"numeric",month:"short"}),e.strTime].filter(Boolean).join(" • ");
}
// Only use explicitly listed broadcast signals: CFL+ carries the season
// internationally; DAZN was officially confirmed for the 113th Grey Cup.
function cflBroadcastPlatforms(e){
 if(leagueKey(e)!=="CFL")return [];
 const signals=[e?.strTVStation,e?.strBroadcast,...(Array.isArray(e?._watchOptions)?e._watchOptions:[])]
  .filter(Boolean).flatMap(value=>String(value).split(/[,;|]/).map(part=>part.trim().toLowerCase()));
 return ["DAZN","CFL+"].filter(name=>signals.includes(name.toLowerCase()));
}
function cflMatchesForPlatform(name){
 const platform=streamPlatform(name)||String(name||"").trim();
 return sliderEvents.filter(e=>sliderLocalDate(e)===dateKey(0)&&cflBroadcastPlatforms(e).includes(platform));
}
// Independent event carousels for each available streaming platform.
// Broadcast rights are attributed only from supplied broadcaster metadata.
let providerUpcomingEvents=[],providerUpcomingLoadedAt=0,providerUpcomingLoading=false;
let providerCarouselBound=false,providerCarouselTimer=null;
function canonicalProviderName(name){
 const key=streamPlatform(name);
 return key==="Disney+ Premium"?"Disney+":key;
}
function eventBroadcastProviders(e){
 if(!e||(e._managed&&!e._verified))return [];
 const signals=[e.strTVStation,e.strBroadcast,e.strChannel,
  ...(Array.isArray(e._watchOptions)?e._watchOptions:[]),
  ...(e._managed&&e._verified?[e._providerName]:[])]
  .filter(Boolean).flatMap(value=>String(value).split(/[,;|]/).map(part=>part.trim()));
 if(e._netflixSchedule)signals.push("Netflix");
 return [...new Set(signals.map(canonicalProviderName).filter(Boolean))];
}
function providerEventsForPlatform(name){
 const key=canonicalProviderName(name),today=dateKey(0),lastDay=dateKey(6);
 if(!key)return [];
 const candidates=[...sliderEvents,...scheduleEvents,...providerUpcomingEvents,...BOXING_SCHEDULE];
 if(key==="Netflix"){
  const announced=netflixUpcomingEvent();
  if(announced)candidates.push(announced);
 }
 const seen=new Set();
 return candidates.filter(e=>{
  const day=sliderLocalDate(e);
  // The existing Netflix calendar can contain the next special beyond six days.
  if(!e?.strEvent||!day||day<today||(day>lastDay&&!e._netflixSchedule))return false;
  if(!eventBroadcastProviders(e).includes(key))return false;
  const id=day+"|"+String(e.strEvent).normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g,"");
  if(seen.has(id))return false;
  seen.add(id);return true;
 }).sort((x,y)=>String(x.strTimestamp||x.dateEvent).localeCompare(String(y.strTimestamp||y.dateEvent))).slice(0,8);
}
function providerSlideIndex(current,step,count){
 return count>0?((current+step)%count+count)%count:0;
}
function changeProviderSlide(card,step){
 const slides=[...card.querySelectorAll(".provider-slide")];
 if(slides.length<2)return;
 const active=slides.findIndex(slide=>!slide.hidden),next=providerSlideIndex(Math.max(active,0),step,slides.length);
 slides.forEach((slide,index)=>{slide.hidden=index!==next;slide.setAttribute("aria-hidden",String(index!==next))});
 const counter=card.querySelector(".provider-slide-counter");
 if(counter)counter.textContent=(next+1)+" / "+slides.length;
}
function setupProviderCarousels(){
 if(!providerCarouselBound){
  providerCarouselBound=true;
  document.addEventListener("click",event=>{
   const button=event.target.closest("[data-platform-step]");
   if(!button||button.disabled)return;
   const card=button.closest(".provider-event");
   if(card)changeProviderSlide(card,Number(button.dataset.platformStep)||0);
  });
 }
 if(providerCarouselTimer)return;
 providerCarouselTimer=setInterval(()=>{
  if(document.visibilityState!=="visible"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
  document.querySelectorAll("#providerGrid .provider-event").forEach(card=>{
   if(card.querySelectorAll(".provider-slide").length<2||card.matches(":hover")||card.contains(document.activeElement))return;
   const rect=card.getBoundingClientRect();
   if(rect.bottom<0||rect.top>window.innerHeight||rect.right<0||rect.left>window.innerWidth)return;
   changeProviderSlide(card,1);
  });
 },8500);
}
async function loadProviderUpcomingEvents(force=false){
 if(!document.getElementById("providerGrid")||!sb||!currentUser||!canView("providers"))return;
 if(providerUpcomingLoading||(!force&&providerUpcomingLoadedAt&&Date.now()-providerUpcomingLoadedAt<15*60*1000))return;
 providerUpcomingLoading=true;
 try{
  // Six future days, with at most two in-flight SportsDB requests; only entries
  // explicitly naming a broadcaster will be shown.
  const dates=Array.from({length:6},(_,i)=>dateKey(i+1)),queue=[...dates],external=[];
  async function worker(){
   while(queue.length){
    const day=queue.shift();
    try{
     const response=await fetch("https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d="+day,{signal:AbortSignal.timeout(9000)});
     if(!response.ok)continue;
     const payload=await response.json();
     external.push(...(payload?.events||[]).filter(e=>e?.strEvent&&eventBroadcastProviders(e).length));
    }catch(error){console.warn("Provider schedule feed "+day,error)}
   }
  }
  const start=new Date(dateKey(0)+"T00:00:00-04:00"),end=new Date(dateKey(7)+"T00:00:00-04:00");
  const dbPromise=sb.from("events").select("id,provider_id,title,sport,starts_at,region,rights_scope,verified,status")
   .eq("verified",true).gte("starts_at",start.toISOString()).lt("starts_at",end.toISOString())
   .order("starts_at").limit(120).then(result=>result).catch(error=>{console.warn("Provider DB schedule",error);return {data:[]}});
  const [_,database]=await Promise.all([Promise.all([worker(),worker()]),dbPromise]);
  const managed=(database?.data||[]).filter(x=>x.verified&&x.provider_id&&x.starts_at&&x.title&&Number.isFinite(new Date(x.starts_at).getTime())).map(x=>{
   const instant=new Date(x.starts_at),provider=providers.find(p=>String(p.id)===String(x.provider_id));
   return {idEvent:"managed-"+x.id,strEvent:x.title,strSport:x.sport||"Deportes",
    strLeague:x.sport||"Deportes",strTimestamp:x.starts_at,dateEvent:rdDateKey(instant),
    strTime:instant.toLocaleTimeString("es-DO",{timeZone:"America/Santo_Domingo",hour:"2-digit",minute:"2-digit"})+" RD",
    _managed:true,_verified:true,_providerName:provider?.name||"",_rightsScope:x.rights_scope||x.region||""};
  }).filter(e=>eventBroadcastProviders(e).length);
  providerUpcomingEvents=[...managed,...external].filter(e=>eventBroadcastProviders(e).length).slice(0,180);
  providerUpcomingLoadedAt=Date.now();
  renderProviders();
 }catch(error){
  console.warn("Provider schedule unavailable",error);
  providerUpcomingLoadedAt=Date.now();
 }finally{providerUpcomingLoading=false}
}
function providerEventCards(){
 const digital=providers.filter(p=>!p.is_base&&String(p.name).toLowerCase()!=="dish").slice(0,6);
 const cflPlusMatches=cflMatchesForPlatform("CFL+");
 if((cflPlusMatches.length||providerEventsForPlatform("CFL+").length)&&!digital.some(p=>/^cfl\+$/i.test(p.name)))
  digital.push({name:"CFL+",tag:"Streaming gratuito internacional",_publicCfl:true});
 if(!digital.length)return '<div class="notice">No hay plataformas digitales habilitadas para esta cuenta.</div>';
 return digital.map(p=>{
  const name=p.name,matches=providerEventsForPlatform(name);
  const cflMatches=cflMatchesForPlatform(name);
  const empty='<div class="provider-slide" data-provider-slide="0"><div class="provider-bottom"><span class="badge">POR CONFIRMAR</span><h3>Sin transmisiones verificadas</h3><p class="small muted">Se mostrarán los eventos cuando la fuente informe la plataforma. Disponibilidad según país.</p></div></div>';
  const slides=matches.length?matches.map((e,index)=>{
   const cfl=leagueKey(e)==="CFL"&&cflMatches.some(x=>x.idEvent===e.idEvent);
   const label=cfl?"CFL • TRANSMISIÓN CONFIRMADA":e._netflixSchedule?"AGENDA NETFLIX":"SEÑAL INFORMADA";
   const link=cfl?'<a class="google-feed-btn" href="https://www.cfl.ca/" target="_blank" rel="noopener noreferrer">Fuente oficial CFL ↗</a>':"";
   return '<div class="provider-slide" data-provider-slide="'+index+'" '+(index?'hidden aria-hidden="true"':'aria-hidden="false"')+'>'+
    matchupVisual(e,true)+'<div class="provider-bottom"><span class="badge">'+esc(label)+'</span>'+
    '<h3>'+esc(e.strEvent)+'</h3><p class="small muted">'+esc(providerEventDate(e))+'</p>'+
    '<p class="small muted">'+esc(e.strLeague||e.strSport||"Deportes")+' · Disponibilidad según región</p>'+link+'</div></div>';
  }).join(""):empty;
  const controls=matches.length>1?'<div class="provider-carousel-controls">'+
   '<button type="button" class="provider-carousel-arrow" data-platform-step="-1" aria-label="Evento anterior de '+esc(name)+'">‹</button>'+
   '<span class="provider-slide-counter" aria-label="Número de evento">1 / '+matches.length+'</span>'+
   '<button type="button" class="provider-carousel-arrow" data-platform-step="1" aria-label="Siguiente evento de '+esc(name)+'">›</button></div>':
   '<div class="provider-carousel-controls"><span class="provider-slide-counter">'+(matches.length?'1 / 1':'Sin eventos')+'</span></div>';
  const search=(name+" "+matches.map(e=>e.strEvent+" "+(e.strLeague||"")).join(" ")).toLowerCase();
  return '<article class="card provider-event searchable" data-search="'+esc(search)+'" data-platform-carousel="'+esc(name)+'">'+
   '<div class="provider-logo">'+esc(name)+'</div><div class="provider-slide-stage" aria-label="Eventos de '+esc(name)+'">'+slides+
   '</div>'+controls+'</article>';
 }).join("");
}
function renderProviders(){
 const target=document.getElementById("providerGrid");
 if(!target)return;
 target.innerHTML=providerEventCards();
 setupProviderCarousels();
}

function sportMark(s){const x=(s||"SPORT").toUpperCase();return `<span class="sport-mark">${esc(x==="AMERICAN FOOTBALL"?"NFL":x==="BASKETBALL"?"NBA":x==="BASEBALL"?"MLB":x==="ICE HOCKEY"?"NHL":x==="SOCCER"?"FÚTBOL":x.slice(0,6))}</span>`}
function channelFilters(){return `<div class="channel-filterbar">${["Todos","Próximos","NBA","NFL","MLB","Fútbol","Tenis"].map(x=>`<button class="channel-filter ${channelFilter===x?"active":""}" data-channel-filter="${x}">${x}</button>`).join("")}</div>`}
function channelEvent(c){return sliderEvents.find(x=>c.sports.some(s=>{const a=String(x.strSport||"").toLowerCase(),b=s.toLowerCase();return a.includes(b==="fútbol"?"soccer":b==="nfl"?"american football":b==="nba"?"basketball":b==="mlb"?"baseball":b==="nhl"?"ice hockey":b==="tenis"?"tennis":b.split("/")[0])}))}
function channelCards(list){let rows=list.map(c=>({c,e:channelEvent(c)}));if(channelFilter!=="Todos"&&channelFilter!=="Próximos")rows=rows.filter(({c})=>c.sports.includes(channelFilter));return `<div class="channel-showcase">${rows.map(({c,e},i)=>{const sport=e?.strSport||c.sports[0],img=e&&(e.strThumb||e.strPoster||e.strFanart);return `<article class="channel-tile searchable" data-search="${esc((c.name+" "+c.n+" "+c.sports.join(" ")+" "+(e?.strEvent||"")).toLowerCase())}" ${img?`style="--channel-bg:url('${esc(img)}')"`:""}><div class="channel-art"></div><div class="channel-body"><div class="channel-head"><div class="channel-identity"><span class="channel-logo">${esc(c.name)}</span><span class="channel-number">CH ${esc(c.n)}</span></div>${sportMark(sport)}</div><span class="next-badge">PRÓXIMO</span><h3>${esc(e?.strEvent||c.sports.slice(0,2).join(" • "))}</h3><div class="channel-meta">${esc(e?[e.dateEvent,e.strTime,e.strLeague].filter(Boolean).join(" • "):"Programación deportiva")}</div><div class="progress-track"><i style="width:${25+(i%4)*15}%"></i></div><div class="now-next"><span><b>Ahora</b> Guía deportiva</span><span><b>A continuación</b> ${esc(e?.strEvent||"Por actualizar")}</span></div></div></article>`}).join("")}</div>`}
function eventCards(list){return `<div class="grid">${list.map(e=>`<article class="card event searchable" data-search="${esc((e.sport+" "+e.title+" "+e.network+" "+e.channel).toLowerCase())}"><div class="row"><strong>${esc(e.sport)}</strong><span class="badge">${esc(e.status)}</span></div><h3>${esc(e.title)}</h3><div class="small muted">📺 ${esc(e.network)}</div><div class="notice small">DISH: ${esc(e.channel)} • horarios por TV listing</div></article>`).join("")}</div>`}
function dateKey(offset=0){const d=new Date();d.setDate(d.getDate()+offset);const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,"0"),day=String(d.getDate()).padStart(2,"0");return `${y}-${m}-${day}`}
function rdDateKey(value){const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Santo_Domingo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(value);const fields=Object.fromEntries(parts.filter(part=>part.type!=="literal").map(part=>[part.type,part.value]));return `${fields.year}-${fields.month}-${fields.day}`}
const FAVORITES_STORAGE_PREFIX="cx-tv-favorites-v1:";
const TRANSMISSION_ALERTS_PREFIX="cx-tv-transmission-alerts-v1:";
const TRANSMISSION_STATE_PREFIX="cx-tv-transmission-state-v1:";
function favoriteStorageKey(){return FAVORITES_STORAGE_PREFIX+String(currentUser?.id||"guest")}
function transmissionAlertsKey(){return TRANSMISSION_ALERTS_PREFIX+String(currentUser?.id||"guest")}
function transmissionStateKey(){return TRANSMISSION_STATE_PREFIX+String(currentUser?.id||"guest")}
function normalizeTeamName(value){return String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"")}
function favoriteTeams(){try{const rows=JSON.parse(localStorage.getItem(favoriteStorageKey())||"[]");return Array.isArray(rows)?rows.filter(x=>typeof x==="string"&&x.trim()):[]}catch{return []}}
function isTeamFavorite(name){const key=normalizeTeamName(name);return !!key&&favoriteTeams().some(x=>normalizeTeamName(x)===key)}
function isFavoriteMatch(e){return [e.strHomeTeam,e.strAwayTeam].filter(Boolean).some(isTeamFavorite)}
function toggleFavoriteTeam(name){const rows=favoriteTeams(),key=normalizeTeamName(name),index=rows.findIndex(x=>normalizeTeamName(x)===key);if(index>=0)rows.splice(index,1);else if(key)rows.push(String(name).trim());try{localStorage.setItem(favoriteStorageKey(),JSON.stringify(rows))}catch(e){console.warn("No se pudo guardar el favorito",e)}return index<0}
function favoriteTeamActions(e){
 const names=[e?.strHomeTeam,e?.strAwayTeam].filter(x=>x&&!/^(local|visitante)$/i.test(x));
 if(!names.length)return "";
 return '<div class="favorite-team-actions">'+names.map(name=>'<button type="button" class="favorite-team-btn '+(isTeamFavorite(name)?"selected":"")+'" data-favorite-team="'+esc(name)+'" aria-pressed="'+isTeamFavorite(name)+'">'+(isTeamFavorite(name)?"★ ":"☆ ")+esc(name)+'</button>').join("")+'</div>';
}
function transmissionAlertsEnabled(){try{return localStorage.getItem(transmissionAlertsKey())==="1"}catch{return false}}
function setTransmissionAlertsEnabled(value){try{localStorage.setItem(transmissionAlertsKey(),value?"1":"0")}catch(e){console.warn("No se pudo guardar la preferencia de alertas",e)}}
function confirmedTransmission(e){
 const candidates=[];
 if(e?._netflixSchedule)candidates.push("Netflix");
 if(e?._managed&&e?._verified){candidates.push(e._providerName,e._channelName?("DISH • "+e._channelName):"")}
 if(e?._espn||e?._ucl||e?._nhlOfficial||e?.strTVStation||e?.strChannel||e?.strBroadcast){
  if(Array.isArray(e?._watchOptions))candidates.push(...e._watchOptions);
  candidates.push(e?.strTVStation,e?.strChannel,e?.strBroadcast);
 }
 const result=[];
 for(const raw of candidates.filter(Boolean).flatMap(x=>String(x).split(/[,;|]/).map(y=>y.trim()).filter(Boolean))){
  if(/^(tba|tbd|to be announced|unknown|pending|por confirmar|sin confirmar|n\/a|none|--?)$/i.test(raw))continue;
  const name=/^espn$/i.test(raw)?"ESPN":/^espn\s*\+$/i.test(raw)?"ESPN+":streamPlatform(raw)||raw;
  if(!result.some(x=>x.toLowerCase()===name.toLowerCase()))result.push(name);
 }
 return result;
}
function transmissionStateBadge(e){
 const confirmed=confirmedTransmission(e);
 return '<span class="transmission-state '+(confirmed.length?"confirmed":"pending")+'">'+(confirmed.length?"✓ Transmisión confirmada":"◷ Por confirmar")+'</span>';
}
function transmissionEventKey(e){
 const date=String(e?.dateEvent||"").slice(0,10),teams=[e?.strHomeTeam,e?.strAwayTeam].filter(Boolean).map(normalizeTeamName).sort();
 return String(e?.idEvent||e?.id||"")+"|"+date+"|"+teams.join("|");
}
function readTransmissionState(){try{const x=JSON.parse(localStorage.getItem(transmissionStateKey())||"{}");return x&&typeof x==="object"?x:{}}catch{return {}}}
function writeTransmissionState(value){try{localStorage.setItem(transmissionStateKey(),JSON.stringify(value))}catch(e){console.warn("No se pudo guardar el estado de transmisiones",e)}}
async function deliverBrowserNotification(title,body,tag){
 if(!("Notification" in window)||Notification.permission!=="granted")return false;
 const options={body,tag,data:{url:location.href}};
 try{
  if("serviceWorker" in navigator){const reg=await navigator.serviceWorker.ready;if(reg&&typeof reg.showNotification==="function"){await reg.showNotification(title,options);return true}}
  new Notification(title,options);return true;
 }catch(e){console.warn("No se pudo mostrar la notificación",e);return false}
}
function checkTransmissionAnnouncements(events,baselineOnly=false){
 if(!transmissionAlertsEnabled()||!("Notification" in window)||Notification.permission!=="granted")return;
 if(!favoriteTeams().length)return;
 const stateMap=readTransmissionState(),now=Date.now();
 for(const e of events||[]){
  if(!isFavoriteMatch(e))continue;
  const start=eventStartInstant(e);if(start&&start.getTime()<=now)continue;
  const key=transmissionEventKey(e),current=confirmedTransmission(e),previous=stateMap[key];
  if(!previous){stateMap[key]={platforms:current,notified:false,title:e.strEvent||""};continue}
  if(!baselineOnly&&Array.isArray(previous.platforms)&&previous.platforms.length===0&&current.length&&!previous.notified){
   previous.notified=true;previous.platforms=current;previous.title=e.strEvent||previous.title||"Partido";
   deliverBrowserNotification("Transmisión confirmada",previous.title+" • "+current.join(", "),"transmission-"+key);
  }else if(current.length){previous.platforms=current;previous.title=e.strEvent||previous.title||""}
 }
 const entries=Object.entries(stateMap);if(entries.length>500)for(const [key] of entries.slice(0,entries.length-500))delete stateMap[key];
 writeTransmissionState(stateMap);
}
const FAVORITE_NBA_CODES={"atlanta hawks":"atl","boston celtics":"bos","brooklyn nets":"bkn","charlotte hornets":"cha","chicago bulls":"chi","cleveland cavaliers":"cle","dallas mavericks":"dal","denver nuggets":"den","detroit pistons":"det","golden state warriors":"gs","houston rockets":"hou","indiana pacers":"ind","los angeles clippers":"lac","la clippers":"lac","los angeles lakers":"lal","memphis grizzlies":"mem","miami heat":"mia","milwaukee bucks":"mil","minnesota timberwolves":"min","new orleans pelicans":"no","new york knicks":"ny","oklahoma city thunder":"okc","orlando magic":"orl","philadelphia 76ers":"phi","phoenix suns":"phx","portland trail blazers":"por","sacramento kings":"sac","san antonio spurs":"sa","toronto raptors":"tor","utah jazz":"utah","washington wizards":"wsh"};
function favoriteTeamLogo(name){
 const key=String(name||"").trim().toLowerCase();
 const code=FAVORITE_NBA_CODES[key];
 if(code)return "https://a.espncdn.com/i/teamlogos/nba/500/"+code+".png";
 for(const e of [...scheduleEvents,...sliderEvents]){
  if(String(e.strHomeTeam||"").toLowerCase()===key&&teamLogo(e,"home"))return teamLogo(e,"home");
  if(String(e.strAwayTeam||"").toLowerCase()===key&&teamLogo(e,"away"))return teamLogo(e,"away");
 }
 return "";
}
function favoriteHomeSection(){
 const teams=favoriteTeams(),unique=new Map();
 for(const e of [...scheduleEvents,...sliderEvents])if(isFavoriteMatch(e)){const key=transmissionEventKey(e);if(!unique.has(key))unique.set(key,e)}
 const matches=[...unique.values()].filter(e=>{const d=eventStartInstant(e);return !d||d.getTime()>Date.now()}).sort((x,y)=>String(x.strTimestamp||x.dateEvent||"").localeCompare(String(y.strTimestamp||y.dateEvent||""))).slice(0,4);
 const chips=teams.map((x,i)=>{const logo=favoriteTeamLogo(x);return '<div class="favorite-identity-tile" style="--tile-index:'+i%5+'"><div class="favorite-logo-frame">'+(logo?'<img src="'+esc(logo)+'" alt="'+esc(x)+'" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">':'')+'<span class="favorite-logo-fallback"'+(logo?' style="display:none"':'')+'>'+esc(x)+'</span></div><button type="button" class="favorite-remove-chip favorite-logo-remove" data-favorite-team="'+esc(x)+'" title="Dejar de seguir '+esc(x)+'" aria-label="Dejar de seguir '+esc(x)+'">×</button></div>'}).join("");
 const body=!teams.length?'<p class="muted">Sigue equipos desde sus partidos en Agenda y sus próximos juegos aparecerán aquí.</p>':matches.length?'<div class="favorite-match-list">'+matches.map(e=>'<article class="card favorite-match-card"><h3>'+esc(e.strEvent||"Partido")+'</h3><p class="small muted">'+esc([e.dateEvent,e.strTime].filter(Boolean).join(" • "))+'</p>'+scoreBadge(e)+transmissionStateBadge(e)+watchBadges(e)+reminderActions(e)+shareEventActions(e)+'</article>').join("")+'</div>':'<p class="muted">Todavía no hay próximos partidos cargados de tus equipos. Abre Agenda para revisar más fechas.</p>';
 return '<section class="favorites-home favorites-showcase"><div class="section-title"><div><h2>⭐ Mis equipos</h2><p class="small muted">Partidos y avisos de tus favoritos</p></div><button class="btn" data-open-schedule="true">Abrir Agenda</button></div>'+(teams.length?'<div class="favorite-chip-row favorite-logo-grid">'+chips+'</div>':"")+body+'</section>';
}
function renderFavoriteHome(){const node=document.getElementById("favoriteHome");if(node)node.innerHTML=favoriteHomeSection()}
function shareEventActions(e){
 const title=e?.strEvent||e?.title||"Partido deportivo",when=[e?.dateEvent,e?.strTime].filter(Boolean).join(" • "),platforms=confirmedTransmission(e),where=platforms.length?platforms.join(", "):"Transmisión por confirmar";
 const text=title+(when?" • "+when:"")+" • "+where+" • "+location.href;
 return '<div class="share-actions"><a class="share-btn whatsapp" href="https://wa.me/?text='+encodeURIComponent(text)+'" target="_blank" rel="noopener noreferrer">Compartir por WhatsApp</a></div>';
}
function transmissionFilterOptions(events){return [...new Set(events.flatMap(confirmedTransmission))].sort((a,b)=>a.localeCompare(b))}
function scheduleFilterControls(){
 const sportEvents=scheduleEvents.filter(e=>state.sport==="Fútbol"?sportMatches(e,"Fútbol"):sportMatches(e,state.sport));
 const leagues=[...new Set(sportEvents.map(e=>String(e.strLeague||"").trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 const teams=[...new Set(sportEvents.flatMap(e=>[e.strHomeTeam,e.strAwayTeam]).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 const platforms=transmissionFilterOptions(sportEvents);
 const select=(key,label,values)=>'<label class="schedule-filter"><span>'+label+'</span><select data-schedule-filter="'+key+'"><option value="">Todas</option>'+values.map(x=>'<option value="'+esc(x)+'"'+(scheduleFilters[key]===x?' selected':'')+'>'+esc(x)+'</option>').join("")+'</select></label>';
 const alerts=transmissionAlertsEnabled();
 return '<div class="schedule-filter-panel">'+select("league","Liga",leagues)+select("team","Equipo",teams)+select("platform","Plataforma",platforms)+'<button type="button" id="favoriteOnlyToggle" class="schedule-filter-toggle '+(scheduleFilters.favoritesOnly?"active":"")+'" aria-pressed="'+scheduleFilters.favoritesOnly+'">★ Solo favoritos'+(favoriteTeams().length?" · "+favoriteTeams().length:"")+'</button><button type="button" id="transmissionAlertToggle" class="schedule-filter-toggle '+(alerts?"active":"")+'" aria-pressed="'+alerts+'">'+(alerts?"🔔 Avisos de transmisión activos":"🔔 Avisarme al confirmar")+'</button></div>';
}
function scheduleMatchesFilters(e){
 if(!(state.sport==="Fútbol"?footballFilter(e):sportMatches(e,state.sport)))return false;
 if(state.sport===COMBAT_CATEGORY&&combatFilter!=="Todos"&&combatCategory(e)!==combatFilter)return false;
 if(scheduleFilters.favoritesOnly&&!isFavoriteMatch(e))return false;
 if(scheduleFilters.league&&String(e.strLeague||"")!==scheduleFilters.league)return false;
 if(scheduleFilters.team&&![e.strHomeTeam,e.strAwayTeam].includes(scheduleFilters.team))return false;
 if(scheduleFilters.platform&&!confirmedTransmission(e).some(x=>x===scheduleFilters.platform))return false;
 return true;
}
function renderScheduleDynamic(){const node=document.getElementById("scheduleDynamic");if(!node)return;node.innerHTML=scheduleCards();bindScheduleFilterControls()}
function bindScheduleFilterControls(){
 document.querySelectorAll("[data-combat-filter]").forEach(button=>button.onclick=()=>{combatFilter=button.dataset.combatFilter;renderScheduleDynamic()});
 document.querySelectorAll("[data-schedule-filter]").forEach(x=>x.onchange=()=>{scheduleFilters[x.dataset.scheduleFilter]=x.value;renderScheduleDynamic()});
 const fav=document.getElementById("favoriteOnlyToggle");if(fav)fav.onclick=()=>{scheduleFilters.favoritesOnly=!scheduleFilters.favoritesOnly;renderScheduleDynamic()};
 const alerts=document.getElementById("transmissionAlertToggle");if(alerts)alerts.onclick=toggleTransmissionAlerts;
}
async function toggleTransmissionAlerts(){
 const next=!transmissionAlertsEnabled();
 if(next){
  if(!("Notification" in window)){showReminderToast("Este navegador no permite notificaciones.");return}
  else {
   let permission=Notification.permission;
   if(permission==="default"){try{permission=await Notification.requestPermission()}catch{permission="denied"}}
   if(permission!=="granted"){showReminderToast("Activa las notificaciones en el navegador para recibir estos avisos.");return}
  }
 }
 setTransmissionAlertsEnabled(next);
 if(next)checkTransmissionAnnouncements([...scheduleEvents,...sliderEvents],true);
 showReminderToast(next?"Te avisaremos cuando una transmisión se confirme para tus equipos.":"Avisos de transmisión desactivados.");
 renderScheduleDynamic();
}
function setupFavoriteInteractions(){
 if(favoriteInteractionsBound)return;favoriteInteractionsBound=true;
 document.addEventListener("click",event=>{
  const fav=event.target.closest("[data-favorite-team]");
  if(fav){event.preventDefault();const name=fav.dataset.favoriteTeam; if(isTeamFavorite(name)&&!window.confirm("¿Quieres eliminar a "+name+" de Mis equipos favoritos?"))return;const added=toggleFavoriteTeam(name);showReminderToast(added?"Equipo agregado a Mis equipos.":"Equipo eliminado de Mis equipos.");renderScheduleDynamic();renderFavoriteHome();checkTransmissionAnnouncements([...scheduleEvents,...sliderEvents],true);return}
  const openSchedule=event.target.closest("[data-open-schedule]");if(openSchedule){event.preventDefault();state.view="schedule";state.sport="Todos";scheduleRange="month";dashboard();return} const calendar=event.target.closest("[data-calendar-event]");
  if(calendar){const e=[...scheduleEvents,...sliderEvents].find(x=>transmissionEventKey(x)===calendar.dataset.calendarEvent);if(!e)return;const start=eventStartInstant(e);if(!start){showReminderToast("Este partido no tiene hora de inicio.");return}downloadReminderCalendar({id:transmissionEventKey(e),title:e.strEvent||"Partido deportivo",startAt:start.toISOString(),league:e.strLeague||e.strSport||"Deporte",platform:confirmedTransmission(e).join(", ")});}
 });
}

function scheduleControls(){return `<div class="chips schedule-tabs">${[["today","Hoy"],["tomorrow","Mañana"],["week","Próximos 7 días"],["month","Próximos 30 días"]].map(x=>`<button data-range="${x[0]}" class="chip ${scheduleRange===x[0]?"active":""}">${x[1]}</button>`).join("")}</div>`}
function sportMatches(e,s){if(s==="Todos")return true;if(s==="Champions League")return isChampionsLeague(e);const x=String([e.strLeague,e.strSport,e.strEvent].join(" ")).toLowerCase();if(s==="NFL")return /\bnfl\b|national football league/.test(x);if(s==="NBA")return /\bnba\b|national basketball association/.test(x)&&!/ncaa|college/.test(x);if(s==="MLB")return /\bmlb\b|major league baseball/.test(x);if(s==="NHL")return /\bnhl\b|national hockey league/.test(x);if(s===COMBAT_CATEGORY)return !!combatCategory(e);if(s==="Boxeo")return combatCategory(e)==="BOXEO";if(s==="UFC/MMA")return ["UFC","MMA"].includes(combatCategory(e));if(s==="BKFC/BKB")return combatCategory(e)==="BARE KNUCKLE";if(s==="Fútbol")return /soccer|fútbol|football/.test(x)&&!/american football|college football|national football league/.test(x);if(s==="Tenis")return /tennis|tenis|\batp\b|\bwta\b/.test(x);if(s==="NCAA")return /ncaa|college|division 1/.test(x);if(s==="Fórmula 1")return /formula 1|formula one|\bf1\b/.test(x);return x.includes(s.toLowerCase())}
const SOCCER_LEAGUES={"eng.1":"Premier League","esp.1":"La Liga","ita.1":"Serie A","ger.1":"Bundesliga","fra.1":"Ligue 1","uefa.europa":"Europa League","uefa.europa.conf":"Conference League","usa.1":"MLS","mex.1":"Liga MX","conmebol.libertadores":"Copa Libertadores","conmebol.sudamericana":"Copa Sudamericana","ksa.1":"Saudi Pro League","ned.1":"Eredivisie","por.1":"Primeira Liga","sco.1":"Scottish Premiership","bra.1":"Brasileirão","arg.1":"Argentine Primera División","fifa.world":"FIFA World Cup"};
let soccerFeedFailures=new Set();
const ESPN_SPORT_FEEDS={
 MLB:{paths:["baseball/mlb"],sport:"Baseball",league:"MLB"},
 NFL:{paths:["football/nfl"],sport:"American Football",league:"NFL"},
 NBA:{paths:["basketball/nba"],sport:"Basketball",league:"NBA"},
 UFC:{paths:["mma/ufc"],sport:"MMA",league:"UFC"},
 NCAA:{paths:["football/college-football","basketball/mens-college-basketball","basketball/womens-college-basketball"],sport:"NCAA",league:"NCAA"},
 TENIS:{paths:["tennis/atp","tennis/wta"],sport:"Tennis",league:"Tennis"},
 F1:{paths:["racing/f1"],sport:"Formula 1",league:"Formula 1"},
 NHL:{paths:["hockey/nhl"],sport:"Ice Hockey",league:"NHL"},
 SOCCER:{paths:Object.keys(SOCCER_LEAGUES).map(key=>"soccer/"+key),sport:"Soccer",league:"Soccer"}
};
function espnNames(event,competition){
 const rows=[...(event?.broadcasts||[]),...(competition?.broadcasts||[]),...(competition?.geoBroadcasts||[])];
 return [...new Set(rows.flatMap(row=>[
  row?.name,row?.shortName,row?.media?.name,row?.media?.shortName,row?.network?.name,row?.network?.shortName,
  ...(Array.isArray(row?.names)?row.names:[]),
  ...(Array.isArray(row?.networks)?row.networks.flatMap(network=>[network?.name,network?.shortName,network?.displayName]):[])
 ]).filter(Boolean).map(x=>String(x).trim()).filter(Boolean))];
}
function normalizeEspnCompetition(event,competition,feedKey,path){
 const contestants=competition?.competitors||event?.competitors||[];
 const bySide=side=>contestants.find(x=>x.homeAway===side)||contestants.find(x=>Number(x.order)===(side==="home"?1:2));
 const home=bySide("home"),away=bySide("away");
 const participant=x=>x?.athlete?.displayName||x?.athlete?.fullName||x?.team?.displayName||x?.team?.name||x?.displayName||"";
 const homeName=participant(home),awayName=participant(away);
 const stamp=competition?.date||competition?.startDate||event?.date||event?.startDate||"";
 const d=new Date(stamp),valid=Number.isFinite(d.getTime());
 const status=competition?.status||event?.status||{},type=status.type||{};
 const names=espnNames(event,competition);
 const eventName=(homeName&&awayName)?homeName+" vs "+awayName:(event?.name||event?.shortName||feedKey);
 const tournament=feedKey==="TENIS"&&event?.name?event.name:"";
 const league=feedKey==="SOCCER"?(SOCCER_LEAGUES[path.split("/").pop()]||"Soccer"):
  feedKey==="TENIS"?((path.includes("/atp")?"ATP":"WTA")+(tournament?" • "+tournament:"")):
  feedKey==="NCAA"?String(event?.season?.type?.name||"NCAA")+" • "+(event?.name||path.split("/").pop()):
  feedKey==="UFC"?(event?.name&&event.name!==eventName?"UFC • "+event.name:"UFC"):
  feedKey==="F1"?"Formula 1":feedKey;
 const id="espn-"+feedKey.toLowerCase()+"-"+(event?.id||"event")+"-"+(competition?.id||"game");
 return {idEvent:id,_espn:true,strEvent:eventName,
  strHomeTeam:homeName,strAwayTeam:awayName,
  strHomeTeamBadge:home?.athlete?.headshot?.href||home?.team?.logo||(feedKey==="UFC"&&home?.id?"https://a.espncdn.com/i/headshots/mma/players/full/"+home.id+".png":""),
  strAwayTeamBadge:away?.athlete?.headshot?.href||away?.team?.logo||(feedKey==="UFC"&&away?.id?"https://a.espncdn.com/i/headshots/mma/players/full/"+away.id+".png":""),
  strLeague:league,strSport:feedKey==="UFC"?"MMA":feedKey==="F1"?"Motor Racing":feedKey==="SOCCER"?"Soccer":feedKey==="NCAA"?league:feedKey==="TENIS"?"Tennis":feedKey==="NFL"?"American Football":feedKey==="NHL"?"Ice Hockey":feedKey==="MLB"?"Baseball":"Basketball",
  strTimestamp:valid?d.toISOString():"",dateEvent:valid?rdDateKey(d):"",
  strTime:valid?d.toLocaleTimeString("es-DO",{timeZone:"America/Santo_Domingo",hour:"2-digit",minute:"2-digit"})+" RD":"",
  strStatus:type.state==="in"?"LIVE":type.completed?"FINAL":type.detail||type.name||"",
  strProgress:type.state==="in"?(status.displayClock||type.shortDetail||""):"",
  intHomeScore:home?.score??null,intAwayScore:away?.score??null,
  strTVStation:names.join(", "),_watchOptions:names};
}
function normalizeEspnEvent(event,feedKey,path){
 const competitions=[...(event?.competitions||[]),...(event?.groupings||[]).flatMap(g=>g.competitions||[])];
 const rows=competitions.length?competitions:[null];
 return rows.map(c=>normalizeEspnCompetition(event,c,feedKey,path));
}
async function espnGames(offsets,feedKey){
 const feed=ESPN_SPORT_FEEDS[feedKey];if(!feed)return [];
 const first=dateKey(Math.min(...offsets)).replaceAll("-","");
 const last=dateKey(Math.max(...offsets)).replaceAll("-","");
 const dates=first===last?first:first+"-"+last;
 const failures=new Set();
 const results=await Promise.all(feed.paths.map(async path=>{
  try{
   const r=await fetch("https://site.api.espn.com/apis/site/v2/sports/"+path+"/scoreboard?dates="+dates+"&limit=1000",{signal:AbortSignal.timeout(12000)});
   if(!r.ok)throw Error("ESPN "+feedKey+" HTTP "+r.status);
   const data=await r.json();if(!Array.isArray(data.events)){failures.add(path);return [];}
   return data.events.flatMap(event=>normalizeEspnEvent(event,feedKey,path)).filter(e=>e.strEvent);
  }catch(e){failures.add(path);console.warn("ESPN "+feedKey+" feed",e);return []}
 }));
 if(feedKey==="SOCCER")soccerFeedFailures=failures;
 return [...new Map(results.flat().map(e=>[e.idEvent,e])).values()];
}
let mlbFeedFailed=false;
async function mlbGames(offsets){
 const start=dateKey(Math.min(...offsets)),end=dateKey(Math.max(...offsets));
 const url="https://statsapi.mlb.com/api/v1/schedule?sportId=1&startDate="+start+"&endDate="+end;
 try{
  const res=await fetch(url,{signal:AbortSignal.timeout(12000)});
  if(!res.ok)throw Error("MLB HTTP "+res.status);
  const data=await res.json();
  if(!Array.isArray(data.dates))throw Error("Respuesta MLB inválida");
  mlbFeedFailed=false;
  return data.dates.flatMap(d=>(d.games||[]).map(g=>{
   const h=g.teams?.home?.team,a=g.teams?.away?.team;
   return {idEvent:"mlb-"+g.gamePk,strEvent:(a?.name||"Visitante")+" vs "+(h?.name||"Local"),
    strHomeTeam:h?.name||"",strAwayTeam:a?.name||"",
    strHomeTeamBadge:h?.id?"https://www.mlbstatic.com/team-logos/"+h.id+".svg":"",
    strAwayTeamBadge:a?.id?"https://www.mlbstatic.com/team-logos/"+a.id+".svg":"",
    strLeague:"MLB",strSport:"Baseball",strTimestamp:g.gameDate,
    dateEvent:g.gameDate?new Intl.DateTimeFormat("en-CA",{timeZone:"America/Santo_Domingo"}).format(new Date(g.gameDate)):g.officialDate||d.date,
    strTime:g.gameDate?new Date(g.gameDate).toLocaleTimeString("es-DO",{timeZone:"America/Santo_Domingo",hour:"2-digit",minute:"2-digit"})+" RD":"",
    strStatus:g.status?.abstractGameState==="Live"?"LIVE":g.status?.detailedState||"",
    intHomeScore:g.teams?.home?.score,intAwayScore:g.teams?.away?.score};
  }));
 }catch(error){
  console.warn("MLB Stats API:",error);
  const fallback=await espnGames(offsets,"MLB");
  mlbFeedFailed=!fallback.length;
  return fallback;
 }
}
const FOOTBALL_COMPETITIONS=["Premier League","La Liga","Serie A","Bundesliga","Ligue 1","Champions League","Europa League","Conference League","Copa Libertadores","Copa Sudamericana","FIFA World Cup","FIFA Club World Cup","Copa América","Euro","CONCACAF Champions Cup","CONCACAF Gold Cup","Liga MX","MLS","Brasileirão","Copa del Rey","FA Cup","EFL Cup","Coppa Italia","DFB-Pokal","Coupe de France","Saudi Pro League","Eredivisie","Primeira Liga","Scottish Premiership","Argentine Primera División"];
let footballLeague="Todas";
function footballCompetition(e){return String(e.strLeague||"Liga sin identificar")}
function footballFilter(e){return sportMatches(e,"Fútbol")&&(footballLeague==="Todas"||footballCompetition(e).toLowerCase().includes(footballLeague.toLowerCase()))}
function footballLeagueSelector(){if(state.sport!=="Fútbol")return "";const found=[...new Set(scheduleEvents.filter(e=>sportMatches(e,"Fútbol")).map(footballCompetition))];const leagues=[...new Set(["Todas",...FOOTBALL_COMPETITIONS,...found])];return '<div class="football-league-picker"><label for="footballLeague">Liga o copa</label><select id="footballLeague">'+leagues.map(x=>'<option value="'+esc(x)+'"'+(footballLeague===x?' selected':'')+'>'+esc(x)+'</option>').join("")+'</select></div>'}
function eventLive(e){const s=String(e.strStatus||"").toUpperCase(),p=String(e.strProgress||"");return /^(1H|2H|HT|ET|PEN|LIVE|IN PLAY|Q[1-4])$/.test(s)||/^\\d{1,3}(\\+\\d+)?['′]?$/.test(p)}
function eventFinished(e){const s=String(e?.strStatus||"").toLowerCase();return /final|finished|completed|full time|game over|match ended/.test(s)}
function sliderEventActive(e,now=Date.now()){
 if(eventFinished(e))return false;
 const start=eventStartInstant(e);
 if(!start||start.getTime()>now||eventLive(e))return true;
 const category=leagueKey(e),hours=/BOXEO|UFC\/MMA/.test(category)?10:category==="F1"?6:category==="NFL"||category==="MLB"?7:4;
 return now-start.getTime()<hours*60*60*1000;
}
function eventStateBadge(e){
 if(eventLive(e))return '<span class="event-state live">● EN VIVO</span>';
 if(eventFinished(e))return '<span class="event-state finished">FINALIZADO</span>';
 const start=eventStartInstant(e);
 if(start&&start.getTime()>Date.now())return '<span class="event-state upcoming">PRÓXIMO</span>';
 return '<span class="event-state neutral">'+esc(e?.strStatus||"Estado por actualizar")+'</span>';
}
function scoreBadge(e){const h=e.intHomeScore,a=e.intAwayScore,has=h!==null&&h!==undefined&&h!==""&&a!==null&&a!==undefined&&a!=="";return '<div class="scoreline">'+eventStateBadge(e)+(has?'<strong class="match-score">'+esc(h)+' - '+esc(a)+'</strong>':"")+(e.strProgress?'<span class="muted small">'+esc(e.strProgress)+'</span>':"")+'</div>'}
// NHL: official score feed for current fixtures, official weekly schedule for
// larger ranges, ESPN only as a fallback. All event days/times are in RD.
function nhlOfficialEvent(game){
 const start=game?.startTimeUTC?new Date(game.startTimeUTC):null;
 if(!game?.id||!start||!Number.isFinite(start.getTime()))return null;
 const home=game.homeTeam||{},away=game.awayTeam||{};
 const teamName=t=>t.placeName?.default&&t.commonName?.default
  ?t.placeName.default+" "+t.commonName.default:t.name?.default||t.abbrev||"Equipo";
 const state=String(game.gameState||"").toUpperCase();
 const live=["LIVE","CRIT"].includes(state),finished=["OFF","FINAL"].includes(state);
 const broadcasts=(game.tvBroadcasts||[]).map(x=>x.network).filter(Boolean);
 return {
  idEvent:"nhl-"+game.id,strEvent:teamName(away)+" vs "+teamName(home),
  strHomeTeam:teamName(home),strAwayTeam:teamName(away),
  strHomeTeamBadge:home.logo||"",strAwayTeamBadge:away.logo||"",
  strLeague:"NHL",strSport:"Ice Hockey",strTimestamp:start.toISOString(),
  dateEvent:rdDateKey(start),
  strTime:start.toLocaleTimeString("es-DO",{timeZone:"America/Santo_Domingo",hour:"2-digit",minute:"2-digit"})+" RD",
  strStatus:live?"LIVE":finished?"FINAL":state,
  strProgress:live&&game.periodDescriptor?.number?"P"+game.periodDescriptor.number:"",
  intHomeScore:live||finished?home.score??null:null,
  intAwayScore:live||finished?away.score??null:null,
  strTVStation:[...new Set(broadcasts)].join(", "),
  _nhlOfficial:true
 };
}
function nhlEventMatchKey(e){
 const clean=name=>String(name||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
 const teams=[e?.strHomeTeam,e?.strAwayTeam].map(clean).filter(Boolean).sort();
 return sliderLocalDate(e)+"|"+(teams.length===2?teams.join("|"):clean(e?.strEvent));
}
function mergeNhlEvents(official,espn){
 const matches=new Map();
 // Official fixtures retain their authoritative times, state and score.
 for(const e of [...official,...espn]){
  if(!e?.strEvent)continue;
  const key=nhlEventMatchKey(e);
  if(!matches.has(key))matches.set(key,e);
 }
 return [...matches.values()].sort((a,b)=>String(a.strTimestamp||a.dateEvent).localeCompare(String(b.strTimestamp||b.dateEvent)));
}
function nhlScheduleGames(payload){
 if(Array.isArray(payload?.gameWeek))return payload.gameWeek.flatMap(day=>day.games||[]);
 return Array.isArray(payload?.games)?payload.games:[];
}
async function nhlGames(offsets){
 if(!Array.isArray(offsets)||!offsets.length)return [];
 const dates=[...new Set(offsets.map(n=>dateKey(n)))],requested=new Set(dates);
 const officialGames=[],queue=[];
 // A month view requires 5 weekly requests rather than 30 daily requests.
 if(dates.length>10){
  for(let i=0;i<dates.length;i+=7)queue.push({type:"schedule",date:dates[i]});
  if(requested.has(dateKey(0)))queue.push({type:"score",date:dateKey(0)});
 }else for(const date of dates)queue.push({type:"score",date});
 async function worker(){
  while(queue.length){
   const job=queue.shift();
   try{
    const url="https://api-web.nhle.com/v1/"+job.type+"/"+job.date;
    const response=await fetch(url,{signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw Error("NHL "+job.type+" HTTP "+response.status);
    const payload=await response.json();
    const games=job.type==="schedule"?nhlScheduleGames(payload):(payload?.games||[]);
    if(!Array.isArray(games))throw Error("Invalid NHL "+job.type+" response");
    officialGames.push(...games.map(game=>({...game,_scoreFeed:job.type==="score"})));
   }catch(error){console.warn("NHL official "+job.type+" feed "+job.date,error)}
  }
 }
 await Promise.all(Array.from({length:Math.min(4,queue.length)},worker));
 const latest=new Map();
 for(const game of officialGames){const previous=latest.get(game.id);if(!previous||(!previous._scoreFeed&&game._scoreFeed))latest.set(game.id,game)}
 const official=[...latest.values()].map(nhlOfficialEvent).filter(Boolean)
  .filter(e=>requested.has(e.dateEvent));
 // ESPN backs up missing official fixtures; never replaces official scores.
 let backup=[];
 try{backup=await espnGames(offsets,"NHL")}catch(error){console.warn("NHL ESPN fallback",error)}
 return mergeNhlEvents(official,backup.filter(e=>requested.has(sliderLocalDate(e))));
}

const REMINDER_STORAGE_PREFIX="cx-tv-reminders-v1:";
function reminderStorageKey(){return REMINDER_STORAGE_PREFIX+String(currentUser?.id||"guest")}
function readSavedReminders(){
 try{const x=JSON.parse(localStorage.getItem(reminderStorageKey())||"[]");return Array.isArray(x)?x.filter(r=>r&&r.id&&r.startAt):[]}catch{return []}
}
function writeSavedReminders(rows){try{localStorage.setItem(reminderStorageKey(),JSON.stringify(rows))}catch(e){console.warn("No se pudo guardar el recordatorio",e)}}
function eventStartInstant(e){
 const timestamp=String(e?.strTimestamp||e?.starts_at||"");
 if(timestamp&&/[zZ]|[+-]\d{2}:?\d{2}$/.test(timestamp)){
  const d=new Date(timestamp);if(Number.isFinite(d.getTime()))return d;
 }
 const date=String(e?.dateEvent||"").slice(0,10),raw=String(e?.strTime||"");
 const m=raw.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/i);
 if(date&&m){
  let h=Number(m[1]);const minute=Number(m[2]),second=Number(m[3]||0),period=String(m[4]||"").toLowerCase().replace(/\s|\./g,"");
  if(period.startsWith("p")&&h<12)h+=12;if(period.startsWith("a")&&h===12)h=0;
  const d=new Date(date+"T"+String(h).padStart(2,"0")+":"+String(minute).padStart(2,"0")+":"+String(second).padStart(2,"0")+"-04:00");
  if(Number.isFinite(d.getTime()))return d;
 }
 if(timestamp){
  const normalized=/^\d{4}-\d{2}-\d{2}T/.test(timestamp)&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(timestamp)?timestamp+"-04:00":timestamp;
  const d=new Date(normalized);if(Number.isFinite(d.getTime()))return d;
 }
 return null;
}
function reminderEventId(e,start){
 const raw=String(e?.idEvent||e?.id||((e?.strEvent||"partido")+"|"+start.toISOString()));
 return raw.toLowerCase().replace(/[^a-z0-9_-]+/g,"-").slice(0,110);
}
function showReminderToast(message){
 let node=document.getElementById("reminderToast");
 if(!node){node=document.createElement("div");node.id="reminderToast";node.className="reminder-toast";node.setAttribute("role","status");document.body.appendChild(node)}
 node.textContent=message;node.classList.add("show");
 clearTimeout(node._hideTimer);node._hideTimer=setTimeout(()=>node.classList.remove("show"),4200);
}
function reminderActions(e){
 const start=eventStartInstant(e),status=String(e?.strStatus||"").toLowerCase();
 if(!start||start.getTime()<=Date.now()||/live|final|finished|completed/.test(status))return "";
 const id=reminderEventId(e,start);reminderEventIndex.set(id,e);
 const active=readSavedReminders().some(r=>r.id===id);
 return '<div class="reminder-actions"><button type="button" class="reminder-btn '+(active?"active":"")+'" data-reminder-action="toggle" data-reminder-id="'+esc(id)+'" aria-pressed="'+active+'">'+(active?"🔔 Aviso activo":"🔔 Recordarme · 5 min antes")+'</button></div>';
}
function setupReminderInteractions(){
 if(reminderInteractionsBound)return;
 reminderInteractionsBound=true;
 document.addEventListener("click",async event=>{
  const button=event.target.closest("[data-reminder-action]");if(!button)return;
  const id=button.dataset.reminderId,match=reminderEventIndex.get(id),action=button.dataset.reminderAction;
  if(!match){showReminderToast("Actualiza la agenda y vuelve a intentarlo.");return}
  const start=eventStartInstant(match);if(!start){showReminderToast("Este partido no tiene hora de inicio disponible.");return}
  const record={id,title:match.strEvent||match.title||"Partido deportivo",startAt:start.toISOString(),league:match.strLeague||match.strSport||"Deporte",platform:confirmedTransmission(match).join(", ")||match.strTVStation||match._providerName||""};
  if(action==="calendar"){downloadReminderCalendar(record);return}
  const rows=readSavedReminders(),index=rows.findIndex(r=>r.id===id);
  if(index>=0){rows.splice(index,1);writeSavedReminders(rows);button.classList.remove("active");button.setAttribute("aria-pressed","false");button.textContent="🔔 Recordarme · 5 min antes";showReminderToast("Recordatorio eliminado.");return}
  if(!("Notification" in window)){showReminderToast("Este navegador no permite notificaciones. Usa «Calendario» para recibir el aviso.");return}
  let permission=Notification.permission;
  if(permission==="default"){try{permission=await Notification.requestPermission()}catch{permission="denied"}}
  if(permission!=="granted"){showReminderToast("Activa las notificaciones del navegador o usa «Calendario».");return}
  rows.push(record);writeSavedReminders(rows);button.classList.add("active");button.setAttribute("aria-pressed","true");button.textContent="🔔 Aviso activo";
  checkScheduledReminders();showReminderToast("Te avisaremos 5 minutos antes del partido.");
 });
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")checkScheduledReminders()});
 window.addEventListener("focus",checkScheduledReminders);
 if(!reminderTicker)reminderTicker=setInterval(checkScheduledReminders,15000);
 checkScheduledReminders();
}
function checkScheduledReminders(){
 if(!("Notification" in window)||Notification.permission!=="granted")return;
 const now=Date.now(),rows=readSavedReminders(),keep=[];let changed=false;
 for(const r of rows){
  const start=new Date(r.startAt).getTime();if(!Number.isFinite(start)||now>=start){changed=true;continue}
  if(!r.notified&&now>=start-5*60*1000){
   r.notified=true;changed=true;
   const title="Comienza en 5 minutos: "+r.title,body=[r.league,r.platform].filter(Boolean).join(" • ");
   const options={body,tag:r.id,data:{url:location.href}};
   const deliver=async()=>{
    try{
     if("serviceWorker" in navigator){const reg=await navigator.serviceWorker.ready;if(reg&&typeof reg.showNotification==="function"){await reg.showNotification(title,options);return}}
     new Notification(title,options);
    }catch(err){console.warn("No se pudo mostrar la notificación",err)}
   };
   deliver();
  }
  keep.push(r);
 }
 if(changed)writeSavedReminders(keep);
}
function icsEscape(value){return String(value||"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}
function icsUtc(date){return date.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"")}
function downloadReminderCalendar(record){
 const start=new Date(record.startAt);if(!Number.isFinite(start.getTime())){showReminderToast("No se pudo leer la hora del partido.");return}
 const end=new Date(start.getTime()+2*60*60*1000),now=new Date();
 const rows=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//CodeXaStacio//TV Listing App//ES","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+icsEscape(record.id)+"@tv-listing-app","DTSTAMP:"+icsUtc(now),"DTSTART:"+icsUtc(start),"DTEND:"+icsUtc(end),"SUMMARY:"+icsEscape(record.title),"DESCRIPTION:"+icsEscape([record.league,record.platform].filter(Boolean).join(" • ")),"BEGIN:VALARM","TRIGGER:-PT5M","ACTION:DISPLAY","DESCRIPTION:El partido empieza en 5 minutos","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
 const blob=new Blob([rows],{type:"text/calendar;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download=(record.title||"partido").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".ics";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 showReminderToast("Calendario descargado con aviso 5 minutos antes. Ábrelo para guardarlo.");
}
function combatFilterControls(){
 if(state.sport!==COMBAT_CATEGORY)return "";
 const options=[["Todos","Todos"],["BOXEO","Boxeo"],["UFC","UFC"],["MMA","MMA"],["BARE KNUCKLE","BKFC / BKB"]];
 return '<nav class="combat-filter-tabs" aria-label="Tipos de deportes de combate">'+options.map(([key,label])=>
  '<button type="button" data-combat-filter="'+key+'" class="combat-filter-chip'+(combatFilter===key?" active":"")+'" aria-pressed="'+(combatFilter===key)+'">'+label+'</button>'
 ).join("")+'</nav>';
}
function scheduleCards(){
 const intro=combatFilterControls()+footballLeagueSelector()+(state.sport==="Champions League"?championsIntro():"")+(state.sport==="Fútbol"&&soccerFeedFailures.size?'<div class="notice">Cobertura parcial: algunas fuentes no respondieron. Reintenta más tarde.</div>':""),controls=scheduleFilterControls();
 const rows=scheduleEvents.filter(scheduleMatchesFilters);
 if(!rows.length)return intro+controls+'<div class="notice">'+(scheduleFilters.favoritesOnly&&!favoriteTeams().length?'Agrega equipos favoritos desde los botones ☆ de cada partido. ':state.sport==="Champions League"&&championsFeedFailed?'Fuente no disponible. Consulta el calendario oficial. ':state.sport==="MLB"&&mlbFeedFailed?'No se pudo consultar el calendario MLB. Reintenta o consulta MLB.com. ':state.sport==="MLB"?'No hay partidos MLB programados en este período. Fuera de temporada es normal que no haya encuentros. ':'No hay partidos que coincidan con estos filtros. ')+(scheduleFilters.favoritesOnly?'Desactiva “Solo favoritos” o sigue equipos desde sus partidos.':'Prueba otro período o cambia los filtros.')+'</div>';
 return intro+controls+'<div class="schedule-list">'+rows.map(e=>'<article class="schedule-card searchable" data-combat-type="'+esc(combatCategory(e))+'" data-search="'+esc(((e.strEvent||"")+" "+(e.strLeague||"")+" "+(e.strSport||"")+" "+(e.strHomeTeam||"")+" "+(e.strAwayTeam||"")+" "+confirmedTransmission(e).join(" ")).toLowerCase())+'">'+matchupVisual(e,true)+'<div class="schedule-info"><div class="row"><span class="badge">'+esc(leagueKey(e)||e.strSport||"DEPORTE")+'</span><span class="small muted">'+esc([e.dateEvent,e.strTime].filter(Boolean).join(" • "))+'</span></div><h3>'+esc(e.strEvent||"Evento deportivo")+'</h3>'+scoreBadge(e)+'<div class="small muted">'+esc(e.strLeague||"")+(e._managed?(e._verified?" • VERIFICADO":" • ADMIN"):e._combatOfficial?" • Cartelera del organizador":"")+'</div>'+(e._combatOfficial?'<div class="combat-official-info">Horario y disponibilidad de transmisión por confirmar</div>':"")+transmissionStateBadge(e)+watchBadges(e)+favoriteTeamActions(e)+reminderActions(e)+shareEventActions(e)+'</div></article>').join("")+'</div>';
}

const BOXING_SCHEDULE_URL="https://www.boxingscene.com/schedule";
const BOXING_SCHEDULE=[
 ["2026-10-17","Daniel Dubois vs Fabio Wardley","London, DAZN","DAZN"],
 ["2026-10-17","Sebastian Fundora vs Ermal Hadribeaj","Las Vegas, DAZN / TNT","DAZN"],
 ["2026-10-24","Dalton Smith vs Alberto Puello","Sheffield, DAZN","DAZN"],
 ["2026-10-24","Emanuel Navarrete vs O'Shaquie Foster","San Antonio, DAZN","DAZN"],
 ["2026-10-31","Canelo Alvarez vs Christian Mbilli","Riyadh, DAZN PPV","DAZN"],
 ["2026-11-07","Chris Billam-Smith vs Cheavon Clarke","London, Paramount+","Paramount+"],
 ["2026-11-08","Alycia Baumgardner vs Elif Nur Turhan","Arlington, ESPN","ESPN"],
 ["2026-11-20","Gabriela Fundora vs Jasmina Zapotoczna","Indio, California • DAZN","DAZN"],
 ["2026-11-28","Agit Kabayel vs Nelson Hysa","Düsseldorf, Alemania • DAZN","DAZN"],
 ["2026-12-04","Adam Azim vs Gabriel Gollaz Valenzuela","Londres • DAZN","DAZN"]
].map((row,index)=>{
 const [dateEvent,strEvent,details,platform]=row,parts=strEvent.split(" vs ");
 return {idEvent:"espn-boxing-"+dateEvent+"-"+index,strEvent,strHomeTeam:parts[0],strAwayTeam:parts[1],strSport:"Boxing",strLeague:"Boxeo • "+details,dateEvent,strTime:"Hora por confirmar · RD",_boxingSchedule:true,_espn:true,_watchOptions:platform?[platform]:[],_sourceUrl:BOXING_SCHEDULE_URL};
});
// Upcoming bare-knuckle cards checked against their organizers on 2026-11-18.
// Do not fabricate regional start times or broadcaster rights.
const BARE_KNUCKLE_EVENTS=[
 ["2026-11-20","BKFC","BKFC Fight Night Myrtle Beach","Keith Richardson","Joshua Oxendine","https://www.bkfc.com/events"],
 ["2026-11-21","BKB","Bally's Fight Night Burbank","Hank Lundy","Jairo Santos","https://bkbbareknuckle.com/schedule/bkb-burbank-ballys-show/"],
 ["2026-12-04","BKFC","BKFC Fight Night Hershey","Pague","Richman","https://www.bkfc.com/events"],
 ["2026-12-11","BKFC","BKFC 97 Hollywood","Henry","Collard","https://www.bkfc.com/events"]
].map(([dateEvent,org,eventName,home,away,source])=>({
 idEvent:"official-"+org.toLowerCase()+"-"+dateEvent,
 strEvent:eventName+" • "+home+" vs "+away,
 strHomeTeam:home,strAwayTeam:away,strSport:"Bare Knuckle Boxing",
 strLeague:org+" • "+eventName,dateEvent,strTime:"Hora por confirmar · RD",
 strStatus:"SCHEDULED",_sourceUrl:source,_combatOfficial:true
}));
function boxingGames(offsets,responses){
 const start=dateKey(Math.min(...offsets)),end=dateKey(Math.max(...offsets));
 const live=responses.flatMap(x=>x?.events||[]).filter(e=>e?.strEvent&&combatCategory(e)==="BOXEO").map(e=>({...e,_boxingFeed:true}));
 const curated=BOXING_SCHEDULE.filter(e=>e.dateEvent>=start&&e.dateEvent<=end);
 return [...new Map([...live,...curated].map(e=>[combatEventKey(e),e])).values()];
}
function combatEvents(offsets,responses=[],espnRows=[]){
 const start=dateKey(Math.min(...offsets)),end=dateKey(Math.max(...offsets));
 const bare=BARE_KNUCKLE_EVENTS.filter(e=>e.dateEvent>=start&&e.dateEvent<=end);
 const boxing=boxingGames(offsets,responses);
 const other=responses.flatMap(x=>x?.events||[]).filter(e=>e?.strEvent&&["UFC","MMA","BARE KNUCKLE"].includes(combatCategory(e)));
 const ufc=espnRows.filter(e=>e?.strEvent&&["UFC","MMA"].includes(combatCategory(e)));
 const found=new Map();
 for(const e of [...ufc,...bare,...boxing,...other]){
  const date=sliderLocalDate(e);
  if(date<start||date>end)continue;
  const key=combatEventKey(e);
  if(!found.has(key))found.set(key,e);
 }
 return [...found.values()].sort((a,b)=>String(a.strTimestamp||a.dateEvent).localeCompare(String(b.strTimestamp||b.dateEvent)));
}

function setupScheduleAutoRefresh(){
 if(!scheduleRefreshTimer)scheduleRefreshTimer=setInterval(()=>{
  if((state.view==="schedule"||state.view==="favorites")&&document.visibilityState==="visible")loadSchedule(true);
 },300000);
 if(!scheduleRefreshBound){
  scheduleRefreshBound=true;
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&(state.view==="schedule"||state.view==="favorites"))loadSchedule(true)});
  window.addEventListener("online",()=>{if(state.view==="schedule"||state.view==="favorites")loadSchedule(true)});
 }
}
async function loadSchedule(silent=false){
 const box=document.getElementById("scheduleDynamic")||(state.view==="favorites"?document.getElementById("favoriteScheduleDynamic"):null);
 if(!box)return;
 const favoritesView=state.view==="favorites",requestId=++scheduleRequestId,selected=favoritesView?"Todos":state.sport,range=favoritesView?"week":scheduleRange;
 if(!silent&&!box.querySelector(".schedule-card"))box.innerHTML='<div class="notice">Cargando agenda deportiva…</div>';
 const updated=document.getElementById("scheduleUpdated");
 if(updated)updated.textContent="Actualizando feeds…";
 const offsets=range==="today"?[0]:range==="tomorrow"?[1]:Array.from({length:range==="month"?30:7},(_,i)=>i);
 const allSports=selected==="Todos";
 const includeUcl=allSports||selected==="Fútbol"||selected==="Champions League";
 const includeMlb=allSports||selected==="MLB";
 const includeNhl=allSports||selected==="NHL";
 const includeBoxing=allSports||[COMBAT_CATEGORY,"Boxeo","UFC/MMA","BKFC/BKB"].includes(selected);
 const espnKeys=allSports?Object.keys(ESPN_SPORT_FEEDS).filter(key=>key!=="NHL"&&key!=="MLB"):
  selected==="NFL"?["NFL"]:selected==="NBA"?["NBA"]:(selected===COMBAT_CATEGORY||selected==="UFC/MMA")?["UFC"]:
  selected==="NCAA"?["NCAA"]:selected==="Tenis"?["TENIS"]:selected==="Fórmula 1"?["F1"]:selected==="Fútbol"?["SOCCER"]:[];
 try{
  const useSportsDb=!["Champions League","MLB","NHL"].includes(selected);
  const externalPromise=useSportsDb
   ?Promise.all(offsets.map(n=>fetch("https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d="+dateKey(n)).then(r=>r.ok?r.json():null).catch(()=>null)))
   :Promise.resolve([]);
  const startDate=new Date();startDate.setHours(0,0,0,0);
  startDate.setDate(startDate.getDate()+(range==="tomorrow"?1:0));
  const endDate=new Date(startDate);endDate.setDate(endDate.getDate()+(range==="month"?30:range==="week"?7:1));
  const dbPromise=sb.from("events").select("id,provider_id,channel_id,title,sport,starts_at,region,rights_scope,verified,status").gte("starts_at",startDate.toISOString()).lt("starts_at",endDate.toISOString()).order("starts_at");
  const [rs,db,mlb,nhl,ucl,espn]=await Promise.all([
   externalPromise,
   dbPromise,
   includeMlb?mlbGames(offsets).catch(e=>{console.warn("MLB feed",e);return []}):Promise.resolve([]),
   includeNhl?nhlGames(offsets).catch(e=>{console.warn("NHL feed",e);return []}):Promise.resolve([]),
   includeUcl?championsGames(offsets):Promise.resolve([]),
   Promise.all(espnKeys.map(key=>espnGames(offsets,key))).then(groups=>groups.flat())
  ]);
  if(requestId!==scheduleRequestId||(state.view!=="schedule"&&state.view!=="favorites")||(state.view==="schedule"&&(state.sport!==selected||scheduleRange!==range)))return;
  const managed=(db.data||[]).map(x=>{
   const d=x.starts_at?new Date(x.starts_at):null;
   return {strEvent:x.title,strSport:x.sport||"Sports",strTimestamp:x.starts_at,dateEvent:d?rdDateKey(d):"",strTime:d?d.toLocaleTimeString("es-DO",{timeZone:"America/Santo_Domingo",hour:"2-digit",minute:"2-digit"})+" RD":"",strLeague:x.region||x.rights_scope||"",_managed:true,_verified:!!x.verified,_providerName:providers.find(p=>String(p.id)===String(x.provider_id))?.name||"",_channelName:channels.find(ch=>String(ch.id)===String(x.channel_id))?.name||""};
  });
  const boxing=includeBoxing?combatEvents(offsets,rs,espn):[];
  const external=rs.flatMap(x=>x?.events||[]).filter(e=>e.strEvent)
   .filter(e=>!sportMatches(e,"MLB")&&(!nhl.length||!sportMatches(e,"NHL"))&&(!includeBoxing||!combatCategory(e))&&!(ucl.length&&isChampionsLeague(e)));
  const espnMatchKey=e=>{
   const date=String(e.dateEvent||"");
   const sides=[e.strHomeTeam,e.strAwayTeam].filter(Boolean).map(x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,"")).sort();
   return date+"|"+(sides.length===2?sides.join("|"):String(e.strEvent||"").toLowerCase().replace(/[^a-z0-9]/g,""));
  };
  const primaryIds=new Set(espn.map(espnMatchKey));
  const fallback=external.filter(e=>{
   if(!espnKeys.length)return true;
   const label=String(e.strEvent||"").toLowerCase().replace(/[^a-z0-9]/g,"");
   return !primaryIds.has(espnMatchKey(e))&&!primaryIds.has(String(e.dateEvent||"")+"|"+label);
  });
  scheduleEvents=[...managed,...fallback,...mlb,...nhl,...ucl,...boxing,...espn.filter(e=>!includeBoxing||!combatCategory(e))]
   .sort((a,b)=>String(a.strTimestamp||a.dateEvent||"").localeCompare(String(b.strTimestamp||b.dateEvent||"")))
   ;
  checkTransmissionAnnouncements(scheduleEvents);renderFavoriteHome(); const target=document.getElementById("scheduleDynamic");
  if(target){
   target.innerHTML=scheduleCards(); bindScheduleFilterControls(); bindGlobalSearch();
   const fl=document.getElementById("footballLeague");
   if(fl)fl.onchange=()=>{
    footballLeague=fl.value;
    const node=document.getElementById("scheduleDynamic");
    if(node){node.innerHTML=scheduleCards();bindScheduleFilterControls();bindGlobalSearch();}
    const next=document.getElementById("footballLeague");
    if(next)next.onchange=fl.onchange;
   };
  }
  if(updated)updated.textContent="Actualizado "+new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
 }catch(e){
  if(requestId!==scheduleRequestId)return;
  if(!silent||!scheduleEvents.length)box.innerHTML='<div class="danger">No fue posible cargar la programación en este momento.</div>';
  if(updated)updated.textContent=scheduleEvents.length?"Se muestran los últimos datos disponibles":"Sin conexión al feed";
 }
}

function heroSlider(){return `<section class="sports-slider daily-slider" aria-label="Eventos deportivos de hoy"><div class="daily-slider-heading"><div><span class="daily-kicker">AGENDA DEL DÍA</span><h2>Eventos deportivos de hoy</h2><p id="dailySliderSummary">Boxeo · UFC · MMA · BKFC/BKB · MLB · NFL · NHL · Fórmula 1 · Champions League y soccer destacado</p></div><span id="dailySliderCount" class="daily-count">Cargando…</span></div><button id="slidePrev" class="slide-btn prev" aria-label="Evento anterior">‹</button><div id="sportsHero" class="hero-slide"><div class="daily-event-card"><div class="daily-card-body"><span class="badge">AGENDA DEL DÍA</span><h3>Cargando eventos deportivos…</h3></div></div></div><button id="slideNext" class="slide-btn next" aria-label="Siguiente evento">›</button></section>`}
function content(){
 const filteredChannels=state.sport==="Todos"?channels:channels.filter(c=>c.sports.includes(state.sport));
 const filteredEvents=state.sport==="Todos"?events:events.filter(e=>e.sport===state.sport);
 if(state.view==="schedule"&&!canView("schedule"))return '<div class="access-denied"><h2>Programación restringida</h2><p class="muted">Tu cuenta no tiene acceso a esta sección.</p></div>';
 if(state.view==="channels"&&!canView("channels"))return '<div class="access-denied"><h2>Canales restringidos</h2><p class="muted">Tu cuenta no tiene acceso a esta sección.</p></div>';
 if(state.view==="leagues"&&!canView("leagues"))return '<div class="access-denied"><h2>Ligas restringidas</h2><p class="muted">Tu cuenta no tiene acceso a esta sección.</p></div>';
 if(state.view==="install")return installPanel(); if(state.view==="schedule")return '<div class="top"><div><h2>'+(state.sport==="Todos"?"Programación deportiva":"Programación • "+esc(state.sport))+'</h2><p class="muted">Partidos de la categoría seleccionada. Se actualizan automáticamente cada 5 minutos. <span id="scheduleUpdated" aria-live="polite"></span></p></div><input id="search" type="search" class="input" style="max-width:340px" placeholder="Busca equipo, deporte, liga, canal o plataforma…"></div>'+chips()+scheduleControls()+'<div id="scheduleDynamic"><div class="notice">Cargando agenda deportiva…</div></div>';
 if(state.view==="channels")return '<h2>Canales DISH</h2><p class="muted">Canales deportivos destacados en 110°W / 119°W.</p><div class="section-search"><input id="search" type="search" class="input" placeholder="Busca equipo, deporte, liga, canal o plataforma…"></div>'+chips()+channelCards(filteredChannels);
 if(state.view==="leagues")return '<h2>Ligas y deportes</h2><p class="muted">Accesos rápidos a la programación.</p><div class="section-search"><input id="search" type="search" class="input" placeholder="Busca equipo, deporte, liga, canal o plataforma…"></div>'+chips()+eventCards(filteredEvents);
 if(state.view==="favorites")return '<div class="section-search"><input id="search" type="search" class="input" placeholder="Busca equipo, deporte, liga, canal o plataforma…"></div><div id="favoriteHome">'+favoriteHomeSection()+'</div><div id="favoriteScheduleDynamic" class="notice">Cargando partidos de tus equipos…</div>';
 const finder=currentProfile?.can_search===false?'<div class="finder"><div><h2>Encuentra <span>tus deportes</span></h2><p class="muted">La búsqueda está restringida para esta cuenta.</p></div></div>':'<div class="finder"><div><h2>Encuentra <span>tus deportes</span></h2><p class="muted">Busca canales, deportes y plataformas</p></div><div class="finder-search"><input id="search" type="search" class="input" placeholder="Busca equipo, deporte, liga, canal o plataforma…"></div></div>';
 const providerSection=canView("providers")?'<h2>Plataformas digitales</h2>'+providerCards():"";
 const channelSection=canView("channels")?'<div class="section-title"><h2>Canales destacados</h2><span class="small muted">Ahora y próximos deportes</span></div>'+channelFilters()+channelCards(filteredChannels):"";
 return heroSlider()+finder+chips()+providerSection+channelSection
}

function navIcon(view){
 const paths={
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  schedule:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  channels:'<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M9 3.5v17M15 3.5v17M3.5 9h17M3.5 15h17"/>',
  leagues:'<path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4M12 13v5M8 21h8M10 18h4"/>',
  favorites:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
  install:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  account:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>'
 };
 return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(paths[view]||'')+'</svg>';
}
function mobileNav(){
 const items=[["home","Inicio"],["schedule","Agenda"],["channels","Canales"],["leagues","Ligas"],["favorites","Favoritos"],["install","Instalar"],["account","Cuenta"]].filter(([v])=>v==="home"||v==="account"||v==="install"||canView(v));
 return '<nav class="mobile-nav" aria-label="Navegación móvil">'+items.map(x=>'<button data-view="'+x[0]+'" class="'+(state.view===x[0]?"active":"")+'" aria-label="'+x[1]+'"><i class="nav-icon">'+navIcon(x[0])+'</i><span>'+x[1]+'</span></button>').join("")+'</nav>'
}

function dashboard(){
 if(!currentUser){login();return}
 if(!canView(state.view))state.view="home";
 const accountLabel=currentProfile?.username||"Mi cuenta";
 app.innerHTML='<main class="wrap"><header class="top app-head"><div class="cx-logo"><span class="cx-symbol">CX</span><span class="cx-word"><span>Code<b>X</b>aStacio</span><small>TV GUIDE</small></span></div><div class="head-slogan" aria-label="Todo el deporte. Una sola guía."><img class="slogan-banner-art" src="./assets/tv-listing-sports-banner.jpg?v=96" alt="" aria-hidden="true" decoding="async"><div class="slogan-marquee"><div class="slogan-track"><div class="slogan-copy"><strong>Todo el deporte.</strong><span>Una sola guía.</span></div><div class="slogan-copy" aria-hidden="true"><strong>Todo el deporte.</strong><span>Una sola guía.</span></div><div class="slogan-copy" aria-hidden="true"><strong>Todo el deporte.</strong><span>Una sola guía.</span></div></div></div>'+languageToggleButton()+'</div><div class="account-menu-wrap"><button id="account" class="btn primary account-menu-trigger" aria-label="Abrir menú de cuenta" title="Menú de cuenta" aria-haspopup="true" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span class="sr-only">Menú de cuenta</span></button><div id="accountMenu" class="account-menu hidden"><div class="account-menu-user"><strong>'+esc(accountLabel)+'</strong><small>'+esc(currentUser.email||"")+'</small></div><button id="menuProfile">⚙ Ajustes</button>'+(currentProfile?.role==="admin"?'<button id="menuAdmin">◆ Control Center</button>':"")+'<button id="menuLogout">↪ Cerrar sesión</button></div></div></header>'+nav()+'<section class="panel">'+content()+'</section>'+mobileNav()+'<footer class="footer">TV Listing App • CodeXaStacio • v84 • Sports</footer><a class="whatsapp-float" href="https://wa.me/18097777117?text=Hola%2C%20necesito%20mas%20informacion%21" target="_blank" rel="noopener" aria-label="Iniciar conversación por WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.3 11.6a8.3 8.3 0 0 1-12.2 7.3L3 20l1.2-4.8a8.3 8.3 0 1 1 16.1-3.6Z"/><circle cx="8.6" cy="11.8" r=".85"/><circle cx="12" cy="11.8" r=".85"/><circle cx="15.4" cy="11.8" r=".85"/></svg><span>Hola, necesito más información!</span></a></main>';
 bind();
}


let globalSearchQuery="",globalSearchRecords=[],globalSearchClickBound=false;
function normalizeSearchText(value){
 return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/\+/g," plus ").replace(/[^a-z0-9#]+/g," ").trim().replace(/\s+/g," ");
}
function expandSearchCorpus(value){
 return normalizeSearchText(value).replace(/\b(?:chivas(?: de)? guadalajara|cd guadalajara|club deportivo guadalajara|guadalajara|chivas)\b/g,"chivas guadalajara cd club deportivo").replace(/\blos angeles\b/g,"los angeles la").replace(/\bnew york\b/g,"new york ny").replace(/\bsan francisco\b/g,"san francisco sf").replace(/\bkansas city\b/g,"kansas city kc").replace(/\bnew england\b/g,"new england ne").replace(/\bgreen bay\b/g,"green bay gb").replace(/\btampa bay\b/g,"tampa bay tb").replace(/\bnew orleans\b/g,"new orleans no").replace(/\blas vegas\b/g,"las vegas lv");
}
const SEARCH_SYNONYMS={
 "football americano":["american football","nfl"],"futbol americano":["american football","nfl"],"american football":["football americano","nfl"],"football":["american football","nfl"],"nfl":["american football","football americano"],
 "baloncesto":["basketball","nba"],"basketball":["baloncesto","nba"],"nba":["basketball","baloncesto"],
 "beisbol":["baseball","mlb"],"baseball":["beisbol","mlb"],"mlb":["baseball","beisbol"],
 "hockey":["ice hockey","nhl"],"ice hockey":["hockey","nhl"],"nhl":["hockey","ice hockey"],
 "futbol":["soccer","champions league"],"soccer":["futbol"],"champions":["champions league","ucl"],"ucl":["champions league"],
 "artes marciales":["mma","ufc"],"mma":["ufc","artes marciales"],"ufc":["mma"],
 "tenis":["tennis","atp","wta"],"tennis":["tenis","atp","wta"],
 "formula 1":["f1","formula one"],"f1":["formula 1","formula one"],
 "paramount":["paramount plus"],"paramount plus":["paramount"],
 "disney":["disney plus","espn"],"disney plus":["disney"],"espn":["disney plus"],
 "dazn":["dazn"],"netflix":["netflix"],"boxeo":["boxing","peleas","boxeo profesional"],"boxing":["boxeo"],"dish":["dish network","canal dish"]
};
function searchTextMatches(query,value){
 const q=normalizeSearchText(query).replace(/\b(?:vs|versus|contra)\b/g," ").trim().replace(/\s+/g," "),haystack=expandSearchCorpus(value);
 if(!q)return true;
 const variants=[q,...(SEARCH_SYNONYMS[q]||[])];
 return variants.some(variant=>{
  const v=normalizeSearchText(variant);
  return v&&(haystack.includes(v)||v.split(" ").filter(Boolean).every(word=>haystack.includes(word)));
 });
}
function globalSearchData(){
 const records=[],seenEvents=new Set();
 const eventRows=[...scheduleEvents,...sliderEvents,netflixUpcomingEvent()].filter(Boolean);
 for(const e of eventRows){
  const key=transmissionEventKey(e);if(seenEvents.has(key))continue;seenEvents.add(key);
  const networks=[...(Array.isArray(e._watchOptions)?e._watchOptions:[]),confirmedTransmission(e),e._providerName,e._channelName,e.strTVStation,e.strChannel,e.strBroadcast].flat().filter(Boolean).join(" ");
  records.push({type:"event",key,title:e.strEvent||"Evento deportivo",meta:[leagueKey(e),e.strLeague,e.strSport,e.dateEvent,e.strTime,e.strStatus,networks,e.strHomeTeam,e.strAwayTeam].filter(Boolean).join(" • "),event:e});
 }
 const seenChannels=new Set();
 for(const c of channels){
  const key=String(c.n||c.name);if(seenChannels.has(key))continue;seenChannels.add(key);
  const e=channelEvent(c);
  records.push({type:"channel",key,title:c.name,meta:["Canal "+c.n,"CH "+c.n,...(c.sports||[]),e?.strEvent||""].filter(Boolean).join(" • "),channel:c});
 }
 const serviceNames=[...new Set([...providers.map(p=>p.name),...["DISH","ESPN","ESPN+","Disney+","Disney+ Premium","DAZN","Netflix","Paramount+","Prime Video","Peacock","Apple TV+"]])];
 for(const name of serviceNames)records.push({type:"platform",key:name,title:name,meta:(providers.find(p=>p.name===name)?.tag||"Plataforma / señal deportiva")+" • Buscar eventos disponibles"});
 const sports=[["NFL","Fútbol americano"],["NBA","Baloncesto"],["MLB","Béisbol"],["NHL","Hockey"],["Champions League","UEFA • fútbol"],["Fútbol","Soccer • fútbol"],["Tenis","Tennis • ATP • WTA"],[COMBAT_CATEGORY,"Boxeo profesional y UFC • artes marciales mixtas"],["NCAA","College sports"],["Fórmula 1","F1 • motorsport"]];
 for(const [name,aliases] of sports)records.push({type:"sport",key:name,title:name,meta:aliases+" • Categoría deportiva",sport:name});
 for(const e of events)records.push({type:"sport",key:e.sport,title:e.title,meta:[e.sport,e.network,e.channel,e.status,"Categoría deportiva"].filter(Boolean).join(" • "),sport:e.sport});
 return records;
}
function globalSearchPanel(query){
 const q=normalizeSearchText(query);
 if(q.length<2&&!(q&&/^\d+$/.test(q)))return '<div class="search-hint">Escribe al menos 2 caracteres. Puedes buscar equipos, deportes, ligas, canales, números o plataformas.</div>';
 globalSearchRecords=globalSearchData().filter(r=>searchTextMatches(q,r.title+" "+r.meta));
 const groups=[["event","Partidos y eventos","📅"],["channel","Canales DISH","📺"],["platform","Plataformas y señales","▶"],["sport","Deportes y ligas","🏆"]];
 const total=globalSearchRecords.length;
 if(!total)return '<div class="search-empty">No encontramos coincidencias. Prueba con el equipo, una abreviatura, el canal o la plataforma.</div>';
 const renderGroup=([type,title,icon])=>{
  const rows=globalSearchRecords.filter(r=>r.type===type).slice(0,4);if(!rows.length)return "";
  return '<section class="search-result-group"><h3>'+icon+' '+title+'</h3>'+rows.map(r=>{
   const attrs=type==="event"&&r.event?' data-search-event="'+esc(r.key)+'"':type==="channel"?' data-search-channel="'+esc(r.key)+'"':type==="platform"?' data-search-platform="'+esc(r.key)+'"':type==="sport"?' data-search-sport="'+esc(r.key)+'"':"";
   return '<button type="button" class="search-result-item"'+attrs+'><strong>'+esc(r.title)+'</strong><small>'+esc(r.meta)+'</small></button>';
  }).join("")+'</section>';
 };
 return '<div class="search-result-heading"><strong>Resultados para “'+esc(query)+'”</strong><span>'+total+' coincidencia'+(total===1?"":"s")+'</span></div>'+groups.map(renderGroup).join("");
}
function applyGlobalSearch(input){
 const query=input.value.trim();globalSearchQuery=input.value;
 let panel=document.getElementById("globalSearchResults");
 if(!panel){
  panel=document.createElement("div");panel.id="globalSearchResults";panel.className="global-search-results hidden";
  const host=input.closest(".finder")||input.closest(".top")||input.closest(".section-search")||input.parentElement;
  host.insertAdjacentElement("afterend",panel);
 }
 const normalized=normalizeSearchText(query),usable=normalized.length>=2||/^\d+$/.test(normalized);
 panel.innerHTML=query?(usable?globalSearchPanel(query):'<div class="search-hint">Escribe al menos 2 caracteres para buscar.</div>'):"";
 panel.classList.toggle("hidden",!query);
 document.querySelectorAll(".searchable").forEach(node=>node.classList.toggle("hidden",usable&&!searchTextMatches(query,node.dataset.search||node.textContent||"")));
}
function bindGlobalSearch(){
 const input=document.getElementById("search");if(!input)return;
 input.placeholder="Busca equipo, deporte, liga, canal o plataforma…";
 input.value=globalSearchQuery;
 input.oninput=()=>applyGlobalSearch(input);
 if(globalSearchQuery)applyGlobalSearch(input);
}
function openGlobalSearchResult(event){
 const eventButton=event.target.closest("[data-search-event]");
 const channelButton=event.target.closest("[data-search-channel]");
 const platformButton=event.target.closest("[data-search-platform]");
 const sportButton=event.target.closest("[data-search-sport]");
 if(!eventButton&&!channelButton&&!platformButton&&!sportButton)return;
 if(eventButton){
  const row=globalSearchRecords.find(r=>r.type==="event"&&r.key===eventButton.dataset.searchEvent);
  if(!row?.event)return;
  const k=leagueKey(row.event);
  state.sport=k==="UCL"?"Champions League":k==="NFL"?"NFL":k==="NBA"?"NBA":k==="MLB"?"MLB":k==="NHL"?"NHL":k==="BOXEO"||k==="UFC/MMA"?COMBAT_CATEGORY:k==="TENIS"?"Tenis":k==="F1"?"Fórmula 1":k==="NCAA"?"NCAA":"Todos";
  state.view="schedule";scheduleRange="month";dashboard();return;
 }
 if(channelButton){const row=globalSearchRecords.find(r=>r.type==="channel"&&r.key===channelButton.dataset.searchChannel);state.view="channels";state.sport="Todos";channelFilter="Todos";if(row?.channel)globalSearchQuery=row.channel.name;dashboard();return}
 if(platformButton){const name=platformButton.dataset.searchPlatform||"";globalSearchQuery=name;if(normalizeSearchText(name)==="dish"){state.view="channels";state.sport="Todos";channelFilter="Todos";dashboard();return}state.view="home";state.sport="Todos";dashboard();setTimeout(()=>document.getElementById("providerGrid")?.scrollIntoView({behavior:"smooth",block:"center"}),100);return}
 if(sportButton){const name=sportButton.dataset.searchSport;state.view="schedule";state.sport=name;scheduleRange=name==="Champions League"?"month":"week";dashboard()}
}

function bind(){
 setupReminderInteractions(); setupFavoriteInteractions();
 if(!globalSearchClickBound){globalSearchClickBound=true;document.addEventListener("click",openGlobalSearchResult)}
 const accountBtn=document.getElementById("account"),menu=document.getElementById("accountMenu");
 if(accountBtn&&menu){accountBtn.onclick=e=>{e.stopPropagation();menu.classList.toggle("hidden");accountBtn.setAttribute("aria-expanded",String(!menu.classList.contains("hidden")))};menu.onclick=e=>e.stopPropagation();setTimeout(()=>document.addEventListener("click",()=>{menu.classList.add("hidden");accountBtn.setAttribute("aria-expanded","false")},{once:true}),0)}
 const profileBtn=document.getElementById("menuProfile");if(profileBtn)profileBtn.onclick=accountPanel;
 const installBtn=document.getElementById("installAppButton");if(installBtn)installBtn.onclick=installTvListingApp; const logoutBtn=document.getElementById("menuLogout");if(logoutBtn)logoutBtn.onclick=logout;
 const ma=document.getElementById("menuAdmin");if(ma)ma.onclick=adminControlCenter;
 document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{if(b.dataset.view==="account")return accountPanel();if(!canView(b.dataset.view))return;state.view=b.dataset.view;dashboard()});
 document.querySelectorAll("[data-sport]").forEach(b=>b.onclick=()=>{
   const wasSchedule=state.view==="schedule";
   state.sport=b.dataset.sport;
   if(state.sport==="Fútbol")footballLeague="Todas";
   if(canView("schedule")){
    state.view="schedule";
    if(state.sport==="Champions League"||state.sport==="Boxeo"||state.sport===COMBAT_CATEGORY||state.sport==="BKFC/BKB")scheduleRange="month";
    else if(!wasSchedule)scheduleRange=state.sport==="Todos"?"week":"month";
   }
   dashboard();
  });
 const fl=document.getElementById("footballLeague");if(fl)fl.onchange=()=>{footballLeague=fl.value;const box=document.getElementById("scheduleDynamic");if(box)box.innerHTML=scheduleCards()};
 document.querySelectorAll("[data-channel-filter]").forEach(b=>b.onclick=()=>{channelFilter=b.dataset.channelFilter;dashboard()});
 document.querySelectorAll("[data-range]").forEach(b=>b.onclick=()=>{scheduleRange=b.dataset.range;dashboard()});
  document.querySelectorAll("[data-ucl-open]").forEach(b=>b.onclick=()=>{state.view="schedule";state.sport="Champions League";scheduleRange="month";dashboard()});
 if(state.view==="schedule"&&canView("schedule")){setupScheduleAutoRefresh();loadSchedule();}
 if(state.view==="favorites"){setupScheduleAutoRefresh();loadSchedule();}
 setupSlider();
 bindGlobalSearch();
}

function isNetflixNflEvent(e){
 const sport=String([e?.strSport,e?.strLeague].join(" ")).toLowerCase();
 const game=String([e?.strHomeTeam,e?.strAwayTeam,e?.strEvent].join(" ")).toLowerCase();
 const date=String(e?.dateEvent||e?.strTimestamp||"").slice(0,10);
 if(!/nfl|american football/.test(sport))return false;
 if(/netflix/i.test(String(e?.strTVStation||e?.strChannel||"")))return true;
 return (date==="2026-11-25"&&/packers/.test(game)&&/rams/.test(game))||
  (date==="2026-12-25"&&((/packers/.test(game)&&/bears/.test(game))||(/bills/.test(game)&&/broncos/.test(game))));
}
function demoWhereToWatch(e){
 const sport=(e.strSport||"").toLowerCase(),league=(e.strLeague||"").toLowerCase(),name=(e.strEvent||"").toLowerCase();
 if(isNetflixNflEvent(e))return [{name:"Netflix",label:"NFL en vivo"}];
 if(leagueKey(e)==="CFL")return cflBroadcastPlatforms(e).map(name=>({name,label:name==="CFL+"?"Gratis para público internacional":"Partido CFL confirmado por la liga"}));
 const out=[];
 const add=(name,label)=>{if(!out.some(x=>x.name===name))out.push({name,label})};
 if(/american football|basketball|baseball|ice hockey|tennis/.test(sport))add("DISH","Canales deportivos");
 if(/american football|basketball|ice hockey|tennis/.test(sport))add("Disney+","ESPN / deportes");
 if(/boxing|fighting|mma|soccer/.test(sport)||/nfl/.test(league))add("DAZN","Deportes");
 if(/soccer/.test(sport)||/uefa|champions|europa|cbs/.test(league+" "+name))add("Paramount+","Fútbol / CBS Sports");
 if(/boxing|wrestling/.test(sport)||/special|exhibition/.test(name))add("Netflix","Eventos especiales");
 if(!out.length)add("DISH","Consultar programación");
 return out.slice(0,3);
}
function streamPlatform(value){
 const name=String(value||"").trim();
 if(!name)return "";
 if(/dazn/i.test(name))return "DAZN";
 if(/^cfl\+$/i.test(name))return "CFL+";
 if(/netflix/i.test(name))return "Netflix";
 if(/paramount\+?/i.test(name))return "Paramount+";
 if(/disney\s*\+\s*premium/i.test(name))return "Disney+ Premium";
 if(/disney\s*\+/i.test(name))return "Disney+";
 if(/espn\s*\+/i.test(name))return "ESPN+";
 if(/\bespn\b/i.test(name))return "ESPN";
 return "";
}
function watchBadges(e){
 if(isChampionsLeague(e))return championsWatch(e);
 const sourceValues=[...(Array.isArray(e._watchOptions)?e._watchOptions:[]),e._providerName,e.strTVStation,e.strChannel,e.strBroadcast].filter(Boolean).flatMap(x=>String(x).split(/[,;|]/).map(y=>y.trim()).filter(Boolean));
 const platforms=[...new Set(sourceValues.map(streamPlatform).filter(Boolean))];
 const platformLabel=name=>name==="CFL+"?"Streaming gratuito fuera de Canadá":name==="DAZN"&&leagueKey(e)==="CFL"?"CFL: transmisión internacional anunciada":name==="ESPN"?"Canal/señal informada por el feed; streaming depende del país":name==="ESPN+"?"Streaming; disponibilidad regional por confirmar":name==="Disney+ Premium"?"Streaming":"Streaming";
 const rows=platforms.map(name=>({name,label:sportMatches(e,"Fútbol")?"Señal informada; disponibilidad en RD por confirmar":platformLabel(name)}));
 const dishChannel=e._channelName;
 if(dishChannel)rows.push({name:dishChannel,label:"Canal registrado en DISH"});
 const knownNetworks=[...new Set(sourceValues.filter(x=>!streamPlatform(x)))];
 if(!dishChannel)knownNetworks.forEach(name=>rows.push({name,label:"Señal informada por la fuente"}));
 if(e._providerName&&!streamPlatform(e._providerName)&&!/^dish$/i.test(e._providerName))rows.push({name:e._providerName,label:"Plataforma registrada"});
 const list=[...new Map(rows.map(x=>[x.name.toLowerCase(),x])).values()];
 const official=officialScheduleLink(e);
 const missing=official?'<span class="watch-pill watch-unverified">La fuente no informa la transmisión</span><a class="watch-pill" href="'+esc(official)+'" target="_blank" rel="noopener noreferrer">Consultar guía oficial ↗</a>':'<span class="watch-pill watch-unverified">Transmisión aún no informada por la fuente</span>';
 return '<div class="watch-row"><span class="small muted">📺 Dónde verlo / streaming:</span>'+(list.length?list.map(x=>'<span class="watch-pill">'+esc(x.name)+' <small>'+esc(x.label)+'</small></span>').join(""):missing)+'</div>';
}

function setupSlider(){
 const hero=document.getElementById("sportsHero");if(!hero)return;
 const prev=document.getElementById("slidePrev"),next=document.getElementById("slideNext");
 if(prev)prev.onclick=()=>showSlide(-1);if(next)next.onclick=()=>showSlide(1);
 if(!sliderRefreshTimer)sliderRefreshTimer=setInterval(()=>{if(document.visibilityState==="visible"&&document.getElementById("sportsHero"))loadSportsSlider(true)},300000);
 if(!sliderVisibilityBound){
  sliderVisibilityBound=true;
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&document.getElementById("sportsHero")&&(sliderLoadedDay!==dateKey(0)||Date.now()-sliderLastRefresh>300000))loadSportsSlider(true)});
  window.addEventListener("online",()=>{if(document.getElementById("sportsHero"))loadSportsSlider(true)});
 }
 loadSportsSlider(false);
 loadProviderUpcomingEvents(false);
}
function shuffleDailyEvents(avoidKey=""){
 for(let i=sliderEvents.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[sliderEvents[i],sliderEvents[j]]=[sliderEvents[j],sliderEvents[i]]}
 if(avoidKey&&sliderEvents.length>1&&sliderEventKey(sliderEvents[0])===avoidKey){const swap=1+Math.floor(Math.random()*(sliderEvents.length-1));[sliderEvents[0],sliderEvents[swap]]=[sliderEvents[swap],sliderEvents[0]]}
}
function showSlide(step=0){
 const hero=document.getElementById("sportsHero");if(!hero)return;
 sliderEvents=sliderEvents.filter(e=>sliderLocalDate(e)===dateKey(0));
 const count=document.getElementById("dailySliderCount");
 if(!sliderEvents.length){
  if(count)count.textContent="Sin datos confirmados";
  hero.className="hero-slide daily-empty";hero.style.backgroundImage="";
  hero.innerHTML='<div class="daily-event-card"><div class="daily-card-body"><span class="badge">HOY • '+esc(dateKey(0))+'</span><h3>No pudimos confirmar la agenda de hoy</h3><p class="muted">El proveedor podría no estar respondiendo. Esto no significa que no haya partidos programados.</p><button type="button" class="btn" onclick="loadSportsSlider(true)">Reintentar actualización</button> <a class="google-feed-btn" href="https://www.premierleague.com/en/fixtures" target="_blank" rel="noopener noreferrer">Consultar fútbol oficial ↗</a></div></div>';
  return;
 }
 if(slideIndex>=sliderEvents.length)slideIndex=sliderEvents.length-1;
 if(step>0&&sliderEvents.length>1&&slideIndex>=sliderEvents.length-1){const previousKey=sliderEventKey(sliderEvents[slideIndex]);shuffleDailyEvents(previousKey);slideIndex=-1}
 slideIndex=(slideIndex+step+sliderEvents.length)%sliderEvents.length;
 if(count)count.textContent=`${slideIndex+1} / ${sliderEvents.length} eventos`;
 const e=sliderEvents[slideIndex],key=leagueKey(e)||e.strSport||"DEPORTE",feed=officialScheduleLink(e),visual=matchupVisual(e,true)||sportArtwork(e,"card");
 const live=eventLive(e),stateLabel=live?"EN VIVO":eventFinished(e)?"FINALIZADO":(e._cflFeatured&&eventStartInstant(e)?.getTime()<=Date.now()?"ESTADO POR CONFIRMAR":"PRÓXIMO");
 hero.className="hero-slide daily-card-stage "+(key?"feed-"+String(key).toLowerCase().replace(/[^a-z0-9]+/g,"-"):"");hero.style.backgroundImage="";
 hero.innerHTML='<article class="daily-event-card"><div class="daily-card-visual">'+visual+'</div><div class="daily-card-body"><div class="daily-card-top"><span class="badge">'+esc(key)+'</span><span class="daily-event-status '+(live?"is-live":"")+'">'+(live?'● ':"")+stateLabel+'</span></div><p class="daily-event-date">'+esc([e.dateEvent,e.strTime].filter(Boolean).join(" · ")||"Horario por confirmar")+'</p><h3>'+esc(e.strEvent||e.title||"Evento deportivo")+'</h3><p class="daily-event-league">'+esc(e.strLeague||e.strSport||"")+'</p>'+scoreBadge(e)+watchBadges(e)+reminderActions(e)+(feed?'<a class="google-feed-btn" href="'+esc(feed)+'" target="_blank" rel="noopener noreferrer">Calendario oficial '+esc(key)+' ↗</a>':"")+'</div></article>';
}
function sliderLocalDate(e){
 if(!e?.strTimestamp)return String(e?.dateEvent||"").slice(0,10);
 const d=new Date(e.strTimestamp);if(!Number.isFinite(d.getTime()))return String(e.dateEvent||"").slice(0,10);
 return rdDateKey(d);
}
function sliderEventKey(e){
 const clean=x=>String(x||"").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
 const league=leagueKey(e)||String(e.strLeague||e.strSport||"").toLowerCase();
 const teams=[e.strHomeTeam,e.strAwayTeam].filter(Boolean).map(clean).sort();
 return sliderLocalDate(e)+"|"+league+"|"+(teams.length===2?teams.join("|"):clean(e.strEvent));
}
// Official CFL fixture: highlight only on November 15, 2026 (Dominican Republic schedule).
// Source: CFL, 113th Grey Cup — Montreal vs Edmonton, 6 p.m. ET / 7 p.m. RD.
function featuredCflGreyCup(today){
 if(today!=="2026-11-15")return [];
 return [{
  idEvent:"cfl-113-grey-cup-2026",
  strEvent:"Montreal Alouettes vs Edmonton Elks",
  strHomeTeam:"Montreal Alouettes",
  strAwayTeam:"Edmonton Elks",
  strLeague:"CFL • 113ª Grey Cup",
  strSport:"Canadian Football",
  dateEvent:"2026-11-15",
  strTimestamp:"2026-11-15T23:00:00Z",
  strTime:"07:00 p. m. RD",
  strTVStation:"DAZN, CFL+",
  _cflFeatured:true
 }];
}
async function loadSportsSlider(force=false){
 const today=dateKey(0);
 if(sliderLoading||(!force&&sliderLoadedDay===today&&Date.now()-sliderLastRefresh<300000))return;
 sliderLoading=true;
 try{
  const keys=Object.keys(ESPN_SPORT_FEEDS).filter(k=>k!=="NHL"&&k!=="MLB");
  const [general,mlb,nhl,ucl,espn]=await Promise.all([
   fetch("https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d="+today,{signal:AbortSignal.timeout(12000)}).then(r=>r.ok?r.json():null).then(x=>x?.events||[]).catch(e=>{console.warn("Sports day feed",e);return []}),
   mlbGames([0]).catch(e=>{console.warn("MLB day feed",e);return []}),
   nhlGames([0]).catch(e=>{console.warn("NHL day feed",e);return []}),
   championsGames([0]).catch(e=>{console.warn("UCL day feed",e);return []}),
   Promise.all(keys.map(k=>espnGames([0],k).catch(e=>{console.warn("ESPN day feed "+k,e);return []}))).then(rows=>rows.flat())
  ]);
  const boxing=combatEvents([0],[{events:general}],espn);
  const generalWithoutNhl=nhl.length?general.filter(e=>!sportMatches(e,"NHL")):general;
  const generalWithoutCombat=generalWithoutNhl.filter(e=>!combatCategory(e));
  const espnWithoutCombat=espn.filter(e=>!combatCategory(e));
  const events=[...featuredCflGreyCup(today),...boxing,...nhl,...generalWithoutCombat,...mlb,...ucl,...espnWithoutCombat].filter(e=>e?.strEvent&&sliderLocalDate(e)===today);
  const seen=new Set();
  sliderEvents=events.filter(e=>{const k=sliderEventKey(e);if(seen.has(k))return false;seen.add(k);return true})
   .sort((a,b)=>{
    const priority=e=>({"CFL":-1,"BOXEO":0,"BKFC":1,"BKB":1,"UFC":1,"MMA":1,"MLB":2,"NFL":3,"NHL":4,"F1":5,"UCL":6,"SOCCER":7}[leagueKey(e)]??8);
    return priority(a)-priority(b)||String(a.strTimestamp||a.dateEvent||"").localeCompare(String(b.strTimestamp||b.dateEvent||""));
   }).slice(0,48);
  shuffleDailyEvents();
  // Keep the one-day Grey Cup feature visible as the first slide after each refresh.
  const cflIndex=sliderEvents.findIndex(e=>e.idEvent==="cfl-113-grey-cup-2026");
  if(cflIndex>0)[sliderEvents[0],sliderEvents[cflIndex]]=[sliderEvents[cflIndex],sliderEvents[0]];
  slideIndex=0;sliderLoadedDay=today;sliderLastRefresh=Date.now();
  showSlide();renderProviders();dashboardChannelRefresh();renderFavoriteHome();checkTransmissionAnnouncements(sliderEvents);
  if(!sliderTimer)sliderTimer=setInterval(()=>{if(document.getElementById("sportsHero"))showSlide(1)},6500);
 }catch(e){console.warn("Sports day slider unavailable",e);showSlide()}
 finally{sliderLoading=false}
}
function dashboardChannelRefresh(){const grids=document.querySelectorAll(".channel-showcase");if(!grids.length)return;const filtered=state.sport==="Todos"?channels:channels.filter(c=>c.sports.includes(state.sport));grids.forEach(g=>g.outerHTML=channelCards(filtered))}
function withTimeout(p,ms=12000){return Promise.race([p,new Promise((_,reject)=>setTimeout(()=>reject(new Error("Tiempo de espera agotado. Intenta nuevamente.")),ms))])}
async function openSession(user){
 currentUser=user;currentProfile=null;
 try{
  const {data:profile,error}=await withTimeout(sb.from("profiles").select("role,status,full_name,username,email,phone,can_search,can_view_schedule,can_view_channels,can_view_leagues,can_view_providers").eq("id",user.id).maybeSingle(),7000);
  if(error)throw error;
  if(!profile||profile.status!=="active"){
   try{await sb.auth.signOut()}catch(error){console.warn("Session sign out",error)}
   currentUser=null;currentProfile=null;
   return login(profile?.status==="blocked"?"Tu cuenta está restringida. Contacta al administrador.":"No se pudo validar tu perfil de acceso. Contacta soporte.");
  }
  currentProfile=profile;
 }catch(error){
  console.warn("Profile lookup:",error);
  currentUser=null;currentProfile=null;
  return login("No se pudo verificar el estado de tu cuenta. Intenta de nuevo o contacta soporte.");
 }
 try{await loadManagedContent()}catch(error){console.warn("Managed content:",error)}
 dashboard();
}

// Remember an identifier only; passwords stay exclusively with the browser's
// password manager. Supabase manages the renewable sign-in session separately.
const REMEMBERED_LOGIN_KEY="cx-tv-remembered-username-v1";
function readRememberedLogin(){
 try{const saved=localStorage.getItem(REMEMBERED_LOGIN_KEY)||"";
  return saved.length<=254?saved:"";
 }catch{return ""}
}
function rememberLoginIdentifier(identity,enabled){
 try{
  if(enabled&&identity&&identity.length<=254)localStorage.setItem(REMEMBERED_LOGIN_KEY,identity);
  else localStorage.removeItem(REMEMBERED_LOGIN_KEY);
 }catch(error){console.warn("No se pudo recordar el usuario",error)}
}
async function offerBrowserPasswordSave(identity,password){
 // Chrome-derived browsers can optionally offer to save the credential
 // following a verified sign-in. Other browsers use native form autofill.
 if(!identity||!password||typeof window.PasswordCredential!=="function"||!navigator.credentials?.store)return false;
 try{
  const credential=new window.PasswordCredential({id:identity,password,name:"CodeXaStacio TV Guide"});
  await navigator.credentials.store(credential);
  return true;
 }catch(error){
  // Refusal or unsupported managers must never prevent sign-in.
  console.warn("Password manager did not save a credential",error);
  return false;
 }
}
function loginAccessError(error){
 const message=String(error?.message||"").toLowerCase(),code=String(error?.code||"").toLowerCase();
 if(code==="invalid_credentials"||/invalid login|incorrect|credenciales.inv.lidas|usuario o contrase.a/.test(message))
  return "No se pudo validar el usuario o la contraseña. Verifica tus datos o pulsa «Recuperar acceso».";
 if(/timeout|tiempo de espera|failed to fetch|network|fetch failed|load failed/.test(message))
  return "No hay conexión con el servicio de acceso. Revisa tu internet, intenta de nuevo o prueba otro navegador.";
 if(/too many|rate limit|429|limit exceeded/.test(message))
  return "Demasiados intentos de acceso. Espera unos minutos antes de volver a intentar.";
 return "No fue posible iniciar sesión. Intenta con tu correo electrónico o utiliza «Recuperar acceso».";
}
function login(notice=""){
 app.innerHTML='<main class="wrap"><section class="panel login"><div class="login-hero"><div class="cx-emblem">CX</div><div class="cx-login-title">Code<span>X</span>aStacio</div><div class="cx-login-sub">TV GUIDE</div><div class="cx-login-tags">SPORTS • MOVIES • SERIES • LIVE TV</div></div>'+languageToggleButton()+'<h2>Bienvenido</h2><p class="muted">Inicia sesión para continuar</p><form id="login" autocomplete="on"><label for="identity" class="sr-only">Usuario o correo electrónico</label><input id="identity" name="username" class="input" type="text" placeholder="Usuario o correo" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" required><br><br><label for="pw" class="sr-only">Contraseña</label><input id="pw" name="password" class="input" type="password" placeholder="Contraseña" autocomplete="current-password" required><label class="small muted" style="display:flex;align-items:center;gap:8px;margin-top:9px"><input id="showPw" type="checkbox"> Mostrar contraseña</label><label class="small muted" style="display:flex;align-items:center;gap:8px;margin-top:14px"><input id="rememberIdentity" type="checkbox"> Recordar mi usuario en este dispositivo</label><p class="small muted" style="margin:7px 0 14px">Si el navegador te ofrece guardar la contraseña, puedes aceptarlo. La aplicación no guarda contraseñas.</p><button id="loginBtn" class="btn primary" style="width:100%">Entrar</button></form><div class="login-actions"><button id="forgot" type="button" class="link-btn" aria-expanded="false" aria-controls="recoveryBox">¿Problemas para entrar? Recuperar acceso</button></div><div id="recoveryBox" class="notice hidden" style="margin-top:12px" aria-label="Recuperar acceso"><label for="recoveryEmail"><strong>Recuperar contraseña por correo</strong></label><p class="small muted">Escribe el correo de tu cuenta. No compartas tu contraseña con nadie.</p><input id="recoveryEmail" class="input" type="email" inputmode="email" autocomplete="email" placeholder="Correo electrónico registrado"><button id="sendRecovery" class="btn primary" type="button" style="margin-top:10px;width:100%">Enviar enlace de recuperación</button><button id="recoverSupport" class="link-btn" type="button" style="margin-top:10px">No tengo acceso a mi correo: contactar soporte</button><p id="recoveryMsg" class="small muted" role="status" aria-live="polite"></p></div><div id="msg" class="small muted" style="margin-top:12px"></div></section></main>';
 const msg=document.getElementById("msg");msg.className=notice?"danger small":"small muted";msg.textContent=notice|| (sb?"Servicio de cuenta conectado.":"Conectando servicio de cuenta…");
 const remembered=readRememberedLogin();
 if(remembered){document.getElementById("identity").value=remembered;document.getElementById("rememberIdentity").checked=true}
 document.getElementById("rememberIdentity").onchange=e=>{if(!e.target.checked)rememberLoginIdentifier("",false)};
 document.getElementById("showPw").onchange=e=>{document.getElementById("pw").type=e.target.checked?"text":"password"};
 document.getElementById("forgot").onclick=()=>{
  const box=document.getElementById("recoveryBox"),button=document.getElementById("forgot");
  const show=box.classList.toggle("hidden")===false;
  button.setAttribute("aria-expanded",String(show));
  if(show){const email=document.getElementById("recoveryEmail"),identity=document.getElementById("identity").value.trim();
   if(identity.includes("@"))email.value=identity;
   email.focus();
  }
 };
 document.getElementById("sendRecovery").onclick=async()=>{
  const email=document.getElementById("recoveryEmail").value.trim().toLowerCase();
  const button=document.getElementById("sendRecovery"),feedback=document.getElementById("recoveryMsg");
  if(!email||!document.getElementById("recoveryEmail").checkValidity()){
   feedback.className="danger small";feedback.textContent="Escribe una dirección de correo válida.";return;
  }
  if(!sb){feedback.className="danger small";feedback.textContent="El servicio de acceso no está disponible. Prueba de nuevo o contacta soporte.";return}
  button.disabled=true;button.textContent="Enviando solicitud…";
  try{
   const redirectTo=location.origin+location.pathname+"?recovery=1";
   const {error}=await withTimeout(sb.auth.resetPasswordForEmail(email,{redirectTo}),12000);
   if(error)throw error;
   feedback.className="ok small";
   feedback.textContent="Si este correo pertenece a una cuenta registrada, recibirás instrucciones. Revisa también Spam. El enlace te permitirá crear una contraseña nueva.";
  }catch(error){
   feedback.className="danger small";
   const details=String(error?.message||"").toLowerCase();
   feedback.textContent=/rate limit|too many|429|limit exceeded/.test(details)
    ?"Se han enviado demasiadas solicitudes. Espera unos minutos y vuelve a intentar."
    :"No fue posible solicitar la recuperación por correo. Contacta soporte si el problema continúa.";
  }finally{button.disabled=false;button.textContent="Enviar enlace de recuperación";}
 };
 document.getElementById("recoverSupport").onclick=()=>{
  const identity=document.getElementById("identity").value.trim()||document.getElementById("recoveryEmail").value.trim();
  const message="Hola, soporte de CodeXaStacio TV Guide. No puedo acceder a mi cuenta"+(identity?". Usuario o correo: "+identity:"")+". Solicito ayuda para recuperar el acceso. No enviaré contraseñas.";
  window.open("https://wa.me/18097777117?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
 };
 document.getElementById("login").onsubmit=async e=>{e.preventDefault();const btn=document.getElementById("loginBtn");if(!sb){msg.className="danger small";msg.textContent="El servicio de cuenta todavía está conectando. Intenta de nuevo en unos segundos.";return}const identity=document.getElementById("identity").value.trim(),password=document.getElementById("pw").value,remember=!!document.getElementById("rememberIdentity").checked;btn.disabled=true;btn.textContent="Entrando…";msg.className="small muted";msg.textContent="Verificando credenciales…";try{let data=null,error=null;if(identity.includes("@"))({data,error}=await withTimeout(sb.auth.signInWithPassword({email:identity,password})));else{const r=await withTimeout(fetch(CFG.url+"/functions/v1/username-login",{method:"POST",headers:{"Content-Type":"application/json","apikey":CFG.key},body:JSON.stringify({username:identity,password})}));const j=await r.json();if(!r.ok)throw new Error(j.error||"Usuario o contraseña incorrectos");const res=await withTimeout(sb.auth.setSession({access_token:j.access_token,refresh_token:j.refresh_token}));data=res.data;error=res.error}if(error)throw error;const user=data?.user||data?.session?.user||(await withTimeout(sb.auth.getUser(),7000)).data?.user;if(!user)throw new Error("No se pudo validar la sesión.");msg.className="ok small";msg.textContent="Acceso correcto. Abriendo guía…";await openSession(user);if(currentProfile?.status==="active"&&currentUser?.id===user.id){rememberLoginIdentifier(identity,remember);if(remember)void offerBrowserPasswordSave(identity,password)}}catch(err){msg.className="danger small";msg.textContent=loginAccessError(err);btn.disabled=false;btn.textContent="Entrar"}}
}

async function logout(){if(sliderTimer)clearInterval(sliderTimer);if(sb)await sb.auth.signOut();currentUser=null;currentProfile=null;login()}

function accountPanel(){
 const p=currentProfile||{};
 const roleLabel=p.role==="admin"?"Administrador":p.role==="accountant"?"Contable":"Usuario",statusLabel=p.status==="active"?"Activa":"Restringida",searchLabel=p.can_search===false?"Búsqueda restringida":"Búsqueda permitida";
 app.innerHTML=`<main class="wrap settings-wrap"><header class="top settings-head"><div class="cx-logo"><span class="cx-symbol">CX</span><span class="cx-word"><span>Mi cuenta</span><small>CODEXASTACIO</small></span></div><button id="backGuide" class="btn settings-back"><span aria-hidden="true">←</span> Volver a la guía</button></header><section class="panel account-panel settings-panel"><div class="settings-hero"><img class="settings-hero-art" src="./assets/settings-control-center.webp?v=97" alt="" aria-hidden="true"><div class="settings-hero-copy"><span class="settings-eyebrow">GESTIONA TU CUENTA Y TUS PREFERENCIAS</span><h1>Centro de ajustes</h1><p>Administra tu acceso y tus preferencias desde un solo lugar.</p></div><span class="settings-hero-chip" aria-hidden="true">⚙</span></div><div class="settings-overview"><article class="settings-overview-card"><span class="settings-overview-icon">👤</span><div><small>PERFIL</small><h3>${esc(p.username||currentUser?.email||"Cuenta")}</h3><p>${esc(currentUser?.email||p.email||"")}</p><span class="settings-role">${esc(roleLabel)}</span></div></article><article class="settings-overview-card"><span class="settings-overview-icon">🔐</span><div><small>ESTADO DE LA CUENTA</small><h3><span class="settings-status-dot ${p.status==="active"?"is-active":"is-restricted"}"></span>${esc(statusLabel)}</h3><p>${esc(searchLabel)}</p><span class="settings-role">${p.role==="admin"?"ADMIN":"CUENTA PERSONAL"}</span></div></article></div><div class="settings-section-heading"><span class="settings-eyebrow">MI PERFIL</span><h2>Datos personales</h2><p>Actualiza la información de tu perfil y mantén tu cuenta al día.</p></div><div class="settings-content-grid"><div class="profile-edit settings-profile-edit"><div class="settings-form-grid"><label class="settings-field">Nombre completo<input id="myName" class="input" autocomplete="name" placeholder="Nombre completo" value="${esc(p.full_name||"")}"></label><label class="settings-field">Nombre de usuario<input id="myUser" class="input" autocomplete="username" placeholder="Nombre de usuario" value="${esc(p.username||"")}"></label><label class="settings-field">Correo electrónico<input id="myEmail" class="input" type="email" autocomplete="email" placeholder="Correo electrónico" value="${esc(currentUser?.email||p.email||"")}"></label><label class="settings-field">Teléfono<input id="myPhone" class="input" type="tel" autocomplete="tel" placeholder="Teléfono" value="${esc(p.phone||"")}"></label></div><button id="saveProfile" class="btn primary settings-save">✓ Guardar cambios</button></div><aside class="settings-security-card"><span class="settings-security-icon">🔒</span><span class="settings-eyebrow">SEGURIDAD</span><h3>Seguridad y acceso</h3><p>Protege el acceso a tu cuenta actualizando tu contraseña.</p><button id="changePw" class="btn settings-password">Cambiar contraseña <span aria-hidden="true">→</span></button></aside></div><div class="account-actions settings-actions">${p.role==="admin"?'<button id="adminUsers" class="btn settings-admin">◆ Control Center</button>':""}<button id="logoutAccount" class="btn settings-logout">Cerrar sesión</button></div><div id="accountMsg" class="small muted settings-message" role="status" aria-live="polite"></div></section></main>`;
 translateInterface(app);
 document.getElementById("backGuide").onclick=dashboard;document.getElementById("logoutAccount").onclick=logout;
 document.getElementById("saveProfile").onclick=async()=>{const m=document.getElementById("accountMsg"),payload={full_name:document.getElementById("myName").value.trim(),username:document.getElementById("myUser").value.trim(),email:document.getElementById("myEmail").value.trim(),phone:document.getElementById("myPhone").value.trim()};try{m.className="small muted";m.textContent="Guardando…";if(currentProfile?.role==="admin")await adminAction({action:"profile",user_id:currentUser.id,...payload});else{const {data:{session}}=await sb.auth.getSession();const rr=await fetch(CFG.url+"/functions/v1/account-profile",{method:"POST",headers:{"Content-Type":"application/json","apikey":CFG.key,"Authorization":"Bearer "+session.access_token},body:JSON.stringify(payload)});const j=await rr.json();if(!rr.ok)throw new Error(j.error||"No se pudo actualizar el perfil")}const {data:fresh}=await sb.from("profiles").select("role,status,full_name,username,email,phone,can_search,can_view_schedule,can_view_channels,can_view_leagues,can_view_providers").eq("id",currentUser.id).maybeSingle();if(fresh)currentProfile=fresh;m.className="ok small";m.textContent="Datos actualizados correctamente."}catch(e){m.className="danger small";m.textContent=e.message}};
 document.getElementById("changePw").onclick=async()=>{const pw=prompt("Nueva contraseña (mínimo 8 caracteres):");if(!pw||pw.length<8)return;const {error}=await sb.auth.updateUser({password:pw});const m=document.getElementById("accountMsg");m.className=error?"danger small":"ok small";m.textContent=error?error.message:"Contraseña actualizada."};
 const au=document.getElementById("adminUsers");if(au)au.onclick=adminControlCenter
}

function adminControlCenter(){
 app.innerHTML='<main class="wrap admin-shell"><header class="top admin-head"><div><div class="brand">CodeXaStacio Control Center</div><div class="small muted">Administración total de usuarios, contenido y permisos</div></div><button id="adminBack" class="btn">Volver a la guía</button></header><nav class="admin-main-tabs"><button data-admin-tab="users" class="active">Usuarios</button><button data-admin-tab="platforms">Plataformas</button><button data-admin-tab="channels">Canales</button><button data-admin-tab="schedule">Programación</button><button data-admin-tab="logs">Actividad</button></nav><section id="adminWorkspace" class="panel"><div class="notice">Cargando…</div></section><div id="adminModal"></div></main>';
 document.getElementById("adminBack").onclick=dashboard;
 document.querySelectorAll("[data-admin-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-admin-tab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");const tab=b.dataset.adminTab;if(tab==="users")adminUsersWorkspace();else if(tab==="platforms")adminPlatformsWorkspace();else if(tab==="channels")adminChannelsWorkspace();else if(tab==="schedule")adminScheduleWorkspace();else adminLogsWorkspace()});
 adminUsersWorkspace()
}

async function adminUsersWorkspace(){
 const w=document.getElementById("adminWorkspace");if(!w)return;
 w.innerHTML='<div class="notice">Cargando usuarios…</div>';
 try{
  const r=await adminAction({action:"list"}),data=r.users||[];
  w.innerHTML='<div class="admin-stats"><article><b>'+data.length+'</b><span>Usuarios</span></article><article><b>'+data.filter(u=>u.status==="active").length+'</b><span>Activos</span></article><article><b>'+data.filter(u=>u.status!=="active").length+'</b><span>Bloqueados</span></article><article><b>'+data.filter(u=>!u.can_search).length+'</b><span>Restringidos</span></article></div><div class="admin-toolbar"><button id="ccNewUser" class="btn primary">+ Nuevo usuario</button><input id="ccSearch" class="input" placeholder="Buscar usuario, nombre o correo…"></div><div id="ccCreate" class="card create-user hidden"><h3>Crear usuario</h3><div class="form-grid"><input id="ccName" class="input" placeholder="Nombre"><input id="ccUser" class="input" placeholder="Usuario"><input id="ccEmail" class="input" type="email" placeholder="Correo"><input id="ccPhone" class="input" placeholder="Teléfono"><input id="ccPw" class="input" type="password" placeholder="Contraseña temporal (8+)"></div><button id="ccCreateBtn" class="btn primary">Crear cuenta</button></div><div class="admin-users">'+(data.map(u=>'<article class="admin-user card" data-admin-search="'+esc(((u.username||"")+" "+(u.full_name||"")+" "+(u.email||"")).toLowerCase())+'"><div class="user-main"><div class="user-avatar">'+esc((u.username||u.email||"U")[0].toUpperCase())+'</div><div><strong>'+esc(u.username||u.full_name||u.email||"Usuario")+'</strong><div class="small muted">'+esc(u.email||"")+' • '+esc(u.role||"user")+'</div><div class="user-meta"><span>'+(u.status==="active"?"● Activo":"● Bloqueado")+'</span><span>'+(u.last_sign_in_at?safeDateTime(u.last_sign_in_at):"Sin acceso")+'</span></div></div></div><div class="user-actions">'+(u.id===currentUser.id?'<span class="badge">SUPER ADMIN</span>':'<button class="btn" data-edit-user="'+u.id+'">Editar</button><button class="btn" data-perms-user="'+u.id+'">Permisos</button><button class="btn" data-services-user="'+u.id+'">Plataformas</button><button class="btn" data-status="'+u.id+'" data-next="'+(u.status==="active"?"blocked":"active")+'">'+(u.status==="active"?"Bloquear":"Desbloquear")+'</button><button class="btn" data-password-user="'+u.id+'">Contraseña</button><button class="btn danger-btn" data-delete-user="'+u.id+'">Eliminar</button>')+'</div></article>').join("")||'<div class="notice">No hay usuarios.</div>')+'</div>';
  document.getElementById("ccNewUser").onclick=()=>document.getElementById("ccCreate").classList.toggle("hidden");
  document.getElementById("ccCreateBtn").onclick=async()=>{try{await adminAction({action:"create",full_name:document.getElementById("ccName").value.trim(),username:document.getElementById("ccUser").value.trim(),email:document.getElementById("ccEmail").value.trim(),phone:document.getElementById("ccPhone").value.trim(),password:document.getElementById("ccPw").value});adminUsersWorkspace()}catch(e){alert(e.message)}};
  document.getElementById("ccSearch").oninput=e=>document.querySelectorAll("[data-admin-search]").forEach(x=>x.classList.toggle("hidden",!x.dataset.adminSearch.includes(e.target.value.toLowerCase())));
  document.querySelectorAll("[data-edit-user]").forEach(b=>b.onclick=()=>adminEditUser(data.find(x=>x.id===b.dataset.editUser)));
  document.querySelectorAll("[data-perms-user]").forEach(b=>b.onclick=()=>adminPermissionsUser(data.find(x=>x.id===b.dataset.permsUser)));
  document.querySelectorAll("[data-services-user]").forEach(b=>b.onclick=()=>adminServicesUser(data.find(x=>x.id===b.dataset.servicesUser)));
  bindAdminUsers()
 }catch(e){w.innerHTML='<div class="danger">'+esc(e.message)+'</div>'}
}


function showAdminModal(html){const host=document.getElementById("adminModal");if(!host)return;host.innerHTML='<div class="modal-backdrop"><div class="admin-modal">'+html+'</div></div>';host.querySelector(".modal-backdrop").onclick=e=>{if(e.target===e.currentTarget)closeAdminModal()}}
function closeAdminModal(){const host=document.getElementById("adminModal");if(host)host.innerHTML=""}
function adminEditUser(u){
 if(!u)return;
 showAdminModal('<div class="modal-head"><h3>Editar usuario</h3><button id="modalClose" class="btn">×</button></div><div class="form-grid"><input id="euName" class="input" placeholder="Nombre" value="'+esc(u.full_name||"")+'"><input id="euUser" class="input" placeholder="Usuario" value="'+esc(u.username||"")+'"><input id="euEmail" class="input" type="email" placeholder="Correo" value="'+esc(u.email||"")+'"><input id="euPhone" class="input" placeholder="Teléfono" value="'+esc(u.phone||"")+'"></div><button id="euSave" class="btn primary">Guardar cambios</button><div id="euMsg" class="small muted"></div>');
 document.getElementById("modalClose").onclick=closeAdminModal;
 document.getElementById("euSave").onclick=async()=>{const m=document.getElementById("euMsg");try{m.textContent="Guardando…";await adminAction({action:"profile",user_id:u.id,full_name:document.getElementById("euName").value.trim(),username:document.getElementById("euUser").value.trim(),email:document.getElementById("euEmail").value.trim(),phone:document.getElementById("euPhone").value.trim()});closeAdminModal();adminUsersWorkspace()}catch(e){m.className="danger small";m.textContent=e.message}}
}
function adminPermissionsUser(u){
 if(!u)return;
 const perms=[["can_search","Buscar"],["can_view_schedule","Programación"],["can_view_channels","Canales"],["can_view_leagues","Ligas"],["can_view_providers","Plataformas"]];
 showAdminModal('<div class="modal-head"><h3>Permisos • '+esc(u.username||u.email)+'</h3><button id="modalClose" class="btn">×</button></div><div class="permission-grid">'+perms.map(([k,label])=>'<label><span>'+label+'</span><input type="checkbox" data-permission="'+k+'" '+(u[k]!==false?"checked":"")+'></label>').join("")+'</div><p class="small muted">Los cambios se aplican al próximo renderizado o inicio de sesión.</p>');
 document.getElementById("modalClose").onclick=closeAdminModal;
 document.querySelectorAll("[data-permission]").forEach(input=>input.onchange=async()=>{try{await adminAction({action:"permissions",user_id:u.id,[input.dataset.permission]:input.checked})}catch(e){input.checked=!input.checked;alert(e.message)}})
}
async function adminServicesUser(u){
 if(!u)return;
 showAdminModal('<div class="notice">Cargando plataformas…</div>');
 try{
  const r=await adminAction({action:"services",user_id:u.id}),map=new Map((r.services||[]).map(x=>[String(x.provider_id),x.enabled]));
  showAdminModal('<div class="modal-head"><h3>Plataformas • '+esc(u.username||u.email)+'</h3><button id="modalClose" class="btn">×</button></div><div class="permission-grid">'+(r.providers||[]).map(p=>'<label><span>'+esc(p.name)+(p.is_base?' <small class="badge">BASE</small>':"")+'</span><input type="checkbox" data-service-provider="'+p.id+'" '+(p.is_base||map.get(String(p.id))?"checked":"")+' '+(p.is_base?"disabled":"")+'></label>').join("")+'</div>');
  document.getElementById("modalClose").onclick=closeAdminModal;
  document.querySelectorAll("[data-service-provider]").forEach(input=>input.onchange=async()=>{try{await adminAction({action:"service",user_id:u.id,provider_id:Number(input.dataset.serviceProvider),enabled:input.checked})}catch(e){input.checked=!input.checked;alert(e.message)}})
 }catch(e){showAdminModal('<div class="danger">'+esc(e.message)+'</div>')}
}
async function adminPlatformsWorkspace(){
 const w=document.getElementById("adminWorkspace");w.innerHTML='<div class="notice">Cargando plataformas…</div>';
 try{const r=await adminAction({action:"content"}),items=r.providers||[];w.innerHTML='<div class="section-title"><div><h2>Plataformas</h2><p class="muted">Controla servicios digitales disponibles.</p></div><button id="addProvider" class="btn primary">+ Plataforma</button></div><div class="admin-content-list">'+items.map(x=>'<article class="card admin-content-row"><div><strong>'+esc(x.name)+'</strong><div class="small muted">'+esc(x.code)+' • '+(x.is_base?"Base • ":"")+(x.active?"Activo":"Inactivo")+'</div></div><div class="user-actions"><button class="btn" data-edit-provider="'+x.id+'">Editar</button><button class="btn" data-toggle-provider="'+x.id+'" data-active="'+(x.active?"0":"1")+'">'+(x.active?"Desactivar":"Activar")+'</button>'+(x.is_base?"":'<button class="btn danger-btn" data-delete-provider="'+x.id+'">Eliminar</button>')+'</div></article>').join("")+'</div>';document.getElementById("addProvider").onclick=()=>adminProviderEditor();document.querySelectorAll("[data-edit-provider]").forEach(b=>b.onclick=()=>adminProviderEditor(items.find(x=>String(x.id)===b.dataset.editProvider)));document.querySelectorAll("[data-toggle-provider]").forEach(b=>b.onclick=async()=>{await adminAction({action:"provider",data:{id:Number(b.dataset.toggleProvider),active:b.dataset.active==="1"}});adminPlatformsWorkspace()});document.querySelectorAll("[data-delete-provider]").forEach(b=>b.onclick=async()=>{if(confirm("¿Eliminar esta plataforma?")){await adminAction({action:"delete_content",type:"provider",id:Number(b.dataset.deleteProvider)});adminPlatformsWorkspace()}})}catch(e){w.innerHTML='<div class="danger">'+esc(e.message)+'</div>'}
}
function adminProviderEditor(x={}){
 showAdminModal('<div class="modal-head"><h3>'+(x.id?"Editar":"Nueva")+' plataforma</h3><button id="modalClose" class="btn">×</button></div><div class="form-grid"><input id="apName" class="input" placeholder="Nombre" value="'+esc(x.name||"")+'"><input id="apCode" class="input" placeholder="Código" value="'+esc(x.code||"")+'"></div><label class="toggle-row"><input id="apActive" type="checkbox" '+(x.active===false?"":"checked")+'> Activa</label><button id="apSave" class="btn primary">Guardar</button>');
 document.getElementById("modalClose").onclick=closeAdminModal;document.getElementById("apSave").onclick=async()=>{await adminAction({action:"provider",data:{...(x.id?{id:x.id}:{}),name:document.getElementById("apName").value.trim(),code:document.getElementById("apCode").value.trim(),is_base:!!x.is_base,active:document.getElementById("apActive").checked}});closeAdminModal();adminPlatformsWorkspace()}
}
async function adminChannelsWorkspace(){
 const w=document.getElementById("adminWorkspace");w.innerHTML='<div class="notice">Cargando canales…</div>';
 try{const r=await adminAction({action:"content"}),items=r.channels||[];w.innerHTML='<div class="section-title"><div><h2>Canales</h2><p class="muted">Administra la guía de canales DISH.</p></div><button id="addChannel" class="btn primary">+ Canal</button></div><div class="admin-content-list">'+items.map(x=>'<article class="card admin-content-row"><div><strong>CH '+esc(x.channel_number)+' • '+esc(x.name)+'</strong><div class="small muted">'+esc(x.satellite||"")+' • '+esc(x.format||"")+' • '+(x.active?"Activo":"Inactivo")+'</div></div><div class="user-actions"><button class="btn" data-edit-channel="'+x.id+'">Editar</button><button class="btn" data-toggle-channel="'+x.id+'" data-active="'+(x.active?"0":"1")+'">'+(x.active?"Desactivar":"Activar")+'</button><button class="btn danger-btn" data-delete-channel="'+x.id+'">Eliminar</button></div></article>').join("")+'</div>';document.getElementById("addChannel").onclick=()=>adminChannelEditor();document.querySelectorAll("[data-edit-channel]").forEach(b=>b.onclick=()=>adminChannelEditor(items.find(x=>String(x.id)===b.dataset.editChannel)));document.querySelectorAll("[data-toggle-channel]").forEach(b=>b.onclick=async()=>{await adminAction({action:"channel",data:{id:Number(b.dataset.toggleChannel),active:b.dataset.active==="1"}});adminChannelsWorkspace()});document.querySelectorAll("[data-delete-channel]").forEach(b=>b.onclick=async()=>{if(confirm("¿Eliminar este canal?")){await adminAction({action:"delete_content",type:"channel",id:Number(b.dataset.deleteChannel)});adminChannelsWorkspace()}})}catch(e){w.innerHTML='<div class="danger">'+esc(e.message)+'</div>'}
}
function adminChannelEditor(x={}){
 showAdminModal('<div class="modal-head"><h3>'+(x.id?"Editar":"Nuevo")+' canal</h3><button id="modalClose" class="btn">×</button></div><div class="form-grid"><input id="acName" class="input" placeholder="Nombre" value="'+esc(x.name||"")+'"><input id="acNum" class="input" placeholder="Número" value="'+esc(x.channel_number||"")+'"><input id="acSat" class="input" placeholder="Satélite" value="'+esc(x.satellite||"119°W")+'"><input id="acTrans" class="input" placeholder="Transponder" value="'+esc(x.transponder||"")+'"><input id="acFmt" class="input" placeholder="Formato" value="'+esc(x.format||"HD")+'"></div><label class="toggle-row"><input id="acActive" type="checkbox" '+(x.active===false?"":"checked")+'> Activo</label><button id="acSave" class="btn primary">Guardar</button>');
 document.getElementById("modalClose").onclick=closeAdminModal;document.getElementById("acSave").onclick=async()=>{await adminAction({action:"channel",data:{...(x.id?{id:x.id}:{}),name:document.getElementById("acName").value.trim(),channel_number:document.getElementById("acNum").value.trim(),satellite:document.getElementById("acSat").value.trim(),transponder:document.getElementById("acTrans").value.trim()||null,format:document.getElementById("acFmt").value.trim()||"HD",active:document.getElementById("acActive").checked}});closeAdminModal();adminChannelsWorkspace()}
}
async function adminScheduleWorkspace(){
 const w=document.getElementById("adminWorkspace");w.innerHTML='<div class="notice">Cargando programación…</div>';
 try{const r=await adminAction({action:"content"}),items=r.events||[];w.innerHTML='<div class="section-title"><div><h2>Programación</h2><p class="muted">Eventos guardados y verificación.</p></div><button id="addEvent" class="btn primary">+ Evento</button></div><div class="admin-events">'+(items.map(x=>'<article class="card admin-event-card"><strong>'+esc(x.title)+'</strong><div class="small muted">'+esc(x.sport||"")+' • '+safeDateTime(x.starts_at)+'</div><div class="small muted">'+esc(x.region||"")+' • '+(x.verified?"Verificado":"No verificado")+' • '+esc(x.status||"")+'</div><div class="user-actions"><button class="btn" data-edit-event="'+x.id+'">Editar</button><button class="btn danger-btn" data-delete-event="'+x.id+'">Eliminar</button></div></article>').join("")||'<div class="notice">Sin eventos guardados.</div>')+'</div>';document.getElementById("addEvent").onclick=()=>adminEventEditor({},r);document.querySelectorAll("[data-edit-event]").forEach(b=>b.onclick=()=>adminEventEditor(items.find(x=>String(x.id)===b.dataset.editEvent),r));document.querySelectorAll("[data-delete-event]").forEach(b=>b.onclick=async()=>{if(confirm("¿Eliminar este evento?")){await adminAction({action:"delete_content",type:"event",id:Number(b.dataset.deleteEvent)});adminScheduleWorkspace()}})}catch(e){w.innerHTML='<div class="danger">'+esc(e.message)+'</div>'}
}
function adminEventEditor(x={},ctx={providers:[],channels:[]}){
 const local=x.starts_at?new Date(new Date(x.starts_at).getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16):"";
 showAdminModal('<div class="modal-head"><h3>'+(x.id?"Editar":"Nuevo")+' evento</h3><button id="modalClose" class="btn">×</button></div><div class="form-grid"><input id="aeTitle" class="input" placeholder="Evento" value="'+esc(x.title||"")+'"><input id="aeSport" class="input" placeholder="Deporte" value="'+esc(x.sport||"")+'"><input id="aeStart" class="input" type="datetime-local" value="'+local+'"><input id="aeRegion" class="input" placeholder="Región" value="'+esc(x.region||"DO")+'"><select id="aeProvider" class="input"><option value="">Plataforma</option>'+(ctx.providers||[]).map(p=>'<option value="'+p.id+'" '+(String(x.provider_id||"")===String(p.id)?"selected":"")+'>'+esc(p.name)+'</option>').join("")+'</select><select id="aeChannel" class="input"><option value="">Canal</option>'+(ctx.channels||[]).map(ch=>'<option value="'+ch.id+'" '+(String(x.channel_id||"")===String(ch.id)?"selected":"")+'>'+esc(ch.channel_number+" • "+ch.name)+'</option>').join("")+'</select><input id="aeRights" class="input" placeholder="Derechos / alcance" value="'+esc(x.rights_scope||"")+'"><input id="aeStatus" class="input" placeholder="Estado" value="'+esc(x.status||"scheduled")+'"></div><label class="toggle-row"><input id="aeVerified" type="checkbox" '+(x.verified?"checked":"")+'> Programación verificada</label><button id="aeSave" class="btn primary">Guardar evento</button>');
 document.getElementById("modalClose").onclick=closeAdminModal;document.getElementById("aeSave").onclick=async()=>{const dt=document.getElementById("aeStart").value;await adminAction({action:"event",data:{...(x.id?{id:x.id}:{}),title:document.getElementById("aeTitle").value.trim(),sport:document.getElementById("aeSport").value.trim()||null,starts_at:dt?new Date(dt).toISOString():null,region:document.getElementById("aeRegion").value.trim()||null,provider_id:Number(document.getElementById("aeProvider").value)||null,channel_id:Number(document.getElementById("aeChannel").value)||null,rights_scope:document.getElementById("aeRights").value.trim()||null,status:document.getElementById("aeStatus").value.trim()||null,verified:document.getElementById("aeVerified").checked}});closeAdminModal();adminScheduleWorkspace()}
}
async function adminContentWorkspace(){return adminPlatformsWorkspace()}

async function adminLogsWorkspace(){const w=document.getElementById("adminWorkspace");w.innerHTML='<div class="notice">Cargando actividad…</div>';try{const r=await adminAction({action:"logs"});w.innerHTML=`<h2>Registro administrativo</h2><div class="audit-list">${(r.logs||[]).map(x=>`<article class="card audit-row"><strong>${esc(x.action)}</strong><span>${esc(x.target_type)} ${esc(x.target_id||"")}</span><time>${new Date(x.created_at).toLocaleString()}</time></article>`).join("")||'<div class="notice">Aún no hay acciones registradas.</div>'}</div>`}catch(e){w.innerHTML='<div class="danger">'+esc(e.message)+'</div>'}}
async function adminUsersPanel(){return adminControlCenter()}

async function adminAction(payload){const {data:{session}}=await sb.auth.getSession();const r=await fetch(CFG.url+"/functions/v1/admin-users",{method:"POST",headers:{"Content-Type":"application/json","apikey":CFG.key,"Authorization":"Bearer "+session.access_token},body:JSON.stringify(payload)});const j=await r.json();if(!r.ok)throw new Error(j.error||"No se pudo completar la acción");return j}
function bindAdminUsers(){document.querySelectorAll("[data-password-user]").forEach(b=>b.onclick=async()=>{const pw=prompt("Nueva contraseña para este usuario (mínimo 8 caracteres):");if(!pw)return;try{await adminAction({action:"password",user_id:b.dataset.passwordUser,password:pw});alert("Contraseña actualizada.")}catch(e){alert(e.message)}});document.querySelectorAll("[data-status]").forEach(b=>b.onclick=async()=>{if(!confirm(b.dataset.next==="blocked"?"¿Bloquear este usuario hasta que un administrador lo desbloquee?":"¿Desbloquear este usuario y restaurar su acceso?"))return;try{b.disabled=true;await adminAction({action:"status",user_id:b.dataset.status,status:b.dataset.next});await adminUsersWorkspace()}catch(e){b.disabled=false;alert("No se pudo cambiar el estado: "+e.message)}});document.querySelectorAll("[data-delete-user]").forEach(b=>b.onclick=async()=>{if(confirm("¿Eliminar definitivamente este usuario?")){try{await adminAction({action:"delete",user_id:b.dataset.deleteUser});adminUsersWorkspace()}catch(e){alert(e.message)}}})}

function adminPanel(){adminControlCenter()}

function loadSupabase(){
 // Backup CDN for browsers or networks blocking the primary script host.
 const sources=[
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.95.0/dist/umd/supabase.min.js",
  "https://unpkg.com/@supabase/supabase-js@2.95.0/dist/umd/supabase.js"
 ];
 let attempted=0,ready=false;
 const displayProblem=message=>{
  const msg=document.getElementById("msg");
  if(msg){msg.className="danger small";msg.textContent=message;}
  else if(!document.getElementById("login"))login(message);
 };
 async function initialize(){
  if(ready)return;
  if(!window.supabase?.createClient)throw new Error("El cliente de cuenta no se cargó.");
  ready=true;
  sb=window.supabase.createClient(CFG.url,CFG.key,{
   auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}
  });
  let recoveryEvent=false;
  sb.auth.onAuthStateChange(event=>{
   if(event==="PASSWORD_RECOVERY"){recoveryEvent=true;setTimeout(passwordRecovery,0);}
   if(event==="SIGNED_OUT"){currentUser=null;currentProfile=null;}
  });
  try{
   const {data,error}=await withTimeout(sb.auth.getSession(),8000);
   if(error)throw error;
   const user=data?.session?.user||null;
   if(user&&(recoveryEvent||new URLSearchParams(location.search).get("recovery")==="1"))return passwordRecovery();
   if(user)return openSession(user);
   const msg=document.getElementById("msg");
   // Preserve user input if the SDK finishes loading while they are typing.
   if(msg&&!msg.classList.contains("danger"))msg.textContent="Servicio de cuenta conectado. Introduce tus datos para entrar.";
   else if(!document.getElementById("login"))login();
  }catch(error){
   console.warn("Auth bootstrap unavailable",error);
   displayProblem("No se pudo restaurar la sesión. Prueba iniciar sesión nuevamente o utiliza «Recuperar acceso».");
  }
 }
 function nextSource(){
  if(ready)return;
  if(attempted>=sources.length){
   displayProblem("No se pudo cargar el servicio de acceso. Recarga la página o prueba otro navegador.");
   return;
  }
  const script=document.createElement("script");
  script.src=sources[attempted++];
  script.async=true;
  let settled=false;
  const timeout=setTimeout(()=>{if(settled)return;settled=true;script.onload=null;script.onerror=null;script.remove();nextSource();},10000);
  script.onload=()=>{if(settled)return;settled=true;clearTimeout(timeout);initialize().catch(error=>{
   console.warn("Supabase initialization",error);displayProblem("No se pudo iniciar el servicio de acceso. Recarga la página.");
  })};
  script.onerror=()=>{if(settled)return;settled=true;clearTimeout(timeout);script.remove();nextSource();};
  document.head.appendChild(script);
 }
 nextSource();
}

observeInterfaceLanguage();
login();loadSupabase();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js?v=107").catch(e=>console.warn("SW:",e)))}
