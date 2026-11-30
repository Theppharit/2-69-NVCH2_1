# สคริปต์ช่วยสร้างหน้า HTML (ใช้ส่วนหัว/ท้ายร่วมกัน) — ไม่จำเป็นต้องรันเมื่อใช้งานจริง
SCHOOL = "โรงเรียนตัวอย่างวิทยา"
NAV = [("index.html","หน้าแรก"),("about.html","เกี่ยวกับเรา"),("courses.html","หลักสูตร"),("news.html","ข่าวสาร"),("wheel.html","วงล้อสุ่ม"),("contact.html","ติดต่อ")]
def page(fname, title, body, extra_css="", extra_js=""):
    root = "" if fname == "index.html" else "../"
    pre = "" if fname == "index.html" else "../"
    def href(n): return n if fname=="index.html" and n=="index.html" else (("pages/"+n) if fname=="index.html" else ("../index.html" if n=="index.html" else n))
    nav = "".join(f'<a href="{href(n)}"{" aria-current=\"page\"" if n==fname else ""}>{t}</a>' for n,t in NAV)
    css = "".join(f'<link rel="stylesheet" href="{root}assets/css/{c}.css">' for c in ["base","layout"]+([extra_css] if extra_css else []))
    js = f'<script src="{root}assets/js/main.js"></script>' + (f'<script src="{root}assets/js/{extra_js}.js"></script>' if extra_js else "")
    html = f'''<!DOCTYPE html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | {SCHOOL}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Mitr:wght@400;500&family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">
{css}</head><body>
<header class="site-header"><div class="container">
<a class="brand" href="{root}index.html"><span class="brand-mark">ว</span>{SCHOOL}</a>
<button class="menu-btn" aria-expanded="false" aria-label="เมนู">เมนู</button>
<nav class="nav">{nav}</nav></div></header>
<main>{body}</main>
<footer class="site-footer"><div class="container"><div><strong>{SCHOOL}</strong><br>123 ถ.ตัวอย่าง ต.ตัวอย่าง จ.สุรินทร์ 32000</div><div>โทร 044-000-000<br><a href="mailto:info@school.example">info@school.example</a></div></div></footer>
{js}</body></html>'''
    open(fname if fname=="index.html" else "pages/"+fname,"w",encoding="utf-8").write(html)

def title(h,p): return f'<section class="page-title"><div class="container"><h1>{h}</h1><p>{p}</p></div></section>'

page("index.html","หน้าแรก",'''
<section class="hero"><div class="container"><div>
<h1>เรียนรู้ ลงมือทำ เติบโตไปด้วยกัน</h1>
<p>โรงเรียนที่ดูแลนักเรียนทุกคนตั้งแต่ชั้นอนุบาลถึงมัธยมศึกษาตอนปลาย พร้อมกิจกรรมและห้องเรียนที่เปิดโอกาสให้ทุกคนได้ลอง</p>
<div class="hero-actions"><a class="btn" href="pages/courses.html">ดูหลักสูตร</a><a class="btn btn-ghost" href="pages/wheel.html">ลองวงล้อสุ่มชื่อ</a></div></div>
<div class="hero-card"><h3>เปิดรับสมัครนักเรียนใหม่</h3><p class="meta">ปีการศึกษาถัดไป</p><p>ยื่นใบสมัครได้ที่ห้องธุรการ หรือติดต่อผ่านแบบฟอร์มออนไลน์</p><a class="btn" href="pages/contact.html">สมัครเรียน</a></div></div></section>
<section class="section"><div class="container"><div class="stats"><div><strong>1,200</strong>นักเรียน</div><div><strong>85</strong>ครูและบุคลากร</div><div><strong>40</strong>ปีแห่งการศึกษา</div></div></div></section>
<section class="section" style="padding-top:0"><div class="container"><h2>ข่าวล่าสุด</h2><div class="grid">
<article class="card"><div class="card-ph">รูปภาพ</div><h3>ประกาศกำหนดการสอบกลางภาค</h3><p class="meta">1 ธ.ค. 2569</p></article>
<article class="card"><div class="card-ph">รูปภาพ</div><h3>กิจกรรมวันเด็กแห่งชาติ</h3><p class="meta">28 พ.ย. 2569</p></article>
<article class="card"><div class="card-ph">รูปภาพ</div><h3>ผลการแข่งขันทักษะวิชาการ</h3><p class="meta">20 พ.ย. 2569</p></article></div></div></section>''')

