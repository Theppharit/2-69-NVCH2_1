(function(){
  var nav=document.querySelector('.nav'),burger=document.querySelector('.burger');
  if(burger){burger.addEventListener('click',function(){
    var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});}
  document.querySelectorAll('.dd > button').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();var d=b.parentNode,o=d.classList.toggle('open');
      b.setAttribute('aria-expanded',o);});});
  function closeAll(){document.querySelectorAll('.dd.open').forEach(function(d){d.classList.remove('open');});}
  document.addEventListener('click',closeAll);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();}});
  // quick search: filters shortcut chips on the home page
  var q=document.getElementById('q');
  if(q){q.addEventListener('input',function(){
    var v=q.value.trim().toLowerCase();
    document.querySelectorAll('.chips a').forEach(function(a){
      a.hidden=v&&a.textContent.toLowerCase().indexOf(v)===-1;});});}
  // count-up numbers
  document.querySelectorAll('[data-count]').forEach(function(el){
    var end=+el.dataset.count,t=0,step=Math.max(1,Math.round(end/40));
    var id=setInterval(function(){t+=step;if(t>=end){t=end;clearInterval(id);}
      el.textContent=t.toLocaleString('th-TH');},30);});
  // contact form (static demo: shows a message, sends nothing)
  var f=document.querySelector('form.contact');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();
    f.querySelector('.ok').textContent='รับข้อความแล้ว (ตัวอย่างเว็บไซต์ ยังไม่ได้ส่งจริง)';f.reset();});}
  var y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear()+543;}
})();
