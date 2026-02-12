const inputs = document.querySelectorAll("input");
const m1_3s = document.getElementById("m1-3s");
const m1_4s = document.getElementById("m1-4s");
const m2_3s = document.getElementById("m2-3s");
const m2_4s = document.getElementById("m2-4s");

const mise_I = document.getElementById("mise-I");
const mise_II = document.getElementById("mise-II");
const mise_III = document.getElementById("mise-III");
const mise_IV = document.getElementById("mise-IV");

const comb_1 = document.getElementById("comb-1");
const comb_2 = document.getElementById("comb-2");
const comb_3 = document.getElementById("comb-3");
const comb_4 = document.getElementById("comb-4");

const gain_1 = document.getElementById("gain-1");
const gain_2 = document.getElementById("gain-2");
const gain_3 = document.getElementById("gain-3");
const gain_4 = document.getElementById("gain-4");

const gain_min = document.getElementById("gain-min");
const gain_max = document.getElementById("gain-max");
const total_mises_display = document.getElementById("total-mises-display");

const bankroll = document.getElementById("bankroll");
const calcBankrollBtn = document.getElementById("calc-bankroll");

// **************
const toggleComb = document.getElementById("toggle-comb");
const combContent = document.getElementById("comb-content");

const toggleBankroll = document.getElementById("toggle-bankroll");
const bankrollContent = document.getElementById("bankroll-content");

toggleComb.addEventListener("click", () => {
    combContent.classList.toggle("open");
    const isOpen = combContent.classList.contains("open");
    toggleComb.innerHTML = isOpen ? "COMBINAISONS COTES ▲" : "COMBINAISONS COTES ▼";
});

toggleBankroll.addEventListener("click", () => {
    bankrollContent.classList.toggle("open");
    const isOpen = bankrollContent.classList.contains("open");
    toggleBankroll.innerHTML = isOpen ? "BANKROLL ▲" : "BANKROLL ▼";
});


// *************
function parse(val) {
    return parseFloat(val.replace(",", ".")) || 0;
}

function format(num) {
    return num.toLocaleString("fr-FR");
}

function recalc() {
    const m1_3 = parse(m1_3s.value);
    const m1_4 = parse(m1_4s.value);
    const m2_3 = parse(m2_3s.value);
    const m2_4 = parse(m2_4s.value);

    const comb1 = m1_3 * m2_4;
    const comb2 = m1_3 * m2_3;
    const comb3 = m1_4 * m2_3;
    const comb4 = m1_4 * m2_4;

    comb_1.textContent = comb1.toFixed(2).replace(".", ",");
    comb_2.textContent = comb2.toFixed(2).replace(".", ",");
    comb_3.textContent = comb3.toFixed(2).replace(".", ",");
    comb_4.textContent = comb4.toFixed(2).replace(".", ",");

    const mise = parse(mise_I.value);

    mise_II.value = mise;
    mise_III.value = mise;
    mise_IV.value = mise;

    const total = mise * 4;
    total_mises_display.textContent = format(total) + " AR";

    const g1 = mise * comb1 - total;
    const g2 = mise * comb2 - total;
    const g3 = mise * comb3 - total;
    const g4 = mise * comb4 - total;

    gain_1.textContent = format(Math.round(g1)) + " AR";
    gain_2.textContent = format(Math.round(g2)) + " AR";
    gain_3.textContent = format(Math.round(g3)) + " AR";
    gain_4.textContent = format(Math.round(g4)) + " AR";

    const gains = [g1, g2, g3, g4];
    gain_min.textContent = format(Math.round(Math.min(...gains))) + " AR";
    gain_max.textContent = format(Math.round(Math.max(...gains))) + " AR";
}

inputs.forEach(i => i.addEventListener("input", recalc));
recalc();

calcBankrollBtn.addEventListener("click", () => {
    const br = parse(bankroll.value);
    if (br > 0) {
        const mise = Math.floor(br / 4);
        mise_I.value = mise;
        recalc(); // pour mettre à jour mises II, III, IV et gains
    }
});
