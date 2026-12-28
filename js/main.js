
"use strict";

(() => {
  const Game = {
    initialized: false,

    elements: {},

    init() {
      this.cacheElements();
      this.validateElements();
      this.bindEvents();
      this.showHome();
      this.initialized = true;

      console.log(
        "%c NEW YEAR ROMANCE ",
        "background:#35101e;color:#d8b477;padding:8px;font-weight:bold;"
      );

      console.log("Game foundation initialized successfully.");
    },

    cacheElements() {
      this.elements = {
        app: document.getElementById("app"),
        boot: document.getElementById("boot-screen"),
        home: document.getElementById("home-screen"),
        error: document.getElementById("error-screen"),
        bootStatus: document.getElementById("boot-status"),
        errorMessage: document.getElementById("error-message"),
        reloadButton: document.getElementById("reload-button")
      };
    },

    validateElements() {
      const required = [
        "app",
        "boot",
        "home",
        "error",
        "bootStatus",
        "errorMessage",
        "reloadButton"
      ];

      const missing = required.filter(
        (key) => !this.elements[key]
      );

      if (missing.length > 0) {
        throw new Error(
          "Missing HTML elements: " + missing.join(", ")
        );
      }
    },

    bindEvents() {
      this.elements.reloadButton.addEventListener(
        "click",
        () => window.location.reload()
      );
    },

    showScreen(screen) {
      const screens = [
        this.elements.boot,
        this.elements.home,
        this.elements.error
      ];

      screens.forEach((item) => {
        item.classList.remove("active");
      });

      screen.classList.add("active");
    },

    showHome() {
      this.elements.bootStatus.textContent =
        "Your story is ready.";

      this.showScreen(this.elements.home);
    },

    showError(error) {
      console.error("Game initialization failed:", error);

      if (this.elements.errorMessage) {
        this.elements.errorMessage.textContent =
          error.message || "An unexpected error occurred.";
      }

      if (this.elements.error) {
        this.showScreen(this.elements.error);
      }
    }
  };

  function startGame() {
    try {
      Game.init();
    } catch (error) {
      Game.showError(error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      startGame,
      { once: true }
    );
  } else {
    startGame();
  }

  window.NewYearRomance = Game;
})();
