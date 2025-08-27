export class MainMenuView {
  constructor(app) {
    this.app = app;
    this.container = app.container;
  }

  init() {
    this.render();
    this.addEventListeners();
  }

  render() {
    const theme = this.app.config.getTheme();

    this.container.innerHTML = `
            <div class="flex flex-col items-center justify-center min-h-screen p-3">
                      <h1 class="text-5xl sm:text-8xl font-extrabold text-center mb-24 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
          HuntWords🔥
          </h1>
        <div class="w-full max-w-md">

          <div class="card gradient-border p-4 mb-4 text-center">
            <p class="text-center text-white/75 text-sm mb-2">Find hidden words and have fun!</p>
            <div class="text-xs text-white/60">Tap and drag to select letters • Hints available</div>
          </div>

          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-3">
                            ${Object.keys(this.app.config.categories)
        .map(
          (category) => `
                <button class="category-btn btn gradient-border bg-gradient-to-br from-yellow-400/10 to-orange-400/10 w-full p-3 text-white font-semibold capitalize
                    transition-all duration-200 shadow-md"
                    data-category="${category}">
                  <div class="flex items-center justify-center gap-3">
                    <span class="text-2xl">${this.getCategoryIcon(
            category
          )}</span>
                    <span class="mt-0 text-base">${category}</span>
                  </div>
                </button>
                            `
        )
        .join("")}
                        </div>

            <div class="gradient-border p-3 card">
              <h2 class="text-lg font-bold mb-2 text-center">Difficulty</h2>
              <div class="grid grid-cols-3 gap-2" id="difficultyButtons">
                                ${Object.keys(this.app.config.difficulties)
        .map(
          (diff) => `
                                    <button class="difficulty-btn ${this.app.config.settings.difficulty ===
              diff
              ? " bg-gradient-to-r from-orange-500 to-red-500"
              : "bg-gray-800 hover:bg-gray-700"
            } 
                                        p-2 rounded-lg text-white font-semibold capitalize transition-all duration-200"
                                        data-difficulty="${diff}">
                                        ${this.getDifficultyIcon(diff)}
                                        <span class="block mt-1 text-xs">${diff}</span>
                                    </button>
                                `
        )
        .join("")}
                            </div>
                        </div>

                    </div>

          <div class="mt-4 text-center text-xs text-white/60">
            Find words by selecting letters in any direction
          </div>
                </div>
            </div>
        `;
  }

  getCategoryIcon(category) {
    const icons = {
      animals: "🦁",
      countries: "🌎",
      fruits: "🍎",
      sports: "⚽",
    };
    return icons[category] || "📝";
  }

  getDifficultyIcon(difficulty) {
    const icons = {
      easy: "🌟",
      medium: "🌟🌟",
      hard: "🌟🌟🌟",
    };
    return icons[difficulty] || "🌟";
  }

  addEventListeners() {
    const categoryButtons = this.container.querySelectorAll(".category-btn");
    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        this.app.showView("game", { category });
      });
    });

    const difficultyButtons =
      this.container.querySelectorAll(".difficulty-btn");
    difficultyButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const difficulty = btn.dataset.difficulty;
        this.app.config.settings.difficulty = difficulty;
        this.app.config.saveToStorage();
        this.render();
        this.addEventListeners();
      });
    });

    // Credits removed — no credits button or view
  }

  destroy() {
    this.container.innerHTML = "";
  }
}
