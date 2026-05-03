document.addEventListener('DOMContentLoaded', () => {
  // 1. App Selection Logic
  const appRadios = document.querySelectorAll('input[name="selected-app"]');
  const appNameInput = document.getElementById('app-name');
  const appPriceInput = document.getElementById('app-price');
  const summaryAppName = document.getElementById('summary-app-name');
  const summaryAppPrice = document.getElementById('summary-app-price');
  const appCards = document.querySelectorAll('.app-card');

  appRadios.forEach(radio => {
    radio.addEventListener('change', function() {
      const selectedApp = this.value;
      const selectedPrice = this.dataset.price;
      appNameInput.value = selectedApp;
      appPriceInput.value = selectedPrice;
      summaryAppName.textContent = selectedApp;
      summaryAppPrice.textContent = '฿' + selectedPrice;
      appCards.forEach(c => c.classList.remove('selected'));
      if(this.closest('.app-card')) this.closest('.app-card').classList.add('selected');
    });
  });

  // 2. AJAX Form Submission & Modal
  const form = document.getElementById('payment-form');
  const modal = document.getElementById('success-modal');
  const closeBtns = document.querySelectorAll('.close-modal, .close-modal-btn');

  if (form && modal) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); // 🛑 ป้องกันการเปลี่ยนหน้า
      
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '⏳ กำลังตรวจสอบและส่งข้อมูล...';

      const formData = new FormData(form);
      const appName = document.getElementById('app-name').value;
      const appPrice = document.getElementById('app-price').value;
      const email = document.getElementById('email').value;

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData
        });
        const result = await response.json();

        if (result.success) {
          // อัปเดตข้อมูลใน Modal
          document.getElementById('modal-app-name').textContent = appName;
          document.getElementById('modal-app-price').textContent = '฿' + appPrice;
          document.getElementById('modal-email').textContent = email;
          
          // แสดง Modal
          modal.classList.add('show');
          form.reset(); // ล้างฟอร์ม
        } else {
          alert('❌ เกิดข้อผิดพลาด: ' + (result.message || 'กรุณาลองใหม่อีกครั้ง'));
        }
      } catch (error) {
        alert('❌ ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาตรวจสอบอินเทอร์เน็ต');
        console.error(error);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });

    // ปิด Modal
    const closeModal = () => {
      modal.classList.remove('show');
    };
    closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
    window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  }
});

