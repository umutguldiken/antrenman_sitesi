
var STORAGE_KEYS = {
    exercises: "antrenman_exercises_v1",
    programs: "antrenman_saved_programs_v1",
    logs: "antrenman_logs_v1"
};

function loadData(key) {
    try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function createEl(tag, text, className) {
    var el = document.createElement(tag);
    if (text !== undefined && text !== null) {
        el.textContent = text;
    }
    if (className) {
        el.className = className;
    }
    return el;
}

function createDeleteButton(index, onDelete) {
    var btn = createEl("button", "Sil", "btn-danger");
    btn.type = "button";
    btn.setAttribute("data-index", index);
    btn.addEventListener("click", function () {
        var idx = parseInt(this.getAttribute("data-index"), 10);
        onDelete(idx);
    });
    return btn;
}

function showMessage(containerId, text, type) {
    var box = document.getElementById(containerId);
    if (!box) {
        return;
    }
    if (!text) {
        box.textContent = "";
        box.className = "form-message";
        return;
    }
    box.textContent = text;
    box.className = "form-message " + (type || "error");
}

function formatCell(value, unit) {
    if (value === "" || value === null || value === undefined) {
        return "-";
    }
    return value + (unit ? " " + unit : "");
}

function formatExercise(ex) {
    return ex.name + " (" + ex.muscle + ") - " + ex.sets + " Set x " + ex.reps + " " + (ex.unit || "Tekrar");
}

function parsePositiveNumber(value) {
    if (value === "" || value === null || value === undefined) {
        return null;
    }
    var num = Number(value);
    if (isNaN(num) || num <= 0) {
        return NaN;
    }
    return num;
}

function parseNonNegativeNumber(value) {
    if (value === "" || value === null || value === undefined) {
        return null;
    }
    var num = Number(value);
    if (isNaN(num) || num < 0) {
        return NaN;
    }
    return num;
}


var programForm = document.getElementById("program-form");
var addExerciseBtn = document.getElementById("add-exercise-btn");
var exercisePreviewList = document.getElementById("exercise-preview-list");
var programCardsContainer = document.getElementById("program-cards-container");

var exercises = loadData(STORAGE_KEYS.exercises);
var savedPrograms = loadData(STORAGE_KEYS.programs);

function renderExercises() {
    if (!exercisePreviewList) {
        return;
    }
    exercisePreviewList.innerHTML = "";

    for (var i = 0; i < exercises.length; i++) {
        var item = exercises[i];
        var li = createEl("li");
        var textSpan = createEl("span", formatExercise(item));
        var deleteBtn = createDeleteButton(i, function (idx) {
            exercises.splice(idx, 1);
            saveData(STORAGE_KEYS.exercises, exercises);
            renderExercises();
        });

        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        exercisePreviewList.appendChild(li);
    }
}

function renderSavedPrograms() {
    if (!programCardsContainer) {
        return;
    }
    programCardsContainer.innerHTML = "";

    for (var i = 0; i < savedPrograms.length; i++) {
        var prog = savedPrograms[i];
        var card = createEl("article");

        var topWrap = createEl("div");
        topWrap.appendChild(createEl("h3", prog.name));
        topWrap.appendChild(
            createEl("p", "Hedef: " + prog.goal + " | Haftada " + (prog.days || "-") + " Gün")
        );

        var ul = createEl("ul");
        for (var j = 0; j < prog.exercises.length; j++) {
            var ex = prog.exercises[j];
            ul.appendChild(createEl("li", formatExercise(ex)));
        }
        topWrap.appendChild(ul);

        var actions = createEl("div", null, "detail-actions");
        var deleteCardBtn = createDeleteButton(i, function (idx) {
            savedPrograms.splice(idx, 1);
            saveData(STORAGE_KEYS.programs, savedPrograms);
            renderSavedPrograms();
            showMessage("builder-message", "Program kartı silindi.", "success");
        });
        deleteCardBtn.textContent = "Programı Sil";
        actions.appendChild(deleteCardBtn);

        card.appendChild(topWrap);
        card.appendChild(actions);
        programCardsContainer.appendChild(card);
    }
}

if (addExerciseBtn) {
    addExerciseBtn.addEventListener("click", function () {
        var exerciseName = document.getElementById("exercise-name").value.trim();
        var targetMuscle = document.getElementById("target-muscle").value;
        var setCountRaw = document.getElementById("set-count").value.trim();
        var repCountRaw = document.getElementById("rep-count").value.trim();

        var sets = parsePositiveNumber(setCountRaw);
        var reps = parsePositiveNumber(repCountRaw);

        if (exerciseName.length < 2) {
            showMessage("builder-message", "Egzersiz adı en az 2 karakter olmalıdır.", "error");
            return;
        }
        if (sets === null || isNaN(sets)) {
            showMessage("builder-message", "Set sayısı 0'dan büyük geçerli bir sayı olmalıdır.", "error");
            return;
        }
        if (reps === null || isNaN(reps)) {
            showMessage("builder-message", "Tekrar sayısı 0'dan büyük geçerli bir sayı olmalıdır.", "error");
            return;
        }

        exercises.push({
            name: exerciseName,
            muscle: targetMuscle,
            sets: sets,
            reps: reps
        });

        saveData(STORAGE_KEYS.exercises, exercises);
        renderExercises();
        showMessage("builder-message", "Egzersiz taslak listesine eklendi.", "success");

        document.getElementById("exercise-name").value = "";
        document.getElementById("set-count").value = "";
        document.getElementById("rep-count").value = "";
    });
}

if (programForm) {
    programForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var programName = document.getElementById("program-name").value.trim();
        var programGoal = document.getElementById("program-goal").value;
        var daysRaw = document.getElementById("days-per-week").value.trim();
        var days = parsePositiveNumber(daysRaw);

        if (programName.length < 2) {
            showMessage("builder-message", "Lütfen en az 2 karakterlik bir program adı girin.", "error");
            return;
        }
        if (daysRaw !== "" && (isNaN(days) || days < 1 || days > 7)) {
            showMessage("builder-message", "Haftalık gün sayısı 1 ile 7 arasında olmalıdır.", "error");
            return;
        }
        if (exercises.length === 0) {
            showMessage("builder-message", "Programı kaydetmeden önce en az bir egzersiz ekleyin.", "error");
            return;
        }

        savedPrograms.push({
            name: programName,
            goal: programGoal,
            days: daysRaw !== "" ? days : "",
            exercises: exercises.slice()
        });

        saveData(STORAGE_KEYS.programs, savedPrograms);
        exercises = [];
        saveData(STORAGE_KEYS.exercises, exercises);

        renderExercises();
        renderSavedPrograms();
        programForm.reset();
        showMessage("builder-message", "Program başarıyla kaydedildi.", "success");
    });
}


