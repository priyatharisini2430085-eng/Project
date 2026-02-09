document.addEventListener("DOMContentLoaded", () => {

  /* ================= MODAL ================= */

  const quoteModal = document.getElementById("quoteModal");
  const closeQuote = document.getElementById("closeQuote");

  function openQuoteModal() {
    quoteModal.style.display = "flex";
  }

  function closeQuoteModal() {
    quoteModal.style.display = "none";
  }

  closeQuote.addEventListener("click", closeQuoteModal);
  const closeQuoteBtn = document.getElementById("closeQuoteBtn");

if (closeQuoteBtn) {
  closeQuoteBtn.addEventListener("click", () => {
    quoteModal.style.display = "none";
  });
}

  /* ================= FORM + VENDOR SECTION ================= */

  const form = document.getElementById("experienceForm");
  const vendorSection = document.getElementById("vendorSection");
  const vendorGrid = document.getElementById("vendorGrid");

  /* ================= VENDOR DATA (UNCHANGED) ================= */

  const vendorData = {
    Wedding: [
      { name: "Vendor ABC", type: "Wedding Decoration", price: 120000, rating: 4.8, image: "images/vendors/wedding-decor.png" },
      { name: "Elite DJ Crew", type: "DJ & Music", price: 45000, rating: 4.6, image: "images/vendors/dj.png" },
      { name: "Great Food Co.", type: "Premium Catering", price: 90000, rating: 4.7, image: "images/vendors/catering.png" }
    ],
    Proposal: [
      { name: "Romantic Moments", type: "Proposal Setup", price: 60000, rating: 4.9, image: "images/vendors/proposal.png" },
      { name: "Violin Vibes", type: "Live Music", price: 30000, rating: 4.7, image: "images/vendors/violin.png" }
    ],
    Birthday: [
      { name: "Party Popperz", type: "Birthday Decoration", price: 40000, rating: 4.5, image: "images/vendors/birthday.png" },
      { name: "DJ Beats", type: "DJ & Entertainment", price: 35000, rating: 4.6, image: "images/vendors/dj2.png" }
    ],
    Anniversary: [
      { name: "Elegant Events", type: "Decor & Lighting", price: 70000, rating: 4.6, image: "images/vendors/anniversary.png" },
      { name: "Chef on Cloud", type: "Fine Dining", price: 80000, rating: 4.8, image: "images/vendors/finedining.png" }
    ]
  };

  /* ================= HELPERS ================= */

  function formatPrice(amount) {
    return "₹" + amount.toLocaleString("en-IN");
  }

  /* ================= FORM SUBMIT ================= */

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const event = document.getElementById("event").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    if (!event) {
      alert("Please select an event type");
      return;
    }

    vendorGrid.innerHTML = "";

    /* ✅ SHOW VENDOR SECTION */
    vendorSection.style.display = "block";

    vendorData[event].forEach(vendor => {

      const card = document.createElement("div");
      card.className = "vendor-card";

      card.innerHTML = `
        <img src="${vendor.image}" alt="${vendor.name}">
        <h3>${vendor.name}</h3>
        <p>${vendor.type}</p>
        <span>⭐ ${vendor.rating}</span>
        <strong>${formatPrice(vendor.price)}</strong>
        <button class="get-quote-btn">Get Quote</button>
      `;

      card.querySelector(".get-quote-btn").addEventListener("click", () => {
        saveBooking({
                event: event,
                email: email,
  phone: phone,
  vendor: vendor.name,
  price: vendor.price
});


        /* ===== FILL MODAL ===== */

        document.getElementById("qsPassenger").innerHTML = `
          <strong>Event:</strong> ${event}<br>
          <strong>Email:</strong> ${email}<br>
          <strong>Phone:</strong> ${phone}
        `;

        document.getElementById("qsVendors").innerHTML = `
          <li>${vendor.name} — ${formatPrice(vendor.price)}</li>
        `;

        document.getElementById("qsTotal").textContent =
          formatPrice(vendor.price);

        openQuoteModal();
      });

      vendorGrid.appendChild(card);
    });

    /* ✅ AUTO SCROLL */
    vendorSection.scrollIntoView({ behavior: "smooth" });
  });
/* ================= MANAGE BOOKINGS ================= */

const manageLink = document.getElementById("manageLink");
const manageSection = document.getElementById("manageSection");

// This will store the latest quote (mock dashboard data)
let latestBooking = null;

// When quote modal opens, save booking
function saveBooking(data) {
  latestBooking = data;
}

// Handle Manage click
if (manageLink) {
  manageLink.addEventListener("click", (e) => {
    e.preventDefault();

    if (!latestBooking) {
      alert("No bookings yet. Please request a quote first.");
      return;
    }

    document.getElementById("manageDetails").innerHTML = `
      <p><strong>Event:</strong> ${latestBooking.event}</p>
      <p><strong>Email:</strong> ${latestBooking.email}</p>
      <p><strong>Phone:</strong> ${latestBooking.phone}</p>
      <p><strong>Enhancement:</strong> ${latestBooking.vendor}</p>
      <p><strong>Total:</strong> ₹${latestBooking.price.toLocaleString("en-IN")}</p>
      <p class="status">Status: Pending Airline Approval</p>
    `;

    manageSection.style.display = "block";
    manageSection.scrollIntoView({ behavior: "smooth" });
  });
}

});
