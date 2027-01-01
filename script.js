let bookButton = document.getElementById("bookButton");

bookButton.addEventListener("click", function() {
    document.getElementById("services-section").scrollIntoView({
        behavior: "smooth"
    });
});
let navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let target = document.querySelector(link.getAttribute("href"));

        if(target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
let patientName = document.getElementById("patientName");
let age = document.getElementById("age");
let dob = document.getElementById("dob");
let email = document.getElementById("email");
let address = document.getElementById("address");

let disability = document.getElementById("disability");

let patientInputs = [
    patientName, age, dob, email, address
];
let disabilityInput = document.getElementById("disabilityDetails");

disability.addEventListener("change", function() {

    if(disability.value === "Yes") {

        disabilityInput.style.display = "block";

    }
    else {

        disabilityInput.style.display = "none";
        disabilityInput.value = "";

    }

});
let doctors = [
    {name: "Dr. Arun", specialization: "Cardiology", rating: 4.8},
    {name: "Dr. Priya", specialization: "Neurology", rating: 4.5},
    {name: "Dr. Kumar", specialization: "Dermatology", rating: 4.9},
    {name: "Dr. Meena", specialization: "Pediatrics", rating: 4.2},
    {name: "Dr. Ravi", specialization: "Orthopedics", rating: 4.6},
    {name: "Dr. Anu", specialization: "Ophthalmology", rating: 4.7},
    {name: "Dr. John", specialization: "Psychiatry", rating: 4.3},
    {name: "Dr. Sara", specialization: "Gynecology", rating: 4.8},
    {name: "Dr. David", specialization: "ENT", rating: 4.4},
    {name: "Dr. Raj", specialization: "General Medicine", rating: 4.6}
];

let specialization = document.getElementById("specialization");
let searchBtn = document.getElementById("searchBtn");
let rating = document.getElementById("rating");
let doctorResults = document.getElementById("doctorResults");

let filteredDoctors = [];
searchBtn.addEventListener("click", function() {

    let selected = specialization.value;

    if(selected === "") {
        alert("Please select a specialization");
        return;
    }
    rating.value = "";
    filteredDoctors = doctors.filter(function(d) {

        return d.specialization === selected;

    });

    displayDoctors();

});

rating.addEventListener("change", function() {

    if(rating.value === "low to high") {

        filteredDoctors.sort(function(a, b) {
            return a.rating - b.rating;
        });

    }

    else if(rating.value === "high to low") {

        filteredDoctors.sort(function(a, b) {
            return b.rating - a.rating;
        });

    }

    displayDoctors();

});


function displayDoctors() {

    doctorResults.innerHTML = "";

    if(filteredDoctors.length === 0) {

        doctorResults.textContent = "No doctors found";
        return;

    }

    filteredDoctors.forEach(function(d) {

        let div = document.createElement("div");

        div.innerHTML = `
            <h3>${d.name}</h3>
            <p>Specialization: ${d.specialization}</p>
            <p>Rating: ⭐ ${d.rating}</p>
            <button class="selectDoctor">Select Doctor</button>
        `;

        doctorResults.appendChild(div);

        div.querySelector(".selectDoctor").addEventListener("click", function() {

            alert(d.name + " selected successfully!");

            selectedDoctor = d.name;

        });

    });

}

let callType = document.getElementById("callType");
let residence = document.getElementById("residence");
let payment = document.getElementById("payment");
let callButton = document.getElementById("callButton");

let selectedDoctor = "";

callButton.addEventListener("click", function() {

    if(patientName.value.trim() === "" ||
       age.value === "" ||
       email.value.trim() === "" ||
       selectedDoctor === "" ||
       callType.value === "" ||
       residence.value === "" ||
       payment.value === "") {

        alert("Please fill all details and select a doctor");
        return;

    }

    if(Number(age.value) < 1 || Number(age.value) > 120) {
        alert("Enter a valid age");
        return;
    }

    if(!email.checkValidity()) {
        alert("Enter a valid email");
        return;
    }

    let callID = Math.floor(Math.random() * 90000) + 10000;

    alert(
        "Call booked successfully!\n" +
        "Doctor: " + selectedDoctor + "\n" +
        "Call ID: " + callID
    );

});
let prescriptionButton = document.getElementById("prescriptionButton");

prescriptionButton.addEventListener("click", function() {

    let prescription = document.getElementById("prescriptionText").value;

    if(prescription.trim() === "") {

        alert("Please enter prescription details");
        return;

    }

    let file = new Blob([prescription], {
        type: "text/plain"
    });

    let link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "MediSlot-Prescription.txt";

    link.click();

    URL.revokeObjectURL(link.href);

});
let feedback = document.getElementById("feedback");
let feedbackRating = document.getElementById("feedbackRating");
let submitFeedback = document.getElementById("submitFeedback");

submitFeedback.addEventListener("click", function() {

    if(feedback.value.trim() === "" || feedbackRating.value === "") {

        alert("Please provide feedback and rating");
        return;

    }

    alert("Thank you for your valuable feedback!");

    feedback.value = "";
    feedbackRating.value = "";

});

