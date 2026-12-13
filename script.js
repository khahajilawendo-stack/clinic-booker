const form = document.getElementById("bookingForm");
const list = document.getElementById("appointmentList");
const searchBox = document.getElementById("search");
const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().split("T")[0];
    try {
        const parsedAppointments = JSON.parse(storedAppointments);
        if (Array.isArray(parsedAppointments)) {
            appointments = parsedAppointments;
        }
    } catch {
        localStorage.removeItem("appointments");
    }

function save(){
    localStorage.setItem("appointments", JSON.stringify(appointments));
}

function render() {
    const text = searchBox.value.toLowerCase();
    const shown = appointments
    .filter(a =>
        a.name.toLowerCase().includes(text) || a.date.includes(text)
    )
    .sort((a, b) => a.date.localCompare(b.date));

    list.innerHTML = "";

    if (shown.length === 0) {
        const empty = document.createElement("li");
        empty.textContent = "No appointments found.";
        list.appendChild(empty);
        return;
    }

    shown.forEach(a => {
        const li = document.createElement("li");
        if (a.seen) li.classList.add("seen");

        const info = document.createElement("div");
        info.innerHTML = "<strong></strong><br><span></span><br><span></span>";
        info.querySelector("strong").textContent = a.name + " (" + a.phone + ")";
        info.querySelectorAll("span")[0].textContent = "Date: " + a.date;
        info.querySelectorAll("span")[1].textContent = "Reason: " + a.reason;

        const seenBtn = document.createElement("button");
        seenBtn.textContent = a.seen ? "seen" : "Mark as seen";
        seenBtn.className = "small";
        seenBtn.onclick = () => {
            a.seen = !a.seen;
            save();
            render();
        };

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "small danger";
        delBtn.onclick = () => {
            appointments = appointments.filter(x => x.id !== a.id);
            save();
            render();
        };

        li.append(info, seenBtn, delBtn);
        list.appendChild(li);
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.replace(/\s/g,"");

    if (name.length < 3) {
        alert("Please enter a full name.");
        return;
    }

    if (!/^(07|01)\d{8}$/.test(phone) && !/^\+254(7|1)\d{8}$/.test(phone)){
        alert("Enter a valid phone number, e.g. 0712345678.");
        return;
    }

    appointments.push({
        id: Date.now(),
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        date: document.getElementById("date").value,
        reason: document.getElementById("reason").value.trim(),
        seen: false
    });

    save();
    render();
    form.reset();
    alert("Appointment booked!");
});

searchBox.addEventListener("input", render);

render();