$('#cat').innerHTML=CATS.map(c=>`<option>${c}</option>`).join('');
$('input[type=file]').onchange=e=>{
  const f=e.target.files[0];
  $('#preview').hidden=!f;
  if(f) $('#preview').src=URL.createObjectURL(f);
};
$('#form').onsubmit=e=>{e.preventDefault();$('#msg').textContent='ตัวอย่างเท่านั้น: ยังไม่ได้ส่งไฟล์ขึ้นเซิร์ฟเวอร์';};