var trackerForm = document.getElementById("tracker-form");
var trackerTbody = document.getElementById("tracker-tbody");
var filterInput = document.getElementById("filter-input");
var clearFilterBtn = document.getElementById("clear-filter-btn");
var filterCountEl = document.getElementById("filter-count");

var statTotalLogs = document.getElementById("stat-total-logs");
var statTotalVolume = document.getElementById("stat-total-volume");
var statTotalSteps = document.getElementById("stat-total-steps");
var statLastDate = document.getElementById("stat-last-date");

var logs = loadData(STORAGE_KEYS.logs);

function updateStats() {
    if (!statTotalLogs || !statTotalVolume || !statLastDate) {
        return;
    }

    var totalVolume = 0;
    var totalSteps = 0;
    var latestDate = "";

    for (var i = 0; i < logs.length; i++) {
        var item = logs[i];
        var w = Number(item.weight);
        var r = Number(item.reps);
        if (!isNaN(w) && !isNaN(r) && w > 0 && r > 0) {
            totalVolume += w * r;
        }
        totalSteps += Number(item.steps) || 0;
        if (item.date && item.date > latestDate) {
            latestDate = item.date;
        }
    }

    statTotalLogs.textContent = String(logs.length);
    statTotalVolume.textContent = totalVolume.toLocaleString("tr-TR") + " kg";
    if (statTotalSteps) {
        statTotalSteps.textContent = totalSteps.toLocaleString("tr-TR");
    }
    statLastDate.textContent = latestDate || "-";
}

function renderLogs() {
    if (!trackerTbody) {
        return;
    }

    var filterText = filterInput ? filterInput.value.trim().toLowerCase() : "";
    trackerTbody.innerHTML = "";
    var visibleCount = 0;

    for (var i = 0; i < logs.length; i++) {
        var logItem = logs[i];
        var matchesName = logItem.exercise.toLowerCase().indexOf(filterText) !== -1;
        var matchesNotes = (logItem.notes || "").toLowerCase().indexOf(filterText) !== -1;

        if (filterText !== "" && !matchesName && !matchesNotes) {
            continue;
        }

        visibleCount++;
        var tr = createEl("tr");
        tr.appendChild(createEl("td", logItem.date));
        tr.appendChild(createEl("td", logItem.exercise));
        tr.appendChild(createEl("td", formatCell(logItem.weight, "kg")));
        tr.appendChild(createEl("td", formatCell(logItem.reps)));
        tr.appendChild(createEl("td", formatCell(logItem.duration, "dk")));
        tr.appendChild(createEl("td", formatCell(logItem.steps)));
        tr.appendChild(createEl("td", formatCell(logItem.notes)));

        var tdAction = createEl("td");
        var deleteBtn = createDeleteButton(i, function (idx) {
            logs.splice(idx, 1);
            saveData(STORAGE_KEYS.logs, logs);
            renderLogs();
            renderProgress();
            showMessage("tracker-message", "Kayıt silindi.", "success");
        });
        tdAction.appendChild(deleteBtn);
        tr.appendChild(tdAction);

        trackerTbody.appendChild(tr);
    }

    if (filterCountEl) {
        filterCountEl.textContent = visibleCount + " / " + logs.length + " kayıt gösteriliyor";
    }
    updateStats();
}



var chartSelect = document.getElementById("chart-exercise");
var chartCanvas = document.getElementById("progress-chart");
var chartInfo = document.getElementById("chart-info");
var recordsContainer = document.getElementById("records-container");

function exerciseKey(name) {
    return name.trim().toLowerCase().replace(/\u0307/g, "").replace(/ı/g, "i");
}

function groupByExercise() {
    var groups = {};
    for (var i = 0; i < logs.length; i++) {
        var item = logs[i];
        var weight = Number(item.weight);
        if (!weight || weight <= 0) {
            continue;
        }
        var key = exerciseKey(item.exercise);
        if (!groups[key]) {
            groups[key] = { name: item.exercise, days: {}, best: 0, bestDate: "" };
        }
        var group = groups[key];
        group.days[item.date] = Math.max(group.days[item.date] || 0, weight);
        if (weight > group.best || (weight === group.best && item.date < group.bestDate)) {
            group.best = weight;
            group.bestDate = item.date;
        }
    }
    return groups;
}

function formatDate(isoDate) {
    return isoDate.split("-").reverse().join(".");
}

function renderRecords(groups) {
    recordsContainer.innerHTML = "";
    var keys = Object.keys(groups).sort();

    if (keys.length === 0) {
        recordsContainer.appendChild(createEl("p", "Ağırlık girdiğin ilk kayıttan sonra rekorların burada görünür."));
        return;
    }
    for (var i = 0; i < keys.length; i++) {
        var group = groups[keys[i]];
        var card = createEl("div", null, "stat-card");
        card.appendChild(createEl("span", "🏆 " + group.name));
        card.appendChild(createEl("strong", group.best + " kg"));
        card.appendChild(createEl("small", formatDate(group.bestDate)));
        recordsContainer.appendChild(card);
    }
}

function renderChartOptions(groups) {
    var selected = chartSelect.value;
    var keys = Object.keys(groups).sort();
    chartSelect.innerHTML = "";

    for (var i = 0; i < keys.length; i++) {
        var option = createEl("option", groups[keys[i]].name);
        option.value = keys[i];
        chartSelect.appendChild(option);
    }
    if (groups[selected]) {
        chartSelect.value = selected;
    }
}

function drawChart(groups) {
    var group = groups[chartSelect.value];
    chartCanvas.style.display = group ? "block" : "none";
    chartSelect.disabled = !group;
    if (!group) {
        chartInfo.textContent = "Grafik için ağırlık içeren en az bir kayıt ekle.";
        return;
    }

    var dates = Object.keys(group.days).sort();
    var values = dates.map(function (date) { return group.days[date]; });

    var ratio = window.devicePixelRatio || 1;
    var width = chartCanvas.clientWidth;
    var height = chartCanvas.clientHeight;
    chartCanvas.width = width * ratio;
    chartCanvas.height = height * ratio;
    var ctx = chartCanvas.getContext("2d");
    ctx.scale(ratio, ratio);

    var styles = getComputedStyle(document.documentElement);
    var lineColor = styles.getPropertyValue("--accent").trim();
    var gridColor = styles.getPropertyValue("--border").trim();
    var textColor = styles.getPropertyValue("--muted").trim();

    var left = 56, right = 24, top = 28, bottom = 34;
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var padding = (max - min) * 0.2 || 5;
    min = Math.max(0, min - padding);
    max = max + padding;

    var firstTime = Date.parse(dates[0]);
    var timeRange = Date.parse(dates[dates.length - 1]) - firstTime;

    function xOf(date) {
        if (timeRange === 0) {
            return left + (width - left - right) / 2;
        }
        return left + ((Date.parse(date) - firstTime) / timeRange) * (width - left - right);
    }
    function yOf(value) {
        return top + ((max - value) / (max - min)) * (height - top - bottom);
    }

    ctx.font = "12px 'Segoe UI', sans-serif";
    ctx.lineWidth = 1;
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = textColor;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (var g = 0; g <= 4; g++) {
        var gridValue = min + ((max - min) * g) / 4;
        var gridY = yOf(gridValue);
        ctx.beginPath();
        ctx.moveTo(left, gridY);
        ctx.lineTo(width - right, gridY);
        ctx.stroke();
        ctx.fillText(gridValue.toFixed(1) + " kg", left - 8, gridY);
    }

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (var i = 0; i < dates.length; i++) {
        ctx.lineTo(xOf(dates[i]), yOf(values[i]));
    }
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    var lastLabelX = -100;
    for (var j = 0; j < dates.length; j++) {
        var x = xOf(dates[j]);
        var y = yOf(values[j]);
        ctx.fillStyle = lineColor;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        if (x - lastLabelX >= 44) {
            ctx.fillStyle = textColor;
            ctx.fillText(String(values[j]), x, y - 12);
            ctx.fillText(formatDate(dates[j]).slice(0, 5), x, height - 12);
            lastLabelX = x;
        }
    }

    var change = Math.round((values[values.length - 1] - values[0]) * 10) / 10;
    if (dates.length === 1) {
        chartInfo.textContent = "Gelişim çizgisi için farklı bir tarihte bir kayıt daha ekle.";
    } else {
        chartInfo.textContent = "İlk kayda göre değişim: " + (change > 0 ? "+" : "") + change + " kg";
    }
}

function renderProgress() {
    if (!chartCanvas || !chartSelect || !recordsContainer) {
        return;
    }
    var groups = groupByExercise();
    renderRecords(groups);
    renderChartOptions(groups);
    drawChart(groups);
}

if (chartSelect) {
    chartSelect.addEventListener("change", renderProgress);
    window.addEventListener("resize", renderProgress);
}

if (filterInput) {
    filterInput.addEventListener("input", renderLogs);
}

if (clearFilterBtn) {
    clearFilterBtn.addEventListener("click", function () {
        if (filterInput) {
            filterInput.value = "";
            renderLogs();
        }
    });
}

