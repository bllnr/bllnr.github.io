// Color theme generator. Builds itself inside <div id="color-theme-generator"></div>.
//
// The page loads chroma.js and colorTheme.css, and this script after the div.
// Images are found next to this file, so the folder works wherever it is placed.
(function () {
    const root = document.querySelector("#color-theme-generator");
    const imageFolder = new URL("harmonies/", document.currentScript.src);

    // Number of hues in each harmony mode, and the angle between them.
    // Modes without an angle have their own hues in getHue.
    const harmonyModes = {
        complementary: { numberHue: 2, harmonyAngle: 180 },
        doubleComplementary: { numberHue: 4 },
        triadic: { numberHue: 3, harmonyAngle: 120 },
        triadicComplementary: { numberHue: 3 },
        tetradic: { numberHue: 4 },
        analogous: { numberHue: 4, harmonyAngle: 30 },
        neutral: { numberHue: 4, harmonyAngle: 15 },
    };

    // Each hue is shown in this many variations of saturation and lightness
    const rows = 4;

    root.classList.add("ctg");
    root.innerHTML = `
        <div class="ctg-controls">
            <div>
                <form class="ctg-color-form">
                    <label for="ctg-color">Change base color</label><br />
                    <input type="color" id="ctg-color" />
                </form>
                <button type="button" class="ctg-random">Random color!</button>
            </div>

            <div class="ctg-options">
                <form>
                    <div class="ctg-check">
                        <input type="checkbox" role="switch" id="ctg-lightness" checked />
                        <label for="ctg-lightness">Vary lightness</label>
                    </div>
                    <div class="ctg-check">
                        <input type="checkbox" role="switch" id="ctg-saturation" checked />
                        <label for="ctg-saturation">Vary saturation</label>
                    </div>
                </form>

                <div class="ctg-harmony">
                    <form>
                        <label for="ctg-harmony">Select Harmony Mode:</label><br />
                        <select id="ctg-harmony">
                            <option value="complementary">Complementary</option>
                            <option value="doubleComplementary">Double Complementary</option>
                            <option value="triadic">Triadic</option>
                            <option value="triadicComplementary" selected>Triadic Complementary</option>
                            <option value="tetradic">Tetradic</option>
                            <option value="analogous">Analogous</option>
                            <option value="neutral">Neutral</option>
                        </select>
                    </form>
                    <img class="ctg-harmony-image" alt="" />
                </div>
            </div>
        </div>

        <div class="ctg-swatches"></div>
    `;

    const colorInput = root.querySelector("#ctg-color");
    const lightnessSwitch = root.querySelector("#ctg-lightness");
    const saturationSwitch = root.querySelector("#ctg-saturation");
    const harmonySelect = root.querySelector("#ctg-harmony");
    const harmonyImage = root.querySelector(".ctg-harmony-image");
    const swatches = root.querySelector(".ctg-swatches");

    colorInput.addEventListener("input", updateColors);
    lightnessSwitch.addEventListener("change", updateColors);
    saturationSwitch.addEventListener("change", updateColors);
    harmonySelect.addEventListener("change", updateHarmonyMode);
    root.querySelector(".ctg-random").addEventListener("click", function () {
        colorInput.value = chroma.random().hex();
        updateColors();
    });

    colorInput.value = chroma.random().hex();
    updateHarmonyMode();

    function updateHarmonyMode() {
        // shows the mode's picture and lays out one column of cards per hue
        const harmonyMode = harmonySelect.value;
        const { numberHue } = harmonyModes[harmonyMode];

        harmonyImage.src = new URL(harmonyMode + ".svg", imageFolder);
        swatches.className = "ctg-swatches ctg-swatches-" + numberHue;
        swatches.innerHTML = `
            <div class="ctg-card">
                <div class="ctg-swatch"></div>
                <div>
                    <h3 class="ctg-hex"></h3>
                    <p class="ctg-hsl"></p>
                </div>
            </div>
        `.repeat(numberHue * rows);

        updateColors();
    }

    function updateColors() {
        const startColor = colorInput.value;
        const harmonyMode = harmonySelect.value;
        const { numberHue } = harmonyModes[harmonyMode];

        swatches.querySelectorAll(".ctg-card").forEach(function (card, index) {
            let newColor = chroma(startColor).set("hsl.h", getHue(startColor, index, harmonyMode));

            if (saturationSwitch.checked) {
                newColor = newColor.set("hsl.s", vary(newColor.get("hsl.s"), index, numberHue));
            }
            if (lightnessSwitch.checked) {
                newColor = newColor.set("hsl.l", vary(newColor.get("hsl.l"), index, numberHue));
            }

            card.querySelector(".ctg-swatch").style.backgroundColor = newColor;
            card.querySelector(".ctg-hex").textContent = "HEX " + newColor;
            card.querySelector(".ctg-hsl").textContent = "HSL " + cleanHsl(newColor.hsl());
        });
    }

    function getHue(startColor, index, harmonyMode) {
        const { numberHue, harmonyAngle } = harmonyModes[harmonyMode];
        const hue = Math.round(chroma(startColor).get("hsl.h"));
        const position = index % numberHue;

        switch (harmonyMode) {
            case "tetradic":
                return hue + [0, 180, 60, 240][position];
            case "triadicComplementary":
                return hue + [0, 160, 200][position];
            case "doubleComplementary":
                return hue + [0, 180, 90, 270][position];
            default:
                return hue + harmonyAngle * position;
        }
    }

    function vary(value, index, numberHue) {
        // Changes saturation or lightness (0 to 1) a step more for each row:
        // up if the original is low, down if it is high
        const row = Math.floor(index / numberHue);
        return value <= 0.5 ? value + ((1 - value) * row) / rows : value - (value * row) / rows;
    }

    function cleanHsl(hslVal) {
        // rounds hsl values
        hslVal[0] = Math.round(hslVal[0]);
        hslVal[1] = Math.round(hslVal[1] * 100) / 100;
        hslVal[2] = Math.round(hslVal[2] * 100) / 100;
        return hslVal;
    }
})();
