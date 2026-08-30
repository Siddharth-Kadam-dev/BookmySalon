/* =====================================================
   BOOKING DATA
===================================================== */

let booking = {

    name: "",
    phone: "",
    email: "",

    salon: "",

    service: "",
    price: 0,
    duration: 0,

    staff: "",

    date: "",

    time: ""

};


/* =====================================================
   CURRENT STEP
===================================================== */

let currentStep = 0;

const steps = document.querySelectorAll(".step");
const progressSteps = document.querySelectorAll(".progress-step");


/* =====================================================
   SHOW STEP
===================================================== */

function showStep(step) {

    steps.forEach((item, index) => {

        item.classList.remove("active");

        if (index === step) {

            item.classList.add("active");

        }

    });


    progressSteps.forEach((item, index) => {

        item.classList.remove("active");

        if (index <= step) {

            item.classList.add("active");

        }

    });

}


/* =====================================================
   NEXT STEP
===================================================== */

function nextStep() {

    /* STEP 1 VALIDATION */

    if (currentStep === 0) {

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();


        if (name === "" || phone === "" || email === "") {

            alert("Please fill all your information.");

            return;

        }


        booking.name = name;
        booking.phone = phone;
        booking.email = email;

    }


    /* STEP 2 */

    // if (currentStep === 1 && booking.salon === "") {

    //     alert("Please select a salon.");

    //     return;

    // }


    /* STEP 3 */

    if (currentStep === 2 && booking.service === "") {

        alert("Please select a service.");

        return;

    }


    /* STEP 4 */

    if (currentStep === 3 && booking.staff === "") {

        alert("Please select a professional.");

        return;

    }


    /* STEP 5 */

    if (currentStep === 4 && booking.date === "") {

        alert("Please select a date.");

        return;

    }


    /* STEP 6 */

    if (currentStep === 5 && booking.time === "") {

        alert("Please select a time slot.");

        return;

    }


    if (currentStep < steps.length - 1) {

        currentStep++;

        updateSummary();

        showStep(currentStep);

    }

}


/* =====================================================
   PREVIOUS STEP
===================================================== */

function previousStep() {

    if (currentStep > 0) {

        currentStep--;

        showStep(currentStep);

    }

}


/* =====================================================
   SELECT SALON
===================================================== */

// function selectSalon(element, salonName) {

//     document.querySelectorAll(".salon-card").forEach(card => {

//         card.classList.remove("selected");

//     });


//     element.classList.add("selected");

//     booking.salon = salonName;

//     updateSummary();

// }


/* =====================================================
   SELECT SERVICE
===================================================== */

function selectService(element, serviceName, price, duration) {

    document.querySelectorAll(".service-card").forEach(card => {

        card.classList.remove("selected");

    });


    element.classList.add("selected");


    booking.service = serviceName;
    booking.price = price;
    booking.duration = duration;


    updateSummary();

}


/* =====================================================
   SELECT STAFF
===================================================== */

function selectStaff(element, staffName) {

    document.querySelectorAll(".staff-card").forEach(card => {

        card.classList.remove("selected");

    });


    element.classList.add("selected");

    booking.staff = staffName;

    updateSummary();

}


/* =====================================================
   SELECT DATE
===================================================== */

function selectDate(date) {

    booking.date = date;

    updateSummary();

}


/* =====================================================
   SELECT TIME
===================================================== */

function selectTime(element, time) {

    document.querySelectorAll(".time-grid button").forEach(button => {

        button.classList.remove("selected");

    });


    element.classList.add("selected");

    booking.time = time;

    updateSummary();

}


/* =====================================================
   UPDATE SUMMARY
===================================================== */

function updateSummary() {

    document.getElementById("sideService").textContent =
        booking.service || "Not selected";


    document.getElementById("sideStaff").textContent =
        booking.staff || "Not selected";


    document.getElementById("sideDate").textContent =
        booking.date || "Not selected";


    document.getElementById("sideTime").textContent =
        booking.time || "Not selected";


    document.getElementById("sidePrice").textContent =
        "₹" + booking.price;


    /* FINAL SUMMARY */

    document.getElementById("summaryName").textContent =
        booking.name || "—";


    document.getElementById("summaryPhone").textContent =
        booking.phone || "—";


    document.getElementById("summarySalon").textContent =
        booking.salon || "—";


    document.getElementById("summaryService").textContent =
        booking.service || "—";


    document.getElementById("summaryStaff").textContent =
        booking.staff || "—";


    document.getElementById("summaryDate").textContent =
        booking.date || "—";


    document.getElementById("summaryTime").textContent =
        booking.time || "—";


    document.getElementById("summaryPrice").textContent =
        "₹" + booking.price;

}


/* =====================================================
   CONFIRM BOOKING
===================================================== */
function confirmBooking() {

    // Generate booking ID
    const bookingNumber =
        Math.floor(10000 + Math.random() * 90000);

    document.getElementById("bookingId").textContent =
        "#Salon" + bookingNumber;

    // Go to success page
    currentStep = 6;

    showStep(currentStep);

}