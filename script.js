function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // إضافة صفر لو الرقم أقل من 10
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  const timeString = `${hours}:${minutes}:${seconds}`;
  document.getElementById("clock").textContent = timeString;

  // Bonus: اسم اليوم
  const days = [
    "Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"
  ];
  document.getElementById("day").textContent = days[now.getDay()];
}

// تشغيل الساعة فور تحميل الصفحة
updateClock();

// تحديث كل ثانية
setInterval(updateClock, 1000);
