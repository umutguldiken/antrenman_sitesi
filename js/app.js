var programForm = document.getElementById("program-form");
var addExerciseBtn = document.getElementById("add-exercise-btn");
var exercisePreviewList = document.getElementById("exercise-preview-list");
var programCardsContainer = document.getElementById("program-cards-container");

var exercises = [];

function renderExercises() {
    if (!exercisePreviewList) {
        return;
    }

    exercisePreviewList.innerHTML = "";

    for (var i = 0; i < exercises.length; i++) {
        var item = exercises[i];
        var li = document.createElement("li");

        var textSpan = document.createElement("span");
        textSpan.textContent = item.name + " (" + item.muscle + ") - " + item.sets + " Set x " + item.reps + " Tekrar ";

        var deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Sil";
        deleteBtn.setAttribute("data-index", i);

        deleteBtn.addEventListener("click", function () {
            var idx = parseInt(this.getAttribute("data-index"), 10);
            exercises.splice(idx, 1);
            renderExercises();
        });

        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        exercisePreviewList.appendChild(li);
    }
}

if (addExerciseBtn) {
    addExerciseBtn.addEventListener("click", function () {
        var exerciseName = document.getElementById("exercise-name").value.trim();
        var targetMuscle = document.getElementById("target-muscle").value;
        var setCount = document.getElementById("set-count").value;
        var repCount = document.getElementById("rep-count").value;

        if (exerciseName === "" || setCount === "" || repCount === "") {
            alert("Lütfen egzersiz adı, set ve tekrar sayılarını gir.");
            return;
        }

        exercises.push({
            name: exerciseName,
            muscle: targetMuscle,
            sets: setCount,
            reps: repCount
        });

        renderExercises();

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
        var daysPerWeek = document.getElementById("days-per-week").value;

        if (programName === "") {
            alert("Lütfen bir program adı gir.");
            return;
        }

        if (exercises.length === 0) {
            alert("Programa kaydetmeden önce en az bir egzersiz ekle.");
            return;
        }

        if (programCardsContainer) {
            var card = document.createElement("article");

            var title = document.createElement("h3");
            title.textContent = programName;

            var meta = document.createElement("p");
            meta.textContent = "Hedef: " + programGoal + " | Haftada " + (daysPerWeek !== "" ? daysPerWeek : "-") + " Gün";

            var ul = document.createElement("ul");
            for (var i = 0; i < exercises.length; i++) {
                var ex = exercises[i];
                var exLi = document.createElement("li");
                exLi.textContent = ex.name + " (" + ex.muscle + ") - " + ex.sets + " Set x " + ex.reps + " Tekrar";
                ul.appendChild(exLi);
            }

            card.appendChild(title);
            card.appendChild(meta);
            card.appendChild(ul);
            programCardsContainer.appendChild(card);
        }

        exercises = [];
        renderExercises();
        programForm.reset();
    });
}

var trackerForm = document.getElementById("tracker-form");
var trackerTbody = document.getElementById("tracker-tbody");
var filterInput = document.getElementById("filter-input");

var logs = [];

