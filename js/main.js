
"use strict";

(() => {
  const STORAGE_PREFIX = "nyr_save_";
  const POV_KEY = "nyr_selected_pov";

  const INITIAL_STATS = {
    trust: 50,
    honesty: 50,
    affection: 50
  };

  const STORY = {
    yusuf: {
      name: "Yusuf",
      scenes: [
        {
          title: "The Night We Meet Again",
          location: "THE TOWN SQUARE",
          time: "DECEMBER 31 · 11:30 PM",
          speaker: "Yusuf",
          dialogue: "Four years. And somehow, this town still remembers her.",
          narration: "The town square glows beneath hundreds of golden lights. Music drifts through the cold December air. Yusuf stands near the old clock tower, holding a paper cup of hot chocolate.\n\nHis train ticket is folded inside his coat. Departure: 06:00 AM.\n\nHe told himself this was just another visit. But he knows he is waiting for someone.",
          choices: [
            {
              text: "Look for Sall among the crowd.",
              effects: { trust: 2, affection: 3 },
              flag: "searched_for_sall"
            },
            {
              text: "Stay near the clock tower and gather your thoughts.",
              effects: { honesty: 2, trust: 1 },
              flag: "waited_at_clock"
            }
          ]
        },
        {
          title: "A Familiar Voice",
          location: "THE HOT CHOCOLATE STALL",
          time: "DECEMBER 31 · 11:40 PM",
          speaker: "Sall",
          dialogue: "Yusuf? Is that really you?",
          narration: "He turns around.\n\nThere she is. Sall. The same familiar eyes, the same gentle voice. Yet something has changed. Four years of silence stand between them.\n\nFor a moment, Yusuf forgets every sentence he had prepared.",
          choices: [
            {
              text: "“I didn't think I'd see you tonight. You look beautiful.”",
              effects: { affection: 4, trust: 2 },
              flag: "warm_reunion"
            },
            {
              text: "“Hi, Sall. I know I owe you a lot of explanations.”",
              effects: { honesty: 5, trust: 3 },
              flag: "acknowledged_past"
            },
            {
              text: "“How have you been?”",
              effects: { trust: 1, affection: 1 },
              flag: "cautious_reunion"
            }
          ]
        },
        {
          title: "The Song We Shared",
          location: "THE OLD PARK",
          time: "DECEMBER 31 · 11:50 PM",
          speaker: "Yusuf",
          dialogue: "I still remember the song you used to play.",
          narration: "A piano melody floats from a small gathering nearby. Yusuf recognizes it immediately. It is the song Sall used to play whenever the two of them stayed late together.\n\nHe looks at her. There are things he should have said four years ago. And perhaps tonight is his last chance to say them.",
          choices: [
            {
              text: "“I owe you the truth about why I left.”",
              effects: { honesty: 7, trust: 5 },
              flag: "ready_to_tell_truth"
            },
            {
              text: "“I wish I had been brave enough to say goodbye.”",
              effects: { affection: 4, honesty: 3 },
              flag: "regretted_goodbye"
            },
            {
              text: "“Can we just enjoy this moment first?”",
              effects: { affection: 2, trust: -1 },
              flag: "delayed_explanation"
            }
          ]
        }
      ]
    },

    sall: {
      name: "Sall",
      scenes: [
        {
          title: "A Familiar December",
          location: "THE TOWN SQUARE",
          time: "DECEMBER 31 · 11:30 PM",
          speaker: "Sall",
          dialogue: "I thought this year would feel different. I didn't expect him to be here.",
          narration: "Golden lights decorate the town square. People laugh, couples take photographs, and the countdown preparations are almost complete.\n\nSall holds a warm cup of hot chocolate. She has spent four years learning how to live without someone who once meant everything to her.\n\nTonight, she is trying not to remember.",
          choices: [
            {
              text: "Walk toward the old clock tower.",
              effects: { affection: 2, trust: 1 },
              flag: "approached_clock"
            },
            {
              text: "Stay near the hot chocolate stall.",
              effects: { trust: 2, honesty: 1 },
              flag: "stayed_at_stall"
            }
          ]
        },
        {
          title: "The Boy Who Left",
          location: "THE HOT CHOCOLATE STALL",
          time: "DECEMBER 31 · 11:40 PM",
          speaker: "Sall",
          dialogue: "Yusuf? Is that really you?",
          narration: "He turns around. For a second, Sall forgets how to breathe.\n\nIt is Yusuf. The person who disappeared four years ago without a proper goodbye.\n\nShe remembers the promises, the unanswered questions, and the nights she spent wondering what went wrong.",
          choices: [
            {
              text: "“I never thought I'd see you again.”",
              effects: { honesty: 3, affection: 3 },
              flag: "admitted_surprise"
            },
            {
              text: "“You look exactly the same.”",
              effects: { affection: 2, trust: 1 },
              flag: "hid_emotions"
            },
            {
              text: "“Why are you here, Yusuf?”",
              effects: { honesty: 5, trust: 2 },
              flag: "asked_directly"
            }
          ]
        },
        {
          title: "An Unfinished Melody",
          location: "THE OLD PARK",
          time: "DECEMBER 31 · 11:50 PM",
          speaker: "Sall",
          dialogue: "Do you remember this song?",
          narration: "A familiar piano melody drifts through the park. It is the same song Sall used to play for Yusuf.\n\nShe wonders if he remembers the small things. The promises they made. The future they once imagined.\n\nBut more than anything, she wants to know why he left.",
          choices: [
            {
              text: "“I want to know why you left.”",
              effects: { honesty: 7, trust: 4 },
              flag: "asked_for_truth"
            },
            {
              text: "“I missed having someone who understood this song.”",
              effects: { affection: 5, trust: 2 },
              flag: "shared_memory"
            },
            {
              text: "“Let's not pretend nothing happened.”",
              effects: { honesty: 5, trust: 5 },
              flag: "set_boundary"
            }
          ]
        }
      ]
    }
  };

  const CHARACTERS = {
    yusuf: {
      role: "HIS PERSPECTIVE",
      quote: "I thought leaving was the kindest thing I could do. I never imagined it would become my biggest regret.",
      description: "Four years ago, Yusuf walked away without an explanation. Family problems and an uncertain future forced him to make a decision he could never fully forgive himself for."
    },
    sall: {
      role: "HER PERSPECTIVE",
      quote: "I learned how to live without him. But nobody taught me what to do when he came back.",
      description: "For four years, Sall carried questions she never got to ask. She rebuilt her life, protected her heart, and learned to stand on her own."
    }
  };

  const Game = {
    selectedPov: null,
    currentSave: null,
    elements: {},

    init() {
      this.cacheElements();
      this.validateElements();
      this.createStars();
      this.bindEvents();
      this.updateContinueButton();
      this.showScreen("home-screen");

      console.log("New Year Romance — Sprint 05 Story Engine ready.");
    },

    cacheElements() {
      const ids = [
        "home-screen",
        "pov-screen",
        "intro-screen",
        "story-screen",
        "start-button",
        "continue-button",
        "about-button",
        "about-modal",
        "close-about",
        "stars",
        "intro-name",
        "intro-role",
        "intro-quote",
        "intro-description",
        "enter-story-button",
        "story-menu-button",
        "story-chapter",
        "story-pov",
        "story-location",
        "scene-time",
        "scene-title",
        "speaker-name",
        "dialogue-text",
        "narration-text",
        "choice-area",
        "story-feedback",
        "trust-value",
        "honesty-value",
        "affection-value",
        "trust-bar",
        "honesty-bar",
        "affection-bar",
        "save-indicator"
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
        this.showScreen("pov-screen");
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

      this.elements["story-menu-button"].addEventListener("click", () => {
        this.showScreen("home-screen");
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
        this.startStory();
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

    storageKey(pov) {
      return STORAGE_PREFIX + pov;
    },

    createNewSave(pov) {
      return {
        pov,
        index: 0,
        stats: { ...INITIAL_STATS },
        flags: [],
        completed: false,
        updatedAt: Date.now()
      };
    },

    loadSave(pov) {
      try {
        const raw = localStorage.getItem(this.storageKey(pov));

        if (!raw) {
          return this.createNewSave(pov);
        }

        const save = JSON.parse(raw);

        if (
          !save ||
          save.pov !== pov ||
          !Number.isInteger(save.index) ||
          save.index < 0 ||
          !save.stats ||
          !Array.isArray(save.flags)
        ) {
          return this.createNewSave(pov);
        }

        return {
          ...this.createNewSave(pov),
          ...save,
          stats: {
            ...INITIAL_STATS,
            ...save.stats
          }
        };
      } catch (error) {
        console.warn("Save could not be loaded:", error);
        return this.createNewSave(pov);
      }
    },

    saveGame() {
      if (!this.currentSave) return;

      this.currentSave.updatedAt = Date.now();

      try {
        localStorage.setItem(
          this.storageKey(this.currentSave.pov),
          JSON.stringify(this.currentSave)
        );

        localStorage.setItem(POV_KEY, this.currentSave.pov);

        this.elements["save-indicator"].textContent =
          "✓ PROGRESS SAVED LOCALLY";
      } catch (error) {
        console.error("Save failed:", error);

        this.elements["save-indicator"].textContent =
          "SAVE UNAVAILABLE — CHECK BROWSER STORAGE";
      }

      this.updateContinueButton();
    },

    getSavedPov() {
      try {
        const pov = localStorage.getItem(POV_KEY);

        if (pov && STORY[pov]) return pov;
      } catch (error) {
        console.warn("Could not read last POV:", error);
      }

      return null;
    },

    updateContinueButton() {
      const pov = this.getSavedPov();
      const button = this.elements["continue-button"];

      if (!button) return;

      button.disabled = !pov;

      button.textContent = pov
        ? "CONTINUE AS " + pov.toUpperCase()
        : "CONTINUE STORY";
    },

    selectPov(pov) {
      if (!CHARACTERS[pov]) return;

      this.selectedPov = pov;

      const character = CHARACTERS[pov];

      this.elements["intro-name"].textContent =
        STORY[pov].name;

      this.elements["intro-role"].textContent =
        character.role;

      this.elements["intro-quote"].textContent =
        '"' + character.quote + '"';

      this.elements["intro-description"].textContent =
        character.description;

      this.showScreen("intro-screen");
    },

    startStory() {
      if (!this.selectedPov) return;

      this.currentSave = this.loadSave(this.selectedPov);

      if (this.currentSave.completed) {
        this.renderComplete();
      } else {
        this.renderScene();
      }

      this.showScreen("story-screen");
    },

    continueStory() {
      const pov = this.getSavedPov();

      if (!pov) {
        this.showScreen("pov-screen");
        return;
      }

      this.selectedPov = pov;
      this.currentSave = this.loadSave(pov);

      if (this.currentSave.completed) {
        this.renderComplete();
      } else {
        this.renderScene();
      }

      this.showScreen("story-screen");
    },

    renderScene() {
      const save = this.currentSave;
      const story = STORY[save.pov];

      if (!story) return;

      if (save.index >= story.scenes.length) {
        save.completed = true;
        this.saveGame();
        this.renderComplete();
        return;
      }

      const scene = story.scenes[save.index];

      this.elements["story-chapter"].textContent =
        "CHAPTER " + String(save.index + 1).padStart(2, "0");

      this.elements["story-pov"].textContent =
        story.name.toUpperCase() + "'S STORY";

      this.elements["story-location"].textContent =
        scene.location;

      this.elements["scene-time"].textContent =
        scene.time;

      this.elements["scene-title"].textContent =
        scene.title;

      this.elements["speaker-name"].textContent =
        scene.speaker;

      this.elements["dialogue-text"].textContent =
        '"' + scene.dialogue + '"';

      this.elements["narration-text"].textContent =
        scene.narration;

      this.elements["story-feedback"].textContent = "";

      this.renderChoices(scene.choices);
      this.updateStats();
      this.saveGame();

      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    renderChoices(choices) {
      const area = this.elements["choice-area"];
      area.replaceChildren();

      choices.forEach((choice, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "choice-button";
        button.textContent =
          String(index + 1).padStart(2, "0") + "  " + choice.text;

        button.addEventListener("click", () => {
          this.choose(choice, area);
        });

        area.appendChild(button);
      });
    },

    choose(choice, area) {
      if (!this.currentSave) return;

      const save = this.currentSave;

      area.querySelectorAll("button").forEach(button => {
        button.disabled = true;
      });

      Object.entries(choice.effects).forEach(([key, amount]) => {
        if (Object.prototype.hasOwnProperty.call(save.stats, key)) {
          save.stats[key] = Math.max(
            0,
            Math.min(100, save.stats[key] + amount)
          );
        }
      });

      if (choice.flag && !save.flags.includes(choice.flag)) {
        save.flags.push(choice.flag);
      }

      save.index += 1;

      this.saveGame();
      this.updateStats();

      const totalScenes = STORY[save.pov].scenes.length;

      if (save.index >= totalScenes) {
        save.completed = true;
        this.saveGame();
        this.renderComplete();
      } else {
        this.renderScene();
      }
    },

    updateStats() {
      if (!this.currentSave) return;

      const stats = this.currentSave.stats;

      ["trust", "honesty", "affection"].forEach(key => {
        const value = Math.max(0, Math.min(100, stats[key]));

        this.elements[key + "-value"].textContent = value;
        this.elements[key + "-bar"].style.width = value + "%";
      });
    },

    renderComplete() {
      const save = this.currentSave;
      const name = STORY[save.pov].name;

      this.elements["story-chapter"].textContent = "CHAPTER COMPLETE";
      this.elements["story-pov"].textContent =
        name.toUpperCase() + "'S STORY";

      this.elements["story-location"].textContent =
        "END OF OPENING CHAPTER";

      this.elements["scene-time"].textContent =
        "DECEMBER 31 · 11:50 PM";

      this.elements["scene-title"].textContent =
        "The Night Is Still Young";

      this.elements["speaker-name"].textContent =
        name;

      this.elements["dialogue-text"].textContent =
        '"Maybe this time, things will be different."';

      this.elements["narration-text"].textContent =
        "The night is not over. The truth has not yet been told. But something has changed.\n\nThree moments, a few difficult choices, and a past that refuses to stay silent. The story of " +
        name +
        " and Sall continues in the next chapter.";

      const area = this.elements["choice-area"];
      area.replaceChildren();

      const replay = document.createElement("button");
      replay.type = "button";
      replay.className = "choice-button";
      replay.textContent = "↻  REPLAY THIS CHAPTER";

      replay.addEventListener("click", () => {
        this.currentSave = this.createNewSave(save.pov);
        this.saveGame();
        this.renderScene();
      });

      const menu = document.createElement("button");
      menu.type = "button";
      menu.className = "choice-button";
      menu.textContent = "←  RETURN TO MAIN MENU";

      menu.addEventListener("click", () => {
        this.showScreen("home-screen");
      });

      area.append(replay, menu);

      this.elements["story-feedback"].textContent =
        "OPENING CHAPTER COMPLETE — YOUR CHOICES HAVE BEEN SAVED";

      this.updateStats();
      this.saveGame();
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
        message.textContent =
          "Game error: " + error.message;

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
