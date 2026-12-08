// =====================================================================
//  Өтініштер келетін WhatsApp нөмірі.
//  Тек цифрлар, + белгісіз, 7-ден басталады. Мысалы: "77011234567"
// =====================================================================
const WHATSAPP_NUMBER = "77777945217";

// ===== Мобильді мәзір =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => nav.classList.toggle("open"));

// Мәзірдегі сілтемені басқанда мәзірді жабу
nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
});

// ===== Бағалар бөліміндегі батырма формада сабақ түрін автоматты таңдайды =====
document.querySelectorAll("[data-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const radio = document.querySelector(`input[name="type"][value="${btn.dataset.type}"]`);
        if (radio) radio.checked = true;
    });
});

// ===== Телефон нөмірін автоматты пішімдеу: +7 (7xx) xxx-xx-xx =====
const phoneInput = document.getElementById("phone");

phoneInput.addEventListener("input", () => {
    let digits = phoneInput.value.replace(/\D/g, "");
    if (digits.startsWith("8")) digits = "7" + digits.slice(1);
    if (!digits.startsWith("7")) digits = "7" + digits;
    digits = digits.slice(0, 11);

    let result = "+7";
    if (digits.length > 1) result += " (" + digits.slice(1, 4);
    if (digits.length >= 4) result += ")";
    if (digits.length > 4) result += " " + digits.slice(4, 7);
    if (digits.length > 7) result += "-" + digits.slice(7, 9);
    if (digits.length > 9) result += "-" + digits.slice(9, 11);

    phoneInput.value = result;
});

// ===== Форманы тексеру =====
const form = document.getElementById("regForm");

function setError(input, message) {
    const field = input.closest(".field");
    field.classList.toggle("invalid", Boolean(message));
    field.querySelector(".error").textContent = message;
}

function validate() {
    let ok = true;

    const name = form.elements.name.value.trim();
    if (name.length < 2) {
        setError(form.elements.name, "Аты-жөніңізді жазыңыз");
        ok = false;
    } else {
        setError(form.elements.name, "");
    }

    const phoneDigits = form.elements.phone.value.replace(/\D/g, "");
    if (phoneDigits.length !== 11) {
        setError(form.elements.phone, "Телефон нөмірін толық жазыңыз");
        ok = false;
    } else {
        setError(form.elements.phone, "");
    }

    const age = form.elements.age.value;
    if (age && (age < 5 || age > 90)) {
        setError(form.elements.age, "Жасы 5–90 аралығында болуы керек");
        ok = false;
    } else {
        setError(form.elements.age, "");
    }

    if (!form.elements.topic.value) {
        setError(form.elements.topic, "Бағытты таңдаңыз");
        ok = false;
    } else {
        setError(form.elements.topic, "");
    }

    const agreeError = document.getElementById("agreeError");
    if (!form.elements.agree.checked) {
        agreeError.textContent = "Келісіміңізді белгілеңіз";
        ok = false;
    } else {
        agreeError.textContent = "";
    }

    return ok;
}

// ===== Форманы WhatsApp-қа жіберу =====
const typeNames = {
    trial: "Сынақ сабақ",
    online: "Жеке онлайн (30 000 ₸/ай)",
    offline: "Жеке офлайн (50 000 ₸/ай)",
};

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) return;

    const f = form.elements;
    const data = {
        name: f.name.value.trim(),
        phone: f.phone.value,
        age: f.age.value,
        type: typeNames[f.type.value],
        topic: f.topic.value,
        time: f.time.value,
        comment: f.comment.value.trim(),
    };

    // WhatsApp-қа жіберілетін хабарлама мәтіні
    const lines = [
        "Ассаляму алейкум! qiraat.school сабағына жазылғым келеді.",
        "",
        "👤 Аты-жөні: " + data.name,
        "📞 Телефон: " + data.phone,
    ];
    if (data.age) lines.push("🎂 Жасы: " + data.age);
    lines.push("📚 Сабақ түрі: " + data.type);
    lines.push("📖 Бағыт: " + data.topic);
    lines.push("🕒 Уақыт: " + data.time);
    if (data.comment) lines.push("💬 Пікір: " + data.comment);

    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));

    // Жаңа бетте ашамыз; браузер бөгесе — осы бетте ашамыз
    const win = window.open(url, "_blank");
    if (!win) window.location.href = url;

    document.getElementById("modalName").textContent = data.name.split(" ")[0];
    document.getElementById("modal").hidden = false;
    form.reset();
});

// ===== Төменгі батырманы форма көрініп тұрғанда жасыру =====
const mobileCta = document.getElementById("mobileCta");
const registerSection = document.getElementById("register");

if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
        mobileCta.classList.toggle("hide", entries[0].isIntersecting);
    }).observe(registerSection);
}

// ===== Модаль терезені жабу =====
const modal = document.getElementById("modal");

document.getElementById("modalClose").addEventListener("click", () => {
    modal.hidden = true;
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.hidden = true;
});