function renderLogs() {
    if (!trackerTbody) {
        return;
    }

    var filterText = filterInput ? filterInput.value.trim().toLowerCase() : "";
    trackerTbody.innerHTML = "";

    for (var i = 0; i < logs.length; i++) {
        var logItem = logs[i];
        var matchesName = logItem.exercise.toLowerCase().indexOf(filterText) !== -1;
        var matchesNotes = logItem.notes.toLowerCase().indexOf(filterText) !== -1;

        if (filterText !== "" && !matchesName && !matchesNotes) {
            continue;
        }

        var tr = document.createElement("tr");

        var tdDate = document.createElement("td");
        tdDate.textContent = logItem.date;

        var tdExercise = document.createElement("td");
        tdExercise.textContent = logItem.exercise;

        var tdWeight = document.createElement("td");
        tdWeight.textContent = logItem.weight !== "" ? logItem.weight + " kg" : "-";

        var tdReps = document.createElement("td");
        tdReps.textContent = logItem.reps !== "" ? logItem.reps : "-";

        var tdNotes = document.createElement("td");
        tdNotes.textContent = logItem.notes !== "" ? logItem.notes : "-";

        var tdAction = document.createElement("td");
        var deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Sil";
        deleteBtn.setAttribute("data-index", i);

        deleteBtn.addEventListener("click", function () {
            var idx = parseInt(this.getAttribute("data-index"), 10);
            logs.splice(idx, 1);
            renderLogs();
        });

        tdAction.appendChild(deleteBtn);

        tr.appendChild(tdDate);
        tr.appendChild(tdExercise);
        tr.appendChild(tdWeight);
        tr.appendChild(tdReps);
        tr.appendChild(tdNotes);
        tr.appendChild(tdAction);

        trackerTbody.appendChild(tr);
    }
}

if (filterInput) {
    filterInput.addEventListener("input", function () {
        renderLogs();
    });
}

if (trackerForm) {
    trackerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var logDate = document.getElementById("log-date").value;
        var logExercise = document.getElementById("log-exercise").value.trim();
        var logWeight = document.getElementById("log-weight").value;
        var logReps = document.getElementById("log-reps").value;
        var logNotes = document.getElementById("log-notes").value.trim();

        if (logDate === "" || logExercise === "") {
            alert("Lütfen en az tarih ve egzersiz/aktivite adını gir.");
            return;
        }

        logs.push({
            date: logDate,
            exercise: logExercise,
            weight: logWeight,
            reps: logReps,
            notes: logNotes
        });

        renderLogs();
        trackerForm.reset();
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

    var detailCard = document.createElement("article");

    var titleEl = document.createElement("h3");
    titleEl.textContent = selected.title;

    var summaryEl = document.createElement("p");
    summaryEl.textContent = selected.summary;

    var listEl = document.createElement("ul");
    for (var i = 0; i < selected.items.length; i++) {
        var liEl = document.createElement("li");
        liEl.textContent = selected.items[i];
        listEl.appendChild(liEl);
    }

    var btnGroup = document.createElement("div");
    btnGroup.className = "detail-actions";

    var actionLink = document.createElement("a");
    actionLink.href = "builder.html?program=" + encodeURIComponent(selected.title);

    var actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.textContent = "Bu Rutine Göre Program Oluştur";
    actionLink.appendChild(actionBtn);

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Kapat";
    closeBtn.addEventListener("click", function () {
        programDetailBox.innerHTML = "";
    });

    btnGroup.appendChild(actionLink);
    btnGroup.appendChild(closeBtn);

    detailCard.appendChild(titleEl);
    detailCard.appendChild(summaryEl);
    detailCard.appendChild(listEl);
    detailCard.appendChild(btnGroup);

    programDetailBox.appendChild(detailCard);
}

if (inspectButtons.length > 0) {
    for (var i = 0; i < inspectButtons.length; i++) {
        inspectButtons[i].addEventListener("click", function () {
            var key = this.getAttribute("data-program");
            renderProgramDetail(key);
        });
    }
}

var navLinks = document.querySelectorAll("nav a");
var currentPage = window.location.pathname.split("/").pop();
if (currentPage === "") {
    currentPage = "index.html";
}

for (var n = 0; n < navLinks.length; n++) {
    var hrefVal = navLinks[n].getAttribute("href");
    if (hrefVal === currentPage) {
        navLinks[n].className = "active-link";
    }
}

var programNameInput = document.getElementById("program-name");
if (programNameInput && window.location.search.indexOf("program=") !== -1) {
    var params = new URLSearchParams(window.location.search);
    var presetProgram = params.get("program");
    if (presetProgram) {
        programNameInput.value = presetProgram;
    }
}