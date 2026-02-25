function showSection(id) {
    document.getElementById("dashboard").style.display = "none";
    document.querySelectorAll(".section").forEach(s => s.style.display = "none");
    document.getElementById(id).style.display = "block";
    window.scrollTo(0,0);
}

function goHome() {
    document.getElementById("dashboard").style.display = "grid";
    document.querySelectorAll(".section").forEach(s => s.style.display = "none");
}

let timerInterval;
function startTimer() {
    clearInterval(timerInterval);
    let sec = 60;
    const display = document.getElementById("timer-display");
    const secText = document.getElementById("seconds");
    display.style.display = "block";
    display.style.backgroundColor = "var(--primary)";
    timerInterval = setInterval(() => {
        sec--;
        secText.innerText = sec;
        if(sec <= 0) {
            clearInterval(timerInterval);
            display.style.backgroundColor = "#2ecc71";
            secText.innerText = "انتهت الراحة!";
            setTimeout(() => display.style.display = "none", 2000);
        }
    }, 1000);
}

function updateProgress() {
    const total = document.querySelectorAll('input[type="checkbox"]').length;
    const checked = document.querySelectorAll('input[type="checkbox"]:checked').length;
    document.getElementById("progress-bar").style.width = (checked / total) * 100 + "%";
    document.querySelectorAll('.exercise-card').forEach(card => {
        const cb = card.querySelector('input[type="checkbox"]');
        if(cb && cb.checked) card.classList.add('completed');
        else card.classList.remove('completed');
    });
}

function calcTDEE() {
    let w = document.getElementById("w").value;
    let h = document.getElementById("h").value;
    let a = document.getElementById("age").value;
    if(!w || !h || !a) return alert("يرجى إكمال البيانات");
    let tdee = Math.round(((10 * w) + (6.25 * h) - (5 * a) + 5) * 1.55);
    document.getElementById("lab-result").innerHTML = `
        <div class="result-box">
            ثباتك: ${tdee} سعرة<br>
            تنشيف: ${tdee-500} سعرة<br>
            تضخيم: ${tdee+300} سعرة
        </div>`;
}

function showFatAnalysis(zone) {
    const res = document.getElementById("fat-analysis-result");
    res.style.display = "block";
    const data = {
        'belly': "<b>تحليل البطن:</b> سببه توتر (كورتيزول) وسكريات. الحل: تقليل سكر + نوم كافٍ + كارديو متوسط.",
        'lower': "<b>تحليل الأرداف:</b> سببه وراثي أو زيادة إستروجين. الحل: تمارين مقاومة قوية + تقليل الزيوت المهدرجة.",
        'chest': "<b>تحليل الصدر:</b> سببه مقاومة أنسولين. الحل: صيام متقطع + تقليل كارب بسيط + تمارين دفع."
    };
    res.innerHTML = data[zone];
    res.scrollIntoView({ behavior: 'smooth' });
}
