['มาแล้วครับ','ภาพชัดมาก'].forEach(addLine);
$('#form').onsubmit=e=>{e.preventDefault();addLine(e.target[0].value);e.target.reset();};
$('#start').onclick=async()=>{
  try{
    $('#cam').srcObject=await navigator.mediaDevices.getUserMedia({video:true,audio:true});
    $('#msg').textContent='แสดงภาพจากกล้องในเครื่องเท่านั้น ยังไม่ได้ถ่ายทอดจริง';
  }catch{ $('#msg').textContent='เปิดกล้องไม่ได้ กรุณาอนุญาตการใช้กล้องและไมโครโฟน'; }
};
