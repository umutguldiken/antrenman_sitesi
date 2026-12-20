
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
        var textSpan = createEl(
            "span",
            item.name + " (" + item.muscle + ") - " + item.sets + " Set x " + item.reps + " Tekrar"
        );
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
            ul.appendChild(
                createEl("li", ex.name + " (" + ex.muscle + ") - " + ex.sets + " Set x " + ex.reps + " Tekrar")
            );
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
var statLastDate = document.getElementById("stat-last-date");

var logs = loadData(STORAGE_KEYS.logs);

function updateStats() {
    if (!statTotalLogs || !statTotalVolume || !statLastDate) {
        return;
    }

    var totalVolume = 0;
    var latestDate = "";

    for (var i = 0; i < logs.length; i++) {
        var item = logs[i];
        var w = Number(item.weight);
        var r = Number(item.reps);
        if (!isNaN(w) && !isNaN(r) && w > 0 && r > 0) {
            totalVolume += w * r;
        }
        if (item.date && item.date > latestDate) {
            latestDate = item.date;
        }
    }

    statTotalLogs.textContent = String(logs.length);
    statTotalVolume.textContent = totalVolume + " kg";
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
        tr.appendChild(createEl("td", logItem.weight !== "" ? logItem.weight + " kg" : "-"));
        tr.appendChild(createEl("td", logItem.reps !== "" ? logItem.reps : "-"));
        tr.appendChild(createEl("td", logItem.notes !== "" ? logItem.notes : "-"));

        var tdAction = createEl("td");
        var deleteBtn = createDeleteButton(i, function (idx) {
            logs.splice(idx, 1);
            saveData(STORAGE_KEYS.logs, logs);
            renderLogs();
            updateStats();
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
        var logNotes = document.getElementById("log-notes").value.trim();

        var weight = parseNonNegativeNumber(logWeightRaw);
        var reps = parsePositiveNumber(logRepsRaw);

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
            showMessage("tracker-message", "Tekrar/süre 0'dan büyük bir sayı olmalıdır.", "error");
            return;
        }

        logs.push({
            date: logDate,
            exercise: logExercise,
            weight: logWeightRaw !== "" ? weight : "",
            reps: logRepsRaw !== "" ? reps : "",
            notes: logNotes
        });

        saveData(STORAGE_KEYS.logs, logs);
        renderLogs();
        trackerForm.reset();
        showMessage("tracker-message", "Kayıt başarıyla eklendi.", "success");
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
        ]
    },
    fullbody: {
        title: "Tüm Vücut (Full Body) Detayı",
        summary: "Haftada 3 gün tüm ana kas gruplarını çalıştıran dengeli ve sürdürülebilir bir başlangıç/kondisyon düzenidir.",
        items: [
            "Alt Vücut: Goblet Squat veya Leg Press",
            "Üst İtiş / Çekiş: Push-up veya Dumbbell Bench Press + Lat Pulldown / Row",
            "Core & Denge: Plank ve kısa esneme rutini"
        ]
    },
    cardio: {
        title: "Kardiyo & Yağ Yakımı Detayı",
        summary: "Günlük adım hedefi ve hafif-orta tempolu kardiyo ile kalori harcamasını ve kardiyovasküler dayanıklılığı artırır.",
        items: [
            "Günlük Aktivite: 8.000 - 10.000 adım hedefi",
            "Koşu / Yürüyüş: Haftada 3 gün 30-40 dk veya 5 km kontrollü tempo",
            "Takip: Süre ve adım/not kayıtlarını Takip Paneli üzerinden günlük girme"
        ]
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
    actionLink.href = "builder.html?program=" + encodeURIComponent(selected.title);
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

var programNameInput = document.getElementById("program-name");
if (programNameInput && window.location.search.indexOf("program=") !== -1) {
    var presetProgram = new URLSearchParams(window.location.search).get("program");
    if (presetProgram) {
        programNameInput.value = presetProgram;
    }
}


renderExercises();
renderSavedPrograms();
renderLogs();