var programForm = document.getElementById("program-form");
var addExerciseBtn = document.getElementById("add-exercise-btn");
var exercisePreviewList = document.getElementById("exercise-preview-list");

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

        var li = document.createElement("li");
        li.textContent = exerciseName + " (" + targetMuscle + ") - " + setCount + " Set x " + repCount + " Tekrar";
        exercisePreviewList.appendChild(li);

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

        alert("Program taslağı hazırlandı: " + programName + " (Hedef: " + programGoal + ", Gün: " + daysPerWeek + ")");
    });
}

var trackerForm = document.getElementById("tracker-form");
var trackerTbody = document.getElementById("tracker-tbody");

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

        var tr = document.createElement("tr");

        var tdDate = document.createElement("td");
        tdDate.textContent = logDate;

        var tdExercise = document.createElement("td");
        tdExercise.textContent = logExercise;

        var tdWeight = document.createElement("td");
        tdWeight.textContent = logWeight !== "" ? logWeight + " kg" : "-";

        var tdReps = document.createElement("td");
        tdReps.textContent = logReps !== "" ? logReps : "-";

        var tdNotes = document.createElement("td");
        tdNotes.textContent = logNotes !== "" ? logNotes : "-";

        tr.appendChild(tdDate);
        tr.appendChild(tdExercise);
        tr.appendChild(tdWeight);
        tr.appendChild(tdReps);
        tr.appendChild(tdNotes);

        trackerTbody.appendChild(tr);

        trackerForm.reset();
    });
}