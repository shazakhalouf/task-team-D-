const clockDisplay = document.getElementById('clockDisplay');
const alarmInput = document.getElementById('alarmTimeInput');
const setAlarmBtn = document.getElementById('setAlarmBtn');
const alarmStatus = document.getElementById('alarmStatus');
const stopAlarmBtn = document.getElementById('stopAlarmBtn');
const snoozeBtn = document.getElementById('snoozeBtn');

let alarmTime = null;
let isAlarmTriggered = false;
let alarmAudio = null;
let snoozeTimeout = null;

function initAudio() {
  if (!alarmAudio) {
    alarmAudio = new Audio('https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg');
  }
}

function updateClock() {
  const now = new Date();

  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');

  clockDisplay.textContent = `${hours}:${minutes}:${seconds}`;

  if (alarmTime) {
    const currentHourMinute = `${hours}:${minutes}`;

    if (currentHourMinute === alarmTime && !isAlarmTriggered) {
      triggerAlarm();
    }

  }
}


function triggerAlarm() {
  if (!alarmAudio) initAudio();

  alarmAudio.loop = true;
  alarmAudio.play().catch(err => {
    console.warn('تعذر تشغيل الصوت تلقائياً. تأكد من التفاعل مع الصفحة.', err);
  });

  isAlarmTriggered = true;

  stopAlarmBtn.classList.remove('hidden');
  snoozeBtn.classList.remove('hidden');

  alarmStatus.textContent = `المنبه يعمل! الوقت: ${alarmTime}`;
}

function stopAlarm() {
  if (alarmAudio) {
    alarmAudio.pause();
    alarmAudio.currentTime = 0;
    alarmAudio.loop = false;
  }

  stopAlarmBtn.classList.add('hidden');
  snoozeBtn.classList.add('hidden');

  // إعادة تعيين المتغيرات
  alarmTime = null;
  isAlarmTriggered = false;
  alarmStatus.textContent = 'تم إيقاف المنبه';

  // إلغاء أي غفوة معلقة
  if (snoozeTimeout) {
    clearTimeout(snoozeTimeout);
    snoozeTimeout = null;
  }
}

function snoozeAlarm() {
  if (!alarmTime) return;

  if (alarmAudio) {
    alarmAudio.pause();
    alarmAudio.currentTime = 0;
    alarmAudio.loop = false;
  }

  stopAlarmBtn.classList.add('hidden');
  snoozeBtn.classList.add('hidden');

  const now = new Date();
  now.setMinutes(now.getMinutes() + 2);

  const snoozeHours = now.getHours().toString().padStart(2, '0');
  const snoozeMinutes = now.getMinutes().toString().padStart(2, '0');
  alarmTime = `${snoozeHours}:${snoozeMinutes}`;

  // إعادة السماح بتشغيل المنبه عند الوقت الجديد
  isAlarmTriggered = false;

  alarmStatus.textContent = ` غفوة لمدة دقيقتين... المنبه مضبوط على ${alarmTime}`;

}


function setAlarm() {
  let inputValue = alarmInput.value.trim();

  // التحقق من صحة الصيغة
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(inputValue)) {
    alert('الرجاء إدخال وقت صحيح بصيغة HH:MM (مثال: 07:30 أو 15:45)');
    return;
  }

  const parts = inputValue.split(':');
  const hours = parts[0].padStart(2, '0');
  const minutes = parts[1].padStart(2, '0');
  const formattedTime = `${hours}:${minutes}`;

  if (alarmAudio && !alarmAudio.paused) {
    stopAlarm();
  }

  // تهيئة الصوت عند أول ضبط 
  initAudio();

  // تخزين وقت المنبه الجديد
  alarmTime = formattedTime;
  isAlarmTriggered = false;

  stopAlarmBtn.classList.add('hidden');
  snoozeBtn.classList.add('hidden');

  alarmStatus.textContent = `تم ضبط المنبه على الساعة ${alarmTime}`;

  alarmInput.value = '';
}


setAlarmBtn.addEventListener('click', setAlarm);
stopAlarmBtn.addEventListener('click', stopAlarm);
snoozeBtn.addEventListener('click', snoozeAlarm);

alarmInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    setAlarm();
  }
});

// تحديث فوري أول مرة ثم كل ثانية
updateClock();
setInterval(updateClock, 1000);