if (trackerForm) {
    trackerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var logDate = document.getElementById("log-date").value;
        var logExercise = document.getElementById("log-exercise").value.trim();
        var logWeightRaw = document.getElementById("log-weight").value.trim();
        var logRepsRaw = document.getElementById("log-reps").value.trim();
        var logDurationRaw = document.getElementById("log-duration").value.trim();
        var logStepsRaw = document.getElementById("log-steps").value.trim();
        var logNotes = document.getElementById("log-notes").value.trim();

        var weight = parseNonNegativeNumber(logWeightRaw);
        var reps = parsePositiveNumber(logRepsRaw);
        var duration = parsePositiveNumber(logDurationRaw);
        var steps = parsePositiveNumber(logStepsRaw);

        if (!logDate) {
            showMessage("tracker-message", "Lütfen geçerli bir tarih seçin.", "error");
            return;
        }
        if (logExercise.length < 2) {
            showMessage("tracker-message", "Egzersiz/aktivite adı en az 2 karakter olmalıdır.", "error");
            return;
        }
        if (logWeightRaw !== "" && isNaN(weight)) {
            showMessage("tracker-message", "Ağırlık negatif olamaz.", "error");
            return;
        }
        if (logRepsRaw !== "" && isNaN(reps)) {
            showMessage("tracker-message", "Tekrar 0'dan büyük bir sayı olmalıdır.", "error");
            return;
        }
        if (logDurationRaw !== "" && isNaN(duration)) {
            showMessage("tracker-message", "Süre 0'dan büyük bir sayı olmalıdır.", "error");
            return;
        }
        if (logStepsRaw !== "" && isNaN(steps)) {
            showMessage("tracker-message", "Adım sayısı 0'dan büyük bir sayı olmalıdır.", "error");
            return;
        }

        var previous = groupByExercise()[exerciseKey(logExercise)];
        var isRecord = previous && weight > previous.best;

        logs.push({
            date: logDate,
            exercise: logExercise,
            weight: logWeightRaw !== "" ? weight : "",
            reps: logRepsRaw !== "" ? reps : "",
            duration: logDurationRaw !== "" ? duration : "",
            steps: logStepsRaw !== "" ? steps : "",
            notes: logNotes
        });

        saveData(STORAGE_KEYS.logs, logs);
        renderLogs();
        if (weight > 0) {
            renderChartOptions(groupByExercise());
            chartSelect.value = exerciseKey(logExercise);
        }
        renderProgress();
        trackerForm.reset();
        showMessage(
            "tracker-message",
            isRecord ? "🏆 Yeni rekor! " + logExercise + ": " + weight + " kg" : "Kayıt başarıyla eklendi.",
            "success"
        );
    });
}


var inspectButtons = document.querySelectorAll(".inspect-program-btn");
var programDetailBox = document.getElementById("program-detail-box");

var popularPrograms = {
    ppl: {
        title: "PPL (Push - Pull - Legs) Detayı",
        summary: "İtme, çekme ve bacak günlerini ayırarak kas gruplarına yeterli toparlanma süresi tanır.",
        items: [
            "Push Günü: Bench Press, Overhead Press, Lateral Raise, Triceps Pushdown",
            "Pull Günü: Lat Pulldown, Barbell Row, Face Pull, Bicep Curl",
            "Legs Günü: Squat, Romanian Deadlift, Leg Curl, Calf Raise"
        ],
        preset: {
            name: "PPL (Push - Pull - Legs)",
            goal: "Hipertrofi / Kas Kütlesi",
            days: 3,
            exercises: [
                { name: "Bench Press", muscle: "Göğüs", sets: 4, reps: 8 },
                { name: "Overhead Press", muscle: "Omuz", sets: 3, reps: 10 },
                { name: "Lateral Raise", muscle: "Omuz", sets: 3, reps: 12 },
                { name: "Triceps Pushdown", muscle: "Kol", sets: 3, reps: 12 },
                { name: "Lat Pulldown", muscle: "Sırt", sets: 4, reps: 10 },
                { name: "Barbell Row", muscle: "Sırt", sets: 3, reps: 8 },
                { name: "Face Pull", muscle: "Omuz", sets: 3, reps: 15 },
                { name: "Bicep Curl", muscle: "Kol", sets: 3, reps: 12 },
                { name: "Squat", muscle: "Bacak", sets: 4, reps: 8 },
                { name: "Romanian Deadlift", muscle: "Bacak", sets: 3, reps: 10 },
                { name: "Leg Curl", muscle: "Bacak", sets: 3, reps: 12 },
                { name: "Calf Raise", muscle: "Bacak", sets: 4, reps: 15 }
            ]
        }
    },
    fullbody: {
        title: "Tüm Vücut (Full Body) Detayı",
        summary: "Haftada 3 gün tüm ana kas gruplarını çalıştıran dengeli ve sürdürülebilir bir başlangıç/kondisyon düzenidir.",
        items: [
            "Alt Vücut: Goblet Squat veya Leg Press",
            "Üst İtiş / Çekiş: Push-up veya Dumbbell Bench Press + Lat Pulldown / Row",
            "Core & Denge: Plank ve kısa esneme rutini"
        ],
        preset: {
            name: "Tüm Vücut (Full Body)",
            goal: "Genel Kondisyon",
            days: 3,
            exercises: [
                { name: "Goblet Squat", muscle: "Bacak", sets: 3, reps: 10 },
                { name: "Dumbbell Bench Press", muscle: "Göğüs", sets: 3, reps: 10 },
                { name: "Lat Pulldown", muscle: "Sırt", sets: 3, reps: 10 },
                { name: "Plank", muscle: "Core / Kardiyo", sets: 3, reps: 30, unit: "Saniye" }
            ]
        }
    },
    cardio: {
        title: "Kardiyo & Yağ Yakımı Detayı",
        summary: "Günlük adım hedefi ve hafif-orta tempolu kardiyo ile kalori harcamasını ve kardiyovasküler dayanıklılığı artırır.",
        items: [
            "Günlük Aktivite: 8.000 - 10.000 adım hedefi",
            "Koşu / Yürüyüş: Haftada 3 gün 30-40 dk veya 5 km kontrollü tempo",
            "Takip: Süre ve adım/not kayıtlarını Takip Paneli üzerinden günlük girme"
        ],
        preset: {
            name: "Kardiyo & Yağ Yakımı",
            goal: "Yağ Yakımı",
            days: 3,
            exercises: [
                { name: "Hafif Tempo Koşu", muscle: "Core / Kardiyo", sets: 1, reps: 30, unit: "Dakika" },
                { name: "Günlük Yürüyüş", muscle: "Core / Kardiyo", sets: 1, reps: 8000, unit: "Adım" }
            ]
        }
    }
};

