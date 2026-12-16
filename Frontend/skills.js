
var knownSkills = document.getElementById("knownSkills");
var wantedSkills = document.getElementById("wantedSkills");
var selectedCount = document.getElementById("selectedCount");
var findMatchesBtn = document.getElementById("findMatchesBtn");

// Update selected skills count
function updateCount() {
    var knownCount = knownSkills.querySelectorAll(".skill-chip.active").length;

    var wantedCount = wantedSkills.querySelectorAll(".skill-chip.active").length;

    var total = knownCount + wantedCount;

    selectedCount.textContent =
        total + (total === 1 ? " skill selected." : " skills selected.");
}

// Select and unselect skills
document.addEventListener("click", function(event) {

    var chip = event.target.closest(".skill-chip");

    if (chip) {
        chip.classList.toggle("active");
        updateCount();
    }

    // Add another skill
    var addButton = event.target.closest(".add-skill-btn");

    if (addButton) {

        var targetId = addButton.getAttribute("data-target");

        var targetList = document.getElementById(targetId);

        var message;

        if (targetId === "knownSkills") {
            message = "Enter a skill you know:";
        } else {
            message = "Enter a topic you want to discuss:";
        }

        var value = prompt(message);

        if (value === null || value.trim() === "") {
            return;
        }

        var newName = value.trim();

        // Check duplicate skills
        var existingItems = targetList.querySelectorAll(".skill-chip");

        for (var i = 0; i < existingItems.length; i++) {

            if (
                existingItems[i].getAttribute("data-skill").toLowerCase() ===
                newName.toLowerCase()
            ) {
                alert("This skill already exists!");
                return;
            }
        }

        // Create new skill button
        var newChip = document.createElement("button");

        newChip.type = "button";
        newChip.className = "skill-chip";
        newChip.setAttribute("data-skill", newName);
        newChip.textContent = newName;

        targetList.appendChild(newChip);
    }

});

// Find matches button
findMatchesBtn.addEventListener("click", function() {

    var knownButtons = knownSkills.querySelectorAll(".skill-chip.active");

    var wantedButtons = wantedSkills.querySelectorAll(".skill-chip.active");

    var skillsIKnow = [];

    var skillsIWantToDiscuss = [];

    // Get selected known skills
    for (var i = 0; i < knownButtons.length; i++) {
        skillsIKnow.push(
            knownButtons[i].getAttribute("data-skill")
        );
    }

    // Get selected discussion topics
    for (var j = 0; j < wantedButtons.length; j++) {
        skillsIWantToDiscuss.push(
            wantedButtons[j].getAttribute("data-skill")
        );
    }

    // Validation
    if (skillsIKnow.length === 0) {
        alert("Please select at least one skill you know.");
        return;
    }

    if (skillsIWantToDiscuss.length === 0) {
        alert("Please select at least one topic you want to discuss.");
        return;
    }

    // Save profile
    var profile = {
        skillsIKnow: skillsIKnow,
        skillsIWantToDiscuss: skillsIWantToDiscuss
    };

    localStorage.setItem(
        "skillSwapProfile",
        JSON.stringify(profile)
    );

    console.log("SkillSwap Profile:", profile);

    alert("Your skill profile has been saved!");

});

updateCount();
