// Sahifa to‘liq yuklangandan keyin kod ishlaydi
document.addEventListener("DOMContentLoaded", () => {

    // Tugmalar va elementlarni HTML dan olish
    const minusBtn = document.getElementById("minusBtn");   // minus tugma
    const plusBtn = document.getElementById("plusBtn");     // plus tugma
    const input = document.getElementById("input");         // son ko‘rsatiladigan input
    const price = document.getElementById("PricePerUnit");  // bitta mahsulot narxi
    const natija = document.getElementById("natija");       // jami narx chiqadigan joy
    const darkBtn = document.getElementById("darkBtn");     // dark mode tugmasi
    const sound = document.getElementById("clickSound");    // klik ovozi

    // Boshlang‘ich qiymatlar
    let count = 0;          // mahsulot soni
    const MAX = 10;         // maksimal buyurtma (10 ta)
    const unitPrice = Number(price.textContent); // bitta mahsulot narxi

    // Tugma bosilganda ovoz chiqarish funksiyasi
    function playSound(){
        sound.currentTime = 0;
        sound.play();
    }

    // Son va jami narxni yangilash funksiyasi
    function update(){
        input.value = count;                      // inputga son yozish
        natija.textContent = count * unitPrice;  // jami narxni hisoblash

        // Narx o‘zgarganda animatsiya
        natija.classList.add("animate");
        setTimeout(() => natija.classList.remove("animate"), 300);
    }

    // PLUS tugmasi bosilganda
    plusBtn.addEventListener("click", () => {
        if(count < MAX){     // agar 10 tadan kam bo‘lsa
            count++;         // sonni oshirish
            playSound();     // ovoz chiqarish
            update();        // yangilash
        }
    });

    // MINUS tugmasi bosilganda
    minusBtn.addEventListener("click", () => {
        if(count > 0){       // agar 0 dan katta bo‘lsa
            count--;         // sonni kamaytirish
            playSound();     // ovoz chiqarish
            update();        // yangilash
        }
    });

    // Dark mode yoqish / o‘chirish
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

});
