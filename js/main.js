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
      const parentCard = this.closest('.app-card');
      if (parentCard) parentCard.classList.add('selected');
    });
  });

  // ตั้งค่าเริ่มต้น
  const defaultRadio = document.querySelector('input[name="selected-app"]:checked');
  if (defaultRadio) defaultRadio.dispatchEvent(new Event('change'));

  // 2. Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
