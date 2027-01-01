const cards=document.getElementById("cards"),search=document.getElementById("search"),filters=document.getElementById("filters"),count=document.getElementById("resultCount"),empty=document.getElementById("empty");let category="all",visibleLimit=60,filtered=[];
const labels={planet:"Планеты",star:"Звёзды",galaxy:"Галактики",blackhole:"Чёрные дыры",nebula:"Туманности",phenomenon:"Явления"};
const moreButton=document.createElement("button");moreButton.type="button";moreButton.className="load-more";moreButton.textContent="ПОКАЗАТЬ ЕЩЁ";cards.after(moreButton);
function render(reset=true){
 if(reset)visibleLimit=60;
 const q=search.value.trim().toLocaleLowerCase("ru");
 filtered=COSMOS.filter(x=>(category==="all"||x.category===category)&&[x.name,x.tag,x.description,x.fact,String(x.diameterKm||"")].join(" ").toLocaleLowerCase("ru").includes(q));
 const page=filtered.slice(0,visibleLimit);
 cards.innerHTML=page.map(x=>'<article class="cosmic-card" style="--orb:'+x.color+'" tabindex="0" role="button" data-id="'+x.id+'"><div class="card-top"><span class="symbol">'+x.symbol+'</span><span class="tag">'+x.tag+'</span></div><h3>'+x.name+'</h3><p>'+x.description+'</p>'+(x.diameterKm?'<div class="planet-size">ДИАМЕТР <b>'+x.diameterKm.toLocaleString("ru-RU")+' км</b></div>':'')+'<span class="more">ИНТЕРЕСНЫЙ ФАКТ ↗</span></article>').join("");
 count.textContent=filtered.length.toLocaleString("ru-RU")+" / "+COSMOS.length.toLocaleString("ru-RU")+" ОБЪЕКТОВ";
 empty.hidden=filtered.length!==0;
 moreButton.hidden=visibleLimit>=filtered.length;
 cards.querySelectorAll(".cosmic-card").forEach(card=>{
  const open=()=>{const x=COSMOS.find(o=>o.id===card.dataset.id);alert(x.name+"\n\n"+x.description+(x.diameterKm?"\n\nДиаметр: "+x.diameterKm.toLocaleString("ru-RU")+" км":"")+"\n\nФАКТ: "+x.fact+"\n\nКатегория: "+labels[x.category]);};
  card.addEventListener("click",open);
  card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
 });
}
moreButton.addEventListener("click",()=>{visibleLimit+=60;render(false);});
filters.addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;category=b.dataset.filter;filters.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));render();});
search.addEventListener("input",()=>render());
document.querySelectorAll(".map-node").forEach(n=>n.addEventListener("click",()=>{category=n.dataset.filter;filters.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x.dataset.filter===category));render();}));
render();
