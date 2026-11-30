/* โรงเรียนวิทยาปัญญา — main.js (ไม่ต้องใช้ไลบรารีใด ๆ) */
(function () {
  'use strict';

  var THEME_KEY = 'school-theme';
  var root = document.documentElement;
  var DAYS_TH = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
  var MONTHS_TH = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  var MONTHS_SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

  /* ---------- ธีมสว่าง/มืด ---------- */
  var themeBtn = document.querySelector('.theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ใช้งานต่อได้ */ }
    });
  }

  /* ---------- เมนูมือถือ ---------- */
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.burger');
  if (header && burger) {
    burger.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- ไฮไลต์เมนูหน้าปัจจุบัน ---------- */
  var page = document.body.getAttribute('data-page');
  document.querySelectorAll('.nav a[data-page]').forEach(function (a) {
    if (a.getAttribute('data-page') === page) a.setAttribute('aria-current', 'page');
  });

  /* ---------- แท็บกรองข่าว ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (tablist) {
    var target = document.querySelector(tablist.getAttribute('data-tabs'));
    if (!target) return;
    var buttons = tablist.querySelectorAll('button');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.setAttribute('aria-selected', String(b === btn)); });
        target.querySelectorAll('[data-cat]').forEach(function (item) {
          item.hidden = filter !== 'all' && item.getAttribute('data-cat') !== filter;
        });
      });
    });
  });

  /* ---------- นับถอยหลังเปิดรับสมัคร ---------- */
  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var target = new Date(el.getAttribute('data-countdown')).getTime();
    function tick() {
      var diff = target - Date.now();
      if (isNaN(target)) return;
      if (diff <= 0) { el.textContent = 'เปิดรับสมัครแล้ว'; return; }
      var d = Math.floor(diff / 86400000);
      var h = Math.floor(diff % 86400000 / 3600000);
      el.textContent = 'อีก ' + d + ' วัน ' + h + ' ชั่วโมง';
    }
    tick();
    setInterval(tick, 60000);
  });

  /* ---------- ตารางเรียนวันนี้ ---------- */
  var tt = document.getElementById('timetable');
  if (tt) {
    var SLOTS = [
      { s: '08:00', e: '08:30', n: 'เข้าแถวและโฮมรูม', brk: true },
      { s: '08:30', e: '09:20', p: 0 },
      { s: '09:20', e: '10:10', p: 1 },
      { s: '10:10', e: '10:30', n: 'พักเช้า', brk: true },
      { s: '10:30', e: '11:20', p: 2 },
      { s: '11:20', e: '12:10', p: 3 },
      { s: '12:10', e: '13:00', n: 'พักกลางวัน', brk: true },
      { s: '13:00', e: '13:50', p: 4 },
      { s: '13:50', e: '14:40', p: 5 },
      { s: '14:40', e: '15:30', p: 6 }
    ];
    /* ข้อมูลตัวอย่าง: ชั้น ม.2/1 — แก้เป็นของจริงได้ที่นี่ */
    var SUBJECTS = {
      1: ['คณิตศาสตร์', 'ภาษาไทย', 'วิทยาศาสตร์', 'ภาษาอังกฤษ', 'สังคมศึกษา', 'สุขศึกษา-พลศึกษา', 'คอมพิวเตอร์'],
      2: ['ภาษาอังกฤษ', 'คณิตศาสตร์', 'ภาษาไทย', 'วิทยาศาสตร์', 'ศิลปะ', 'ประวัติศาสตร์', 'แนะแนว'],
      3: ['วิทยาศาสตร์', 'ภาษาอังกฤษ', 'คณิตศาสตร์', 'ภาษาไทย', 'การงานอาชีพ', 'ดนตรี', 'ห้องสมุด'],
      4: ['ภาษาไทย', 'สังคมศึกษา', 'ภาษาอังกฤษ', 'คณิตศาสตร์', 'ปฏิบัติการวิทยาศาสตร์', 'ปฏิบัติการวิทยาศาสตร์', 'ภาษาจีน'],
      5: ['คณิตศาสตร์', 'วิทยาศาสตร์', 'ภาษาไทย', 'ภาษาอังกฤษ', 'พลศึกษา', 'ชุมนุม', 'ชุมนุม']
    };
    var dayLabel = document.getElementById('tt-day');
    var status = document.getElementById('tt-status');

    var toMin = function (t) { var a = t.split(':'); return +a[0] * 60 + +a[1]; };

    var bangkokNow = function () {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Bangkok', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var idx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
      return { day: idx, min: (+o.hour % 24) * 60 + +o.minute };
    };

    var renderTimetable = function () {
      var now = bangkokNow();
      var schoolDay = now.day >= 1 && now.day <= 5;
      var subjDay = schoolDay ? now.day : 1;
      var current = null;
      var html = '';
      SLOTS.forEach(function (slot) {
        var label = slot.brk ? slot.n : 'คาบ ' + (slot.p + 1) + ' ' + SUBJECTS[subjDay][slot.p];
        var cls = slot.brk ? 'is-break' : '';
        if (schoolDay) {
          if (now.min >= toMin(slot.e)) cls += ' is-past';
          else if (now.min >= toMin(slot.s)) { cls += ' is-now'; current = { label: label, left: toMin(slot.e) - now.min }; }
        }
        html += '<li class="' + cls.trim() + '"><time>' + slot.s + '</time><span>' + label + '</span></li>';
      });
      tt.innerHTML = html;
      if (dayLabel) dayLabel.textContent = 'ม.2/1 วัน' + DAYS_TH[schoolDay ? now.day : 1] + (schoolDay ? '' : ' (ตัวอย่าง)');
      if (!status) return;
      if (!schoolDay) status.textContent = 'วันนี้เป็นวันหยุด พบกันวันจันทร์ เวลา 08:00';
      else if (current) status.textContent = 'ตอนนี้ ' + current.label + ' อีก ' + current.left + ' นาที';
      else if (now.min < toMin(SLOTS[0].s)) status.textContent = 'โรงเรียนเริ่มเข้าแถว 08:00';
      else status.textContent = 'เลิกเรียนแล้ว พบกันพรุ่งนี้';
    };
    renderTimetable();
    setInterval(renderTimetable, 30000);
  }

  /* ---------- ปฏิทินกิจกรรม ---------- */
  var calRoot = document.getElementById('calendar');
  if (calRoot) {
    /* ข้อมูลตัวอย่าง — เพิ่ม/แก้กิจกรรมที่นี่ รูปแบบวันที่ YYYY-MM-DD */
    var EVENTS = [
      { d: '2026-12-07', t: 'สอบกลางภาค ภาคเรียนที่ 2 (7–11 ธ.ค.)', c: 'วิชาการ' },
      { d: '2026-12-10', t: 'วันรัฐธรรมนูญ หยุดทำการ', c: 'วันหยุด' },
      { d: '2026-12-18', t: 'กีฬาสีโรงเรียน', c: 'กิจกรรม' },
      { d: '2026-12-31', t: 'วันสิ้นปี หยุดทำการ', c: 'วันหยุด' },
      { d: '2027-01-09', t: 'วันเด็กแห่งชาติ เปิดบ้านกิจกรรม', c: 'กิจกรรม' },
      { d: '2027-01-15', t: 'เปิดรับสมัครนักเรียนใหม่ ม.1 และ ม.4', c: 'รับสมัคร' },
      { d: '2027-02-20', t: 'สอบคัดเลือกนักเรียนใหม่', c: 'รับสมัคร' },
      { d: '2027-03-05', t: 'ประกาศผลสอบคัดเลือก', c: 'รับสมัคร' },
      { d: '2027-03-26', t: 'ปิดภาคเรียนที่ 2', c: 'วิชาการ' }
    ];
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var key = function (y, m, d) { return y + '-' + pad(m + 1) + '-' + pad(d); };
    var todayKey = (function () { var t = new Date(); return key(t.getFullYear(), t.getMonth(), t.getDate()); })();

    var startAt = EVENTS.filter(function (e) { return e.d >= todayKey; })[0] || EVENTS[EVENTS.length - 1];
    var view = { y: +startAt.d.slice(0, 4), m: +startAt.d.slice(5, 7) - 1 };

    var grid = document.getElementById('cal-grid');
    var title = document.getElementById('cal-title');
    var list = document.getElementById('cal-list');

    var drawCalendar = function () {
      var first = new Date(view.y, view.m, 1).getDay();
      var days = new Date(view.y, view.m + 1, 0).getDate();
      title.textContent = MONTHS_TH[view.m] + ' ' + (view.y + 543);
      var html = '';
      ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].forEach(function (d) { html += '<div class="dow">' + d + '</div>'; });
      for (var i = 0; i < first; i++) html += '<div class="off"></div>';
      var monthEvents = [];
      for (var d = 1; d <= days; d++) {
        var k = key(view.y, view.m, d);
        var ev = EVENTS.filter(function (e) { return e.d === k; });
        monthEvents = monthEvents.concat(ev);
        var cls = (ev.length ? 'has-event ' : '') + (k === todayKey ? 'today' : '');
        html += '<div class="' + cls.trim() + '"><b>' + d + '</b>' + ev.map(function (e) { return '<small>' + e.t + '</small>'; }).join('') + '</div>';
      }
      grid.innerHTML = html;
      list.innerHTML = monthEvents.length ? monthEvents.map(function (e) {
        var dd = +e.d.slice(8, 10);
        return '<li><div class="date"><b>' + dd + '</b><small>' + MONTHS_SHORT[view.m] + '</small></div>' +
          '<div><h3>' + e.t + '</h3><p>' + e.c + '</p></div></li>';
      }).join('') : '<li><div class="date"><b>–</b></div><div><h3>เดือนนี้ไม่มีกิจกรรมที่บันทึกไว้</h3><p>กดลูกศรเพื่อดูเดือนอื่น</p></div></li>';
    };

    document.getElementById('cal-prev').addEventListener('click', function () {
      view.m--; if (view.m < 0) { view.m = 11; view.y--; } drawCalendar();
    });
    document.getElementById('cal-next').addEventListener('click', function () {
      view.m++; if (view.m > 11) { view.m = 0; view.y++; } drawCalendar();
    });
    drawCalendar();
  }

  /* ---------- ฟอร์มติดต่อ: เปิดโปรแกรมอีเมลของผู้ใช้ (ไม่มีระบบหลังบ้าน) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = new FormData(form);
      var body = 'ชื่อ: ' + f.get('name') + '\nอีเมลติดต่อกลับ: ' + f.get('email') + '\n\n' + f.get('message');
      var href = 'mailto:' + form.getAttribute('data-to') +
        '?subject=' + encodeURIComponent('[' + f.get('topic') + '] จากเว็บไซต์โรงเรียน') +
        '&body=' + encodeURIComponent(body);
      document.getElementById('form-status').textContent = 'กำลังเปิดโปรแกรมอีเมลของคุณ กดส่งในโปรแกรมอีเมลเพื่อส่งข้อความ';
      window.location.href = href;
    });
  }
})();
