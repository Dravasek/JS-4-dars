let ism = prompt(`Ismingizni kiriting!`);
let harf = prompt(`birorta harf kiriting`);


if (ism.includes(harf)) {
    alert(`${ism} ismining ichida ${harf.charAt()} harfi mavjud`  );
} else {
    alert(`${ism} ismining ichida ${harf.charAt()} harfi mavjud emas `);
}