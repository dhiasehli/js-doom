(function () {
  const list = document.querySelector('.list-products');
  const totalEl = document.querySelector('.total');

  if (!list || !totalEl) return;

  const getCardElements = (root) => {
    const card = root.closest('.card');
    if (!card) return null;
    const qtyEl = card.querySelector('.quantity');
    const priceEl = card.querySelector('.unit-price');
    return { card, qtyEl, priceEl };
  };

  const parsePrice = (text) => {
    if (!text) return 0;
    const n = parseFloat(text.replace(/[^0-9.\-]+/g, ''));
    return isNaN(n) ? 0 : n;
  };

  const updateTotal = () => {
    let sum = 0;
    const cards = list.querySelectorAll('.card');
    cards.forEach((card) => {
      const priceEl = card.querySelector('.unit-price');
      const qtyEl = card.querySelector('.quantity');
      const price = parsePrice(priceEl?.textContent || '0');
      const qty = parseInt(qtyEl?.textContent || '0', 10) || 0;
      sum += price * qty;
    });
    totalEl.textContent = `${sum} $`;
  };

  list.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (target.classList.contains('fa-plus-circle')) {
      const els = getCardElements(target);
      if (!els || !els.qtyEl) return;
      const current = parseInt(els.qtyEl.textContent || '0', 10) || 0;
      els.qtyEl.textContent = String(current + 1);
      updateTotal();
      return;
    }

    if (target.classList.contains('fa-minus-circle')) {
      const els = getCardElements(target);
      if (!els || !els.qtyEl) return;
      const current = parseInt(els.qtyEl.textContent || '0', 10) || 0;
      if (current > 0) {
        els.qtyEl.textContent = String(current - 1);
        updateTotal();
      }
      return;
    }

    if (target.classList.contains('fa-trash-alt')) {
      const innerCardBody = target.closest('.card-body');
      const wrapper = innerCardBody ? innerCardBody.closest('.card')?.parentElement : null;
      if (wrapper) {
        wrapper.remove();
        updateTotal();
      }
      return;
    }

    if (target.classList.contains('fa-heart')) {
      target.classList.toggle('text-danger');
      return;
    }
  });

  updateTotal();
})();
