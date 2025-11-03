document.addEventListener('DOMContentLoaded', () => {
    const lastGambleDateInput = document.getElementById('last-gamble-date');
    const moneySpentInput = document.getElementById('money-spent');
    const saveButton = document.getElementById('save-button');

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const savedAmountEl = document.getElementById('saved-amount');

    let timerInterval;

    // Kayıtlı verileri yükle ve sayacı başlat
    function loadDataAndStartCounter() {
        const savedDate = localStorage.getItem('lastGambleDate');
        const savedMoney = localStorage.getItem('moneySpentDaily');

        if (savedDate && savedMoney) {
            lastGambleDateInput.value = savedDate;
            moneySpentInput.value = savedMoney;
            startCounter(new Date(savedDate), parseFloat(savedMoney));
        }
    }

    // Sayacı başlatan ve her saniye güncelleyen fonksiyon
    function startCounter(lastDate, moneyPerDay) {
        if (timerInterval) {
            clearInterval(timerInterval);
        }

        if (!(lastDate instanceof Date) || isNaN(lastDate)) {
            console.error("Geçersiz tarih.");
            return;
        }

        timerInterval = setInterval(() => {
            const now = new Date();
            const difference = now - lastDate;

            if (difference < 0) {
                clearInterval(timerInterval);
                daysEl.innerText = 0;
                hoursEl.innerText = 0;
                minutesEl.innerText = 0;
                secondsEl.innerText = 0;
                savedAmountEl.innerText = "0.00";
                return;
            }

            // Zamanı hesapla
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            // Tasarruf edilen parayı hesapla
            const totalSeconds = difference / 1000;
            const totalDays = totalSeconds / (60 * 60 * 24);
            const moneySaved = (totalDays * moneyPerDay).toFixed(2);

            // Değerleri ekrana yazdır
            daysEl.innerText = days;
            hoursEl.innerText = hours;
            minutesEl.innerText = minutes;
            secondsEl.innerText = seconds;
            savedAmountEl.innerText = moneySaved;

        }, 1000);
    }

    // Kaydet butonuna tıklandığında verileri sakla ve sayacı başlat
    saveButton.addEventListener('click', () => {
        const lastGambleDate = lastGambleDateInput.value;
        const moneySpent = moneySpentInput.value;

        if (!lastGambleDate || !moneySpent || parseFloat(moneySpent) <= 0) {
            alert('Lütfen geçerli bir tarih ve harcanan miktarı girin.');
            return;
        }

        localStorage.setItem('lastGambleDate', lastGambleDate);
        localStorage.setItem('moneySpentDaily', moneySpent);

        startCounter(new Date(lastGambleDate), parseFloat(moneySpent));
    });

    // Sayfa yüklendiğinde verileri kontrol et
    loadDataAndStartCounter();
});
