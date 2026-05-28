const form = document.querySelector("#profitForm");
const result = document.querySelector("#profitResult");
const contactForm = document.querySelector(".contact-form");

function formatMoney(value) {
  return new Intl.NumberFormat("sw-TZ", {
    style: "currency",
    currency: "TZS",
    maximumFractionDigits: 0
  }).format(value);
}

function updateProfit() {
  const birds = Number(document.querySelector("#birds").value) || 0;
  const cost = Number(document.querySelector("#cost").value) || 0;
  const extra = Number(document.querySelector("#extra").value) || 0;
  const price = Number(document.querySelector("#price").value) || 0;
  const sales = birds * price;
  const expenses = birds * cost + extra;
  const profit = sales - expenses;

  result.textContent = `Faida makadirio: ${formatMoney(profit)}`;
}

form.addEventListener("input", updateProfit);

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const message = document.querySelector("#message").value.trim();
  const text = `Habari Kuku Bora Farm, naitwa ${name}. Simu yangu ni ${phone}. ${message}`;
  const whatsappUrl = `https://wa.me/255700000000?text=${encodeURIComponent(text)}`;

  window.open(whatsappUrl, "_blank", "noopener");
});

updateProfit();
