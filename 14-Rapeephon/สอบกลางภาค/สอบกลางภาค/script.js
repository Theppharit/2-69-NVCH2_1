document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isExpanded));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const itemSelect = document.getElementById("itemSelect");
  const orderSection = document.getElementById("order-form");

  document.querySelectorAll(".select-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (itemSelect && btn.dataset.item) {
        itemSelect.value = btn.dataset.item;
      }
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const thriftForm = document.getElementById("thriftForm");
  const thriftResult = document.getElementById("thriftResult");

  if (thriftForm && thriftResult) {
    thriftForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = document.getElementById("customerName").value.trim();
      const emailVal = document.getElementById("customerEmail").value.trim();
      const phoneVal = document.getElementById("customerPhone").value.trim();
      const itemVal = itemSelect ? itemSelect.value : "";
      const noteVal = document.getElementById("customerNote").value.trim();

      const nameErr = document.getElementById("nameErr");
      const emailErr = document.getElementById("emailErr");
      const phoneErr = document.getElementById("phoneErr");
      const itemErr = document.getElementById("itemErr");

      nameErr.textContent = "";
      emailErr.textContent = "";
      phoneErr.textContent = "";
      itemErr.textContent = "";
      thriftResult.className = "result-box";
      thriftResult.style.display = "none";

      let valid = true;

      if (!nameVal) {
        nameErr.textContent = "กรุณากรอกชื่อ - นามสกุล";
        valid = false;
      }
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailErr.textContent = "กรุณากรอกอีเมลให้ถูกต้อง";
        valid = false;
      }
      if (!phoneVal || !/^0\d{8,9}$/.test(phoneVal)) {
        phoneErr.textContent = "กรุณากรอกเบอร์โทรศัพท์ 9–10 หลักให้ถูกต้อง";
        valid = false;
      }
      if (!itemVal) {
        itemErr.textContent = "กรุณาเลือกรายการเสื้อผ้าหรือหัวข้อ";
        valid = false;
      }

      if (!valid) return;

      thriftResult.textContent = "";
      const titleEl = document.createElement("strong");
      titleEl.textContent = "บันทึกการจอง/สั่งซื้อเรียบร้อยแล้ว!";
      thriftResult.appendChild(titleEl);
      thriftResult.appendChild(document.createElement("br"));

      const userLine = document.createElement("span");
      userLine.textContent = `ผู้ติดต่อ: ${nameVal} (${emailVal} | ${phoneVal})`;
      thriftResult.appendChild(userLine);
      thriftResult.appendChild(document.createElement("br"));

      const itemLine = document.createElement("span");
      itemLine.textContent = `รายการ: ${itemVal}`;
      thriftResult.appendChild(itemLine);

      if (noteVal) {
        thriftResult.appendChild(document.createElement("br"));
        const noteLine = document.createElement("span");
        noteLine.textContent = `รายละเอียดเพิ่มเติม: ${noteVal}`;
        thriftResult.appendChild(noteLine);
      }

      thriftResult.className = "result-box success";
      thriftResult.style.display = "block";
      thriftForm.reset();
    });
  }
});