function renderProgramDetail(programKey) {
    if (!programDetailBox || !popularPrograms[programKey]) {
        return;
    }

    var selected = popularPrograms[programKey];
    programDetailBox.innerHTML = "";

    var detailCard = createEl("article");
    detailCard.appendChild(createEl("h3", selected.title));
    detailCard.appendChild(createEl("p", selected.summary));

    var listEl = createEl("ul");
    for (var i = 0; i < selected.items.length; i++) {
        listEl.appendChild(createEl("li", selected.items[i]));
    }
    detailCard.appendChild(listEl);

    var btnGroup = createEl("div", null, "detail-actions");

    var actionLink = createEl("a");
    actionLink.href = "builder.html?program=" + encodeURIComponent(programKey);
    var actionBtn = createEl("button", "Bu Rutine Göre Program Oluştur");
    actionBtn.type = "button";
    actionLink.appendChild(actionBtn);

    var closeBtn = createEl("button", "Kapat", "btn-secondary");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", function () {
        programDetailBox.innerHTML = "";
    });

    btnGroup.appendChild(actionLink);
    btnGroup.appendChild(closeBtn);
    detailCard.appendChild(btnGroup);
    programDetailBox.appendChild(detailCard);
}

for (var p = 0; p < inspectButtons.length; p++) {
    inspectButtons[p].addEventListener("click", function () {
        renderProgramDetail(this.getAttribute("data-program"));
    });
}


var navLinks = document.querySelectorAll("nav a");
var currentPage = window.location.pathname.split("/").pop() || "index.html";
for (var n = 0; n < navLinks.length; n++) {
    if (navLinks[n].getAttribute("href") === currentPage) {
        navLinks[n].className = "active-link";
    }
}

function loadPreset(programKey) {
    if (!programForm || !popularPrograms[programKey]) {
        return;
    }
    var preset = popularPrograms[programKey].preset;

    if (exercises.length > 0 && !confirm("Taslak listendeki egzersizler silinip hazır program yüklensin mi?")) {
        return;
    }

    document.getElementById("program-name").value = preset.name;
    document.getElementById("program-goal").value = preset.goal;
    document.getElementById("days-per-week").value = preset.days;
    exercises = preset.exercises.slice();
    saveData(STORAGE_KEYS.exercises, exercises);
    showMessage("builder-message", "Hazır program yüklendi. İstediğin gibi düzenleyip kaydedebilirsin.", "success");
}

var presetKey = new URLSearchParams(window.location.search).get("program");
if (programForm && presetKey) {
    loadPreset(presetKey);
    history.replaceState(null, "", window.location.pathname);
}


var themeToggle = document.getElementById("theme-toggle");

function updateThemeButton() {
    var isDark = document.documentElement.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", isDark ? "Açık moda geç" : "Karanlık modu aç");
}

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        var isDark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("antrenman_theme_v1", isDark ? "dark" : "light");
        updateThemeButton();
        renderProgress();
    });
    updateThemeButton();
}


renderExercises();
renderSavedPrograms();
renderLogs();
renderProgress();
