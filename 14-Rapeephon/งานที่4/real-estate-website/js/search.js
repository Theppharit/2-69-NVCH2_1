/* Houses page: search by name/location, price range, bedrooms, type, sorting */
const Search={
 filter(list,f){
  const q=(f.q||"").trim().toLowerCase();
  const inPrice=p=>f.price==="lt3"?p<3:f.price==="3to5"?p>=3&&p<=5:f.price==="gt5"?p>5:true;
  const out=list.filter(h=>(!q||(h.name+" "+h.loc).toLowerCase().includes(q))&&inPrice(h.price)&&(f.beds==="all"||h.beds>=+f.beds)&&(f.type==="all"||h.type===f.type));
  if(f.sort==="asc")out.sort((a,b)=>a.price-b.price);if(f.sort==="desc")out.sort((a,b)=>b.price-a.price);
  return out;
 }
};
(()=>{
 const list=$("#house-list");if(!list)return;
 const ids=["q","price","beds","type","sort"],el=Object.fromEntries(ids.map(i=>[i,document.getElementById(i)]));
 el.q.value=new URLSearchParams(location.search).get("q")||"";
 const run=()=>{const f=Object.fromEntries(ids.map(i=>[i,el[i].value]));const r=Search.filter(HOUSES.slice(),f);$("#result-count").textContent=`พบ ${r.length} หลัง`;renderHouses(list,r)};
 ids.forEach(i=>el[i].addEventListener(i==="q"?"input":"change",run));
 $("#filter-reset").onclick=()=>{el.q.value="";["price","beds","type"].forEach(i=>el[i].value="all");el.sort.value="default";run()};
 run();
})();