page("about.html","เกี่ยวกับเรา",title("เกี่ยวกับเรา","ประวัติ วิสัยทัศน์ และบุคลากรของโรงเรียน")+'''
<section class="section"><div class="container"><h2>วิสัยทัศน์</h2><p>นักเรียนมีความรู้ มีทักษะชีวิต และพร้อมเป็นสมาชิกที่ดีของชุมชน</p><h2>พันธกิจ</h2><p>จัดการเรียนรู้ที่เน้นการปฏิบัติจริง ส่งเสริมคุณธรรม และใช้เทคโนโลยีอย่างเหมาะสม</p></div></section>''')

page("courses.html","หลักสูตร",title("หลักสูตร","แผนการเรียนในแต่ละระดับชั้น")+'''
<section class="section"><div class="container"><div class="grid">
<div class="card"><h3>ประถมศึกษา</h3><p>พื้นฐานการอ่าน เขียน คิดเลข และการเรียนรู้ผ่านการเล่น</p></div>
<div class="card"><h3>มัธยมศึกษาตอนต้น</h3><p>วิทยาศาสตร์ คณิตศาสตร์ ภาษา และชุมนุมตามความสนใจ</p></div>
<div class="card"><h3>มัธยมศึกษาตอนปลาย</h3><p>แผนวิทย์-คณิต ศิลป์-ภาษา และอาชีพ</p></div></div></div></section>''')

page("news.html","ข่าวสาร",title("ข่าวสาร","ประกาศและกิจกรรมของโรงเรียน")+'''
<section class="section"><div class="container"><div class="grid">'''+"".join(f'<article class="card"><div class="card-ph">รูปภาพ</div><h3>หัวข้อข่าวตัวอย่าง {i}</h3><p class="meta">วันที่ {i} ธ.ค. 2569</p><p>รายละเอียดข่าวโดยย่อ เพิ่มเนื้อหาจริงได้ภายหลัง</p></article>' for i in range(1,7))+'</div></div></section>')

page("contact.html","ติดต่อ",title("ติดต่อเรา","ส่งข้อความถึงโรงเรียน")+'''
<section class="section"><div class="container" style="max-width:640px"><form class="form" onsubmit="event.preventDefault();alert('ส่งข้อความแล้ว (ตัวอย่าง)')">
<label for="n">ชื่อ-นามสกุล</label><input id="n" required><label for="e">อีเมล</label><input id="e" type="email" required>
<label for="m">ข้อความ</label><textarea id="m" rows="5" required></textarea><p></p><button class="btn">ส่งข้อความ</button></form></div></section>''')

page("wheel.html","วงล้อสุ่มรายชื่อ",title("วงล้อสุ่มรายชื่อ","ใช้เลือกนักเรียนตอบคำถาม จับฉลากกลุ่ม หรือสุ่มลำดับนำเสนอ")+'''
<div class="container"><div class="wheel-app">
<div class="wheel-stage"><div class="pointer"></div><canvas id="wheel" width="800" height="800" aria-label="วงล้อสุ่ม"></canvas><button id="spin" class="spin-btn">หมุน</button></div>
<aside class="panel"><h3>รายชื่อ (1 บรรทัด = 1 ช่อง)</h3>
<textarea id="entries">สมชาย
สมหญิง
นภา
ธีรพงษ์
มานี
ปิติ
วีระ
ชูใจ</textarea>
<div class="panel-row"><button id="shuffle" class="btn">สลับลำดับ</button></div>
<label class="check"><input type="checkbox" id="remove"> ลบชื่อที่ได้ออกจากวงล้อ</label>
<h3 style="margin-top:18px">ผลที่ผ่านมา</h3><ol id="history" class="history"></ol>
<button id="clear-history" class="btn btn-ghost" style="padding:.3em .9em;font-size:.9rem">ล้างผล</button></aside></div></div>
<dialog id="result"><p class="meta">ผลการสุ่ม</p><h2 id="winner"></h2><button id="close" class="btn">ปิด</button></dialog>''',"wheel","wheel")
