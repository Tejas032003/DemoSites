
  const counters = document.querySelectorAll(".count");
  let statsStarted = false;

  const startCounting = () => {
    if (statsStarted) return;
    statsStarted = true;

    counters.forEach(counter => {
      const target = +counter.dataset.target;
      const suffix = counter.dataset.suffix || "";
      let count = 0;

      const speed = 200; // lower = faster
      const increment = target / speed;

      const updateCount = () => {
        count += increment;
        if (count < target) {
          counter.textContent = Math.floor(count) + suffix;
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target + suffix;
        }
      };

      updateCount();
    });
  };

  const statsSection = document.getElementById("stats");

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      startCounting();
      observer.disconnect();
    }
  }, { threshold: 0.3 });

  observer.observe(statsSection);




  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll("[data-price-animate]");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const card = entry.target;
          const oldPrice = card.querySelector(".old-price");
          const newPrice = card.querySelector(".new-price");

          // Show old price
          oldPrice.classList.remove("opacity-0");

          // After delay → strike + show new price
          setTimeout(() => {
            oldPrice.classList.add("line-through");
            newPrice.classList.remove("opacity-0", "translate-y-1");
          }, 500);

          observer.unobserve(card);
        });
      },
      { threshold: 0.5 }
    );

    cards.forEach(card => observer.observe(card));
  });


  