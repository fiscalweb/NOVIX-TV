// Links abaixo apontam para páginas/canais oficiais. A reprodução depende das permissões de cada emissora.
const channels = [
 {name:"TV Brasil",category:"Notícias",initial:"TB",description:"Programação pública da comunicação pública brasileira.",url:"https://www.youtube.com/@tvbrasil"},
 {name:"Canal Gov",category:"Notícias",initial:"GOV",description:"Notícias, serviços e transmissões do Governo Federal.",url:"https://www.youtube.com/@CanalGov"},
 {name:"NASA",category:"Ciência",initial:"NASA",description:"Ciência, espaço e transmissões oficiais da NASA.",url:"https://www.youtube.com/@NASA"},
 {name:"NASA Live",category:"Ciência",initial:"N+",description:"Página oficial com transmissões e eventos da NASA.",url:"https://www.nasa.gov/nasatv/"},
 {name:"DW Brasil",category:"Notícias",initial:"DW",description:"Jornalismo internacional e reportagens.",url:"https://www.youtube.com/@dwbrasil"},
 {name:"France 24",category:"Notícias",initial:"F24",description:"Notícias internacionais em transmissão oficial.",url:"https://www.youtube.com/@FRANCE24"},
 {name:"Al Jazeera English",category:"Notícias",initial:"AJ",description:"Cobertura internacional em inglês.",url:"https://www.youtube.com/@AlJazeeraEnglish"},
 {name:"Euronews",category:"Notícias",initial:"EU",description:"Notícias internacionais e atualidades.",url:"https://www.youtube.com/@euronews"},
 {name:"Red Bull TV",category:"Esportes",initial:"RB",description:"Esportes, aventura, música e cultura; catálogo pode variar.",url:"https://www.redbull.com/int-en/tv"},
 {name:"Olympics",category:"Esportes",initial:"OL",description:"Vídeos e eventos olímpicos oficiais.",url:"https://www.youtube.com/@Olympics"},
 {name:"TVCultura",category:"Cultura",initial:"C",description:"Conteúdo cultural e educativo da TV Cultura.",url:"https://www.youtube.com/@tvcultura"},
 {name:"The Met",category:"Cultura",initial:"MET",description:"Arte, exposições e conteúdo do Metropolitan Museum.",url:"https://www.youtube.com/@ metmuseum".replace(" ","")},
 {name:"Smithsonian",category:"Documentários",initial:"SM",description:"História, ciência, cultura e natureza.",url:"https://www.youtube.com/@Smithsonian"},
 {name:"National Geographic",category:"Documentários",initial:"NG",description:"Documentários e vídeos de ciência e natureza.",url:"https://www.youtube.com/@NatGeo"},
 {name:"PBS",category:"Documentários",initial:"PBS",description:"Documentários, cultura e educação.",url:"https://www.youtube.com/@pbs"},
 {name:"C-SPAN",category:"Notícias",initial:"C",description:"Debates e cobertura institucional dos EUA.",url:"https://www.youtube.com/@CSPAN"},
 {name:"Classic Arts",category:"Música",initial:"CA",description:"Apresentações de música clássica e artes.",url:"https://www.youtube.com/@medici.tv"},
 {name:"KEXP",category:"Música",initial:"K",description:"Sessões musicais e apresentações ao vivo.",url:"https://www.youtube.com/@kexp"},
 {name:"ARTE.tv",category:"Cultura",initial:"AR",description:"Documentários, cultura e artes europeias.",url:"https://www.arte.tv/"},
 {name:"Pluto TV",category:"Entretenimento",initial:"P",description:"Serviço com canais gratuitos; catálogo depende do país.",url:"https://pluto.tv/br"}
];
const cats=["Todos",...new Set(channels.map(c=>c.category))];let active="Todos";
const $=s=>document.querySelector(s);
function renderCats(){$("#categories").innerHTML=cats.map(c=>`<button class="cat ${c===active?"active":""}" data-cat="${c}">${c}</button>`).join("");document.querySelectorAll(".cat").forEach(b=>b.onclick=()=>{active=b.dataset.cat;renderCats();renderChannels()})}
function renderChannels(){const q=$("#search").value.toLocaleLowerCase("pt-BR");const list=channels.filter(c=>(active==="Todos"||c.category===active)&&(`${c.name} ${c.category} ${c.description}`).toLocaleLowerCase("pt-BR").includes(q));$("#channels").innerHTML=list.length?list.map((c,i)=>`<article class="channel"><div class="channel-top"><div class="logo">${c.initial}</div><div><h3>${c.name}</h3><small>${c.category}</small></div></div><p>${c.description}</p><div class="actions"><button class="watch" data-index="${channels.indexOf(c)}">Ver canal</button><a class="external" href="${c.url}" target="_blank" rel="noopener noreferrer">Abrir transmissão ↗</a></div></article>`).join(""):'<div class="empty">Nenhum canal encontrado. Tente outra busca.</div>';document.querySelectorAll(".watch").forEach(b=>b.onclick=()=>playChannel(channels[Number(b.dataset.index)]))}
function playChannel(c){$("#playingTitle").textContent=c.name;$("#playerWrap").innerHTML=`<div class="empty-player"><div class="play-symbol">▶</div><h3>${c.name}</h3><p>Abra a página oficial para assistir à transmissão.</p><a class="external" href="${c.url}" target="_blank" rel="noopener noreferrer">Abrir transmissão oficial ↗</a></div>`;$("#playerNote").textContent="A emissora controla o player e a disponibilidade da transmissão. O NOVIX TV não hospeda nem retransmite o sinal.";$("#playerWrap").scrollIntoView({behavior:"smooth",block:"center"});}

$("#search").addEventListener("input",renderChannels);$("#themeBtn").onclick=()=>document.body.classList.toggle("light");$("#year").textContent=new Date().getFullYear();renderCats();renderChannels();