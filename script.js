let bir = prompt("Ismingizni Kiriting");
let ikki = prompt("Bironta harf kiriting");
if (bir.includes(ikki)) {
  alert(`${bir} ismining ichida ${ikki} xarifi mavjud`);
} else {
  alert(`${bir} ismining ichida ${ikki} xarifi mavjud emas`);
}