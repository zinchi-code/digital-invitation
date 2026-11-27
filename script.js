// Store her selected experience.

let selectedExperience = "";


// Scroll to the opening question.

function goToQuestion() {

document.getElementById("question")
.scrollIntoView({
behavior: "smooth"
});

}


// YES reveals the two experiences.

function goToExperiences() {

const experiences =
document.getElementById("experiences");

experiences.classList.remove("hidden");

experiences.scrollIntoView({
behavior: "smooth"
});

}


// Save her chosen experience
// and reveal the date picker.

function chooseExperience(experience) {

selectedExperience = experience;

document.getElementById("selectedVenue")
.textContent =
"YOUR PICK: " + selectedExperience;

const calendar =
document.getElementById("calendar");

calendar.classList.remove("hidden");

calendar.scrollIntoView({
behavior: "smooth"
});

}


// Check the selected date and
// create a message she can send.

function confirmDate() {

const dateInput =
document.getElementById("outingDate");

const selectedDate = dateInput.value;

if (!selectedDate) {

alert("Chomi, you forgot to pick a date! 😂");

return;

}

if (!selectedExperience) {

alert("Choose your experience first!");

return;

}

const date = new Date(
selectedDate + "T12:00:00"
);

const formattedDate = date.toLocaleDateString(
"en-ZA",
{
weekday: "long",
day: "numeric",
month: "long",
year: "numeric"
}
);

const message =
"Okay, so here's my little plan! 😂\n\n" +
"Experience: " + selectedExperience + "\n" +
"Proposed date: " + formattedDate + "\n\n" +
"Let me know if this date works for you! ❤️";

document.getElementById("dateText").value =
message;

document.getElementById("dateMessage")
.classList.remove("hidden");

document.getElementById("dateMessage")
.scrollIntoView({
behavior: "smooth",
block: "center"
});

}


// Copy the proposed date message.

async function copyDateMessage() {

const message =
document.getElementById("dateText");

const status =
document.getElementById("copyStatus");

try {

await navigator.clipboard.writeText(
message.value
);

status.textContent =
"Copied! Now send it to me. ❤️";

} catch (error) {

message.select();

status.textContent =
"Select and copy the message above, then send it to me. ❤️";

}

}


// Reveal the final closing message.

function showClosing() {

const closing =
document.getElementById("closing");

closing.classList.remove("hidden");

closing.scrollIntoView({
behavior: "smooth"
});

}