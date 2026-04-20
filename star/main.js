
      const labels = {
        0: "poor",
        0.5: "poor",
        1: "poor",
        1.5: "poor",
        2: "poor",
        2.5: "Good",
        3: "Good",
        3.5: "Good",
        4: "Good",
        4.5: "Excellent",
        5: "Excellent",
      };
      let fixedRating = 0;

      const box = document.getElementById("stars");

      for (let i = 1; i <= 5; i++) {
        const s = document.createElement("span");
        s.className = "star";
        s.textContent = "★";

       
        const getVal = (e) => {
          const rect = s.getBoundingClientRect();
          const x = e.clientX - rect.left; 
          return x < rect.width / 2 ? i - 0.5 : i;
        };

        s.onmousemove = (e) => paint(getVal(e));
        s.onclick = (e) => (fixedRating = getVal(e));
        s.onmouseleave = () => paint(fixedRating);

        box.appendChild(s);
      }

      function paint(rating) {
        const stars = document.querySelectorAll(".star");
        stars.forEach((s, index) => {
          const i = index + 1;
          s.classList.remove("on", "half");

          if (rating >= i) {
            s.classList.add("on"); 
          } else if (rating === i - 0.5) {
            s.classList.add("half"); 
          }
        });
        document.getElementById("msg").textContent = labels[rating] || "—";
      }
 