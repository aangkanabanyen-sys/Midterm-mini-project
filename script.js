const quotes = [
    "ชีวิตเรา เราเลือกได้",
    "อย่าหยุดพยายาม ถ้ายังไม่ถึงจุดที่ภูมิใจ",
    "ทำวันนี้ให้ดีที่สุด",
    "ความสำเร็จเริ่มจากก้าวเล็ก ๆ",
    "พักได้ แต่อย่าถอย",
    "ยิ้มเข้าไว้ เดี๋ยวทุกอย่างก็ดีขึ้น",
    "ความรักที่ดี คือความรักที่สบายใจ 💗",
    "คิดถึงคือคำง่าย ๆ แต่รู้สึกลึกที่สุด",
    "บางครั้งคนที่ใช่ก็มาช้า แต่เขาจะอยู่กับเรานาน",
    "ความรักจะงดงาม…เมื่อเรายอมรับตัวเองก่อน",
    "เมื่อเจอคนที่ใช่ แค่คุยเฉย ๆ ก็มีความสุข"
];

function generateQuote() {
    const q = document.getElementById("quote");

    q.classList.remove("fade-in");
    q.classList.add("fade-out");

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        q.textContent = quotes[randomIndex];

        q.classList.remove("fade-out");
        q.classList.add("fade-in");

    }, 400);
}
