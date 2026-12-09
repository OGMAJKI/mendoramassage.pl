const massagesData = [
  {
    name: "Masaż aromaterapia",
    price: "160 zł",
    duration: "80 min",
    category: "relaks",
    desc: "Odprężający masaż całego ciała z użyciem ciepłych, naturalnych olejków eterycznych."
  },
  {
    name: "Masaż stemplami ziołowymi",
    price: "160 zł",
    duration: "120 min",
    category: "relaks",
    desc: "Głęboko rozgrzewający rytuał wykonywany bawełnianymi sakiewkami wypełnionymi mieszanką ziół."
  },
  {
    name: "Masaż stawów",
    price: "120 zł",
    duration: "60 min",
    category: "terapia",
    desc: "Ukierunkowana praca poprawiająca ruchomość stawów, redukująca sztywność i napięcie."
  },
  {
    name: "Masaż relaksacyjny",
    price: "150 zł",
    duration: "60 min",
    category: "relaks",
    desc: "Spokojne, płynne ruchy wyciszające układ nerwowy i uwalniające codzienny stres."
  },
  {
    name: "Masaż limfatyczny",
    price: "150 zł",
    duration: "60 min",
    category: "terapia",
    desc: "Delikatny drenaż usprawniający krążenie limfy, zmniejszający obrzęki i uczucie ciężkości."
  },
  {
    name: "Masaż klasyczny",
    price: "120 zł",
    duration: "60 min",
    category: "terapia",
    desc: "Tradycyjna technika rozluźniająca spięte mięśnie i przywracająca prawidłowe krążenie."
  },
  {
    name: "Masaż bańką chińską",
    price: "120 zł",
    duration: "60 min",
    category: "terapia",
    desc: "Intensywny masaż podciśnieniowy ujędrniający skórę, pobudzający krążenie i redukujący napięcia."
  },
  {
    name: "Masaż miodem",
    price: "150 zł",
    duration: "60 min",
    category: "relaks",
    desc: "Oczyszczający i odżywczy rytuał na bazie naturalnego, ciepłego miodu wygładzającego skórę."
  },
  {
    name: "Masaż świecą",
    price: "160 zł",
    duration: "90 min",
    category: "relaks",
    desc: "Zmysłowy masaż ciepłym olejkiem z roztopionej świecy aromaterapeutycznej z masłem shea."
  },
  {
    name: "Masaż relaksacyjny stóp i dłoni",
    price: "160 zł",
    duration: "90 min",
    category: "relaks",
    desc: "Głęboko kojący zabieg koncentrujący się na receptorach stóp oraz zmęczonych dłoniach."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  const pricingGrid = document.getElementById("pricingGrid");
  const massageSelect = document.getElementById("selectedMassage");
  const filterBtns = document.querySelectorAll(".filter-btn");

  function renderMassages(filter = "all") {
    pricingGrid.innerHTML = "";
    const filtered = filter === "all"
      ? massagesData
      : massagesData.filter(item => item.category === filter);

    filtered.forEach(item => {
      const card = document.createElement("div");
      card.className = "price-card";
      card.innerHTML = `
        <div class="price-info">
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="price-meta">
          <div class="price-badge">
            <span class="price-amount">${item.price}</span>
            <span class="price-time">${item.duration}</span>
          </div>
          <button type="button" class="select-massage-btn" data-name="${item.name} (${item.duration} – ${item.price})">
            Wybierz
          </button>
        </div>
      `;
      pricingGrid.appendChild(card);
    });

    document.querySelectorAll(".select-massage-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        massageSelect.value = btn.getAttribute("data-name");
        document.getElementById("kontakt").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  massagesData.forEach(item => {
    const option = document.createElement("option");
    const label = `${item.name} (${item.duration} – ${item.price})`;
    option.value = label;
    option.textContent = label;
    massageSelect.appendChild(option);
  });

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderMassages(btn.getAttribute("data-filter"));
    });
  });

  renderMassages("all");

  const navbar = document.getElementById("navbar");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });

  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");

  copyEmailBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("kontakt@mendoramassage.pl").then(() => {
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2600);
    });
  });

  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");
  const submitBtn = document.getElementById("submitBtn");

  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const clientName = document.getElementById("clientName").value;
    const formAction = bookingForm.getAttribute("action");

    if (formAction.includes("TWOJ_KOD_FORMSPREE")) {
      const massage = massageSelect.value;
      const location = document.getElementById("visitLocation").value;
      const note = document.getElementById("clientNote").value;
      const text = encodeURIComponent(
        `Cześć! Nazywam się ${clientName}. Chciałbym/chciałabym umówić: ${massage}. Miejsce: ${location}. ${note}`
      );
      window.open(`https://wa.me/48500600700?text=${text}`, "_blank");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Wysyłanie...";

    try {
      const response = await fetch(formAction, {
        method: "POST",
        body: new FormData(bookingForm),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        formFeedback.style.color = "#2e6f40";
        formFeedback.textContent = `Dziękuję, ${clientName}! Wiadomość została wysłana. Odezwę się wkrótce.`;
        bookingForm.reset();
      } else {
        throw new Error("Błąd wysyłania");
      }
    } catch (error) {
      formFeedback.style.color = "#b91c1c";
      formFeedback.textContent = "Nie udało się wysłać formularza. Zadzwoń lub napisz bezpośrednio na podany numer.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Wyślij zapytanie";
    }
  });
});