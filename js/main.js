
"use strict";

(() => {
  const Game = {
    selectedPov: null,

    characters: {
      yusuf: {
        name: "Yusuf",
        role: "HIS PERSPECTIVE",
        age: "23",
        quote: "I thought leaving was the kindest thing I could do. I never imagined it would become my biggest regret.",
        description: "Four years ago, Yusuf walked away without an explanation. Family problems and an uncertain future forced him to make a decision he could never fully forgive himself for. Tonight, he sees Sall again. And all the words he buried begin to return.",
        note: "HIS STORY — THE WEIGHT OF AN UNSAID GOODBYE"
      },

      sall: {
        name: "Sall",
        role: "HER PERSPECTIVE",
        age: "22",
        quote: "I learned how to live without him. But nobody taught me what to do when he came back.",
        description: "For four years, Sall carried questions she never got to ask. She rebuilt her life, protected her heart, and learned to stand on her own. But tonight, an unexpected reunion brings back memories she thought she had left behind.",
        note: "HER STORY — THE HEART THAT LEARNED TO WAIT"
      }
    },

    elements: {},

    init() {
      this.cacheElements();
      this.validateElements();
      this.createStars();
      this.bindEvents();
      this.updateContinueButton();
      this.showScreen("home-screen");

      console.log("New Year Romance — Sprint 04 initialized.");
    },

    cacheElements() {
      const ids = [
        "home-screen",
        "pov-screen",
        "intro-screen",
        "start-button",
        "continue-button",
        "about-button",
        "about-modal",
        "close-about",
        "stars",
        "pov-feedback",
        "intro-eyebrow",
        "intro-name",
        "intro-role",
        "intro-quote",
        "intro-description",
        "intro-age",
        "intro-note",
        "enter-story-button"
      ];

      ids.forEach(id => {
        this.elements[id] = document.getElementById(id);
      });
    },

    validateElements() {
      const missing = Object.entries(this.elements)
        .filter(([, element]) => !element)
        .map(([id]) => id);

      if (missing.length) {
        throw new Error("Missing HTML elements: " + missing.join(", "));
      }
    },

    bindEvents() {
      this.elements["start-button"].addEventListener("click", () => {
        this.openPovSelection();
      });

      this.elements["continue-button"].addEventListener("click", () => {
        this.continueStory();
      });

      this.elements["about-button"].addEventListener("click", () => {
        this.openAbout();
      });

      this.elements["close-about"].addEventListener("click", () => {
        this.closeAbout();
      });

      document.querySelectorAll("[data-back]").forEach(button => {
        button.addEventListener("click", () => {
          this.showScreen(button.dataset.back);
        });
      });

      document.querySelectorAll("[data-pov]").forEach(button => {
        button.addEventListener("click", () => {
          this.selectPov(button.dataset.pov);
        });
      });

      this.elements["enter-story-button"].addEventListener("click", () => {
        this.enterStory();
      });

      this.elements["about-modal"].addEventListener("click", event => {
        if (event.target === this.elements["about-modal"]) {
          this.closeAbout();
        }
      });

      document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
          this.closeAbout();
        }
      });
    },

    showScreen(id) {
      document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
      });

      const target = document.getElementById(id);

      if (target) {
        target.classList.add("active");
      }
    },

    openPovSelection() {
      this.selectedPov = null;

      this.elements["pov-feedback"].textContent =
        "SELECT A CHARACTER TO EXPLORE THEIR STORY";

      this.showScreen("pov-screen");
    },

    selectPov(pov) {
      const character = this.characters[pov];

      if (!character) {
        console.error("Unknown POV:", pov);
        return;
      }

      this.selectedPov = pov;

      this.elements["intro-eyebrow"].textContent =
        "YOUR STORY BEGINS";

      this.elements["intro-name"].textContent =
        character.name;

      this.elements["intro-role"].textContent =
        character.role;

      this.elements["intro-quote"].textContent =
        '"' + character.quote + '"';

      this.elements["intro-description"].textContent =
        character.description;

      this.elements["intro-age"].textContent =
        character.age;

      this.elements["intro-note"].textContent =
        character.note;

      this.elements["pov-feedback"].textContent =
        character.name.toUpperCase() + " SELECTED";

      this.saveSelectedPov(pov);
      this.showScreen("intro-screen");

      console.log("Selected POV:", pov);
    },

    saveSelectedPov(pov) {
      try {
        localStorage.setItem("nyr_selected_pov", pov);
      } catch (error) {
        console.warn("Could not save POV preference:", error);
      }

      this.updateContinueButton();
    },

    getSavedPov() {
      try {
        const pov = localStorage.getItem("nyr_selected_pov");

        if (pov && this.characters[pov]) {
          return pov;
        }
      } catch (error) {
        console.warn("Could not read saved POV:", error);
      }

      return null;
    },

    updateContinueButton() {
      const savedPov = this.getSavedPov();
      const button = this.elements["continue-button"];

      if (!button) return;

      button.disabled = !savedPov;

      const label = savedPov
        ? "CONTINUE AS " + savedPov.toUpperCase()
        : "CONTINUE STORY";

      button.firstChild.textContent = label;
    },

    continueStory() {
      const savedPov = this.getSavedPov();

      if (!savedPov) {
        this.openPovSelection();
        return;
      }

      this.selectPov(savedPov);
    },

    enterStory() {
      if (!this.selectedPov) {
        this.elements["intro-note"].textContent =
          "PLEASE SELECT A CHARACTER FIRST.";
        return;
      }

      const character = this.characters[this.selectedPov];

      this.elements["intro-note"].textContent =
        character.name.toUpperCase() +
        "'S STORY CHAPTER WILL BEGIN IN SPRINT 05.";

      console.log("Ready to enter story:", this.selectedPov);
    },

    openAbout() {
      this.elements["about-modal"].classList.add("open");
      this.elements["about-modal"].setAttribute("aria-hidden", "false");
    },

    closeAbout() {
      this.elements["about-modal"].classList.remove("open");
      this.elements["about-modal"].setAttribute("aria-hidden", "true");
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
        star.style.animationDuration = 2 + Math.random() * 4 + "s";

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
        const message = document.createElement("p");
        message.textContent = error.message;
        message.style.cssText =
          "color:#f5e8dc;text-align:center;padding:40px;";

        app.replaceChildren(message);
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
