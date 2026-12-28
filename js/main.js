
"use strict";

(() => {
  const Game = {
    selectedPov: null,

    elements: {},

    init() {
      this.cacheElements();
      this.validateElements();
      this.createStars();
      this.bindEvents();

      this.showScreen("home-screen");

      console.log(
        "%c NEW YEAR ROMANCE ",
        "background:#35101e;color:#d8b477;padding:8px;font-weight:bold;"
      );

      console.log("Main menu initialized successfully.");
    },

    cacheElements() {
      const ids = [
        "home-screen",
        "pov-screen",
        "start-button",
        "back-button",
        "about-button",
        "about-modal",
        "close-about",
        "sound-button",
        "sound-icon",
        "stars",
        "pov-feedback"
      ];

      ids.forEach((id) => {
        this.elements[id] = document.getElementById(id);
      });
    },

    validateElements() {
      const missing = Object.entries(this.elements)
        .filter(([, element]) => !element)
        .map(([id]) => id);

      if (missing.length) {
        throw new Error(
          "Missing HTML elements: " + missing.join(", ")
        );
      }
    },

    bindEvents() {
      this.elements["start-button"].addEventListener(
        "click",
        () => this.openPovSelection()
      );

      this.elements["back-button"].addEventListener(
        "click",
        () => this.showScreen("home-screen")
      );

      this.elements["about-button"].addEventListener(
        "click",
        () => this.openAbout()
      );

      this.elements["close-about"].addEventListener(
        "click",
        () => this.closeAbout()
      );

      this.elements["sound-button"].addEventListener(
        "click",
        () => this.toggleSound()
      );

      document.querySelectorAll("[data-pov]").forEach((button) => {
        button.addEventListener("click", () => {
          this.selectPov(button.dataset.pov, button);
        });
      });

      this.elements["about-modal"].addEventListener(
        "click",
        (event) => {
          if (event.target === this.elements["about-modal"]) {
            this.closeAbout();
          }
        }
      );

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          this.closeAbout();
        }
      });
    },

    showScreen(id) {
      document.querySelectorAll(".screen").forEach((screen) => {
        screen.classList.remove("active");
      });

      const target = document.getElementById(id);

      if (target) {
        target.classList.add("active");
      }
    },

    openPovSelection() {
      this.selectedPov = null;

      document.querySelectorAll("[data-pov]").forEach((button) => {
        button.classList.remove("selected");
      });

      this.elements["pov-feedback"].textContent =
        "SELECT A CHARACTER TO EXPLORE THEIR STORY";

      this.showScreen("pov-screen");
    },

    selectPov(pov, button) {
      if (pov !== "yusuf" && pov !== "sall") {
        return;
      }

      this.selectedPov = pov;

      document.querySelectorAll("[data-pov]").forEach((card) => {
        card.classList.remove("selected");
      });

      button.classList.add("selected");

      const character = pov === "yusuf" ? "YUSUF" : "SALL";

      this.elements["pov-feedback"].textContent =
        character + " SELECTED — STORY SYSTEM COMING IN SPRINT 04";

      console.log("Selected POV:", pov);
    },

    openAbout() {
      this.elements["about-modal"].classList.add("open");
      this.elements["about-modal"].setAttribute("aria-hidden", "false");
    },

    closeAbout() {
      this.elements["about-modal"].classList.remove("open");
      this.elements["about-modal"].setAttribute("aria-hidden", "true");
    },

    toggleSound() {
      const icon = this.elements["sound-icon"];

      const isOn = icon.textContent === "♫";

      icon.textContent = isOn ? "×" : "♫";

      this.elements["sound-button"].setAttribute(
        "aria-label",
        isOn ? "Sound off" : "Sound on"
      );

      console.log(
        "Sound preference:",
        isOn ? "off" : "on",
        "(audio will be implemented in a later sprint)"
      );
    },

    createStars() {
      const container = this.elements["stars"];
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < 55; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 4 + "s";
        star.style.animationDuration =
          2 + Math.random() * 4 + "s";

        fragment.appendChild(star);
      }

      container.appendChild(fragment);
    }
  };

  function startGame() {
    try {
      Game.init();
      window.NewYearRomance = Game;
    } catch (error) {
      console.error("Game initialization failed:", error);

      const app = document.getElementById("app");

      if (app) {
        app.innerHTML = `
          <section style="
            min-height:100vh;
            display:grid;
            place-items:center;
            padding:30px;
            background:#090507;
            color:#f5e8dc;
            text-align:center;
            font-family:Georgia,serif;
          ">
            <div>
              <h1 style="color:#d8b477;">Something went wrong.</h1>
              <p style="margin-top:15px;color:#b7a2a9;">
                ${error.message}
              </p>
              <button
                onclick="window.location.reload()"
                style="
                  margin-top:25px;
                  padding:12px 25px;
                  background:transparent;
                  border:1px solid #d8b477;
                  color:#d8b477;
                  cursor:pointer;
                "
              >
                TRY AGAIN
              </button>
            </div>
          </section>
        `;
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startGame, {
      once: true
    });
  } else {
    startGame();
  }
})();
