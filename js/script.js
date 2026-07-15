// ======================================
// Loan Website JavaScript
// ======================================

// ------------------------------
// EMI Calculator Function
// ------------------------------
function calculateEMI(amount, annualRate, years) {

    let monthlyRate = annualRate / 12 / 100;
    let months = years * 12;

    if (monthlyRate === 0) {
        let emi = amount / months;
        return {
            emi: emi.toFixed(2),
            interest: 0,
            total: amount.toFixed(2)
        };
    }

    let emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

    let total = emi * months;
    let interest = total - amount;

    return {
        emi: emi.toFixed(2),
        interest: interest.toFixed(2),
        total: total.toFixed(2)
    };
}

// ------------------------------
// Home Loan Calculator
// ------------------------------
function calculateHomeLoan() {

    let amount = parseFloat(document.getElementById("homeAmount").value);
    let rate = parseFloat(document.getElementById("homeRate").value);
    let years = parseFloat(document.getElementById("homeYears").value);

    if (isNaN(amount) || isNaN(rate) || isNaN(years)) {
        alert("Please fill all Home Loan fields.");
        return;
    }

    let result = calculateEMI(amount, rate, years);

    document.getElementById("homeResult").innerHTML = `
        <h3>Loan Summary</h3>
        <p><strong>Monthly EMI:</strong> ₹${Number(result.emi).toLocaleString()}</p>
        <p><strong>Total Interest:</strong> ₹${Number(result.interest).toLocaleString()}</p>
        <p><strong>Total Payment:</strong> ₹${Number(result.total).toLocaleString()}</p>
    `;
}

// ------------------------------
// Personal Loan Calculator
// ------------------------------
function calculatePersonalLoan() {

    let amount = parseFloat(document.getElementById("personalAmount").value);
    let rate = parseFloat(document.getElementById("personalRate").value);
    let years = parseFloat(document.getElementById("personalYears").value);

    if (isNaN(amount) || isNaN(rate) || isNaN(years)) {
        alert("Please fill all Personal Loan fields.");
        return;
    }

    let result = calculateEMI(amount, rate, years);

    document.getElementById("personalResult").innerHTML = `
        <h3>Loan Summary</h3>
        <p><strong>Monthly EMI:</strong> ₹${Number(result.emi).toLocaleString()}</p>
        <p><strong>Total Interest:</strong> ₹${Number(result.interest).toLocaleString()}</p>
        <p><strong>Total Payment:</strong> ₹${Number(result.total).toLocaleString()}</p>
    `;
}

// ------------------------------
// Contact Form
// ------------------------------
function sendMessage(event) {

    if (event) {
        event.preventDefault();
    }

    let name = document.getElementById("name").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    alert("Thank you, " + name + "! Your message has been sent successfully.");

    document.querySelector("form").reset();

    return false;
}

// ------------------------------
// Mobile Menu
// ------------------------------
function toggleMenu() {

    let menu = document.getElementById("navMenu");

    if (menu) {
        menu.classList.toggle("show");
    }

}

// ------------------------------
// Smooth Scroll
// ------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        let target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// ------------------------------
// Scroll To Top Button
// ------------------------------
window.onscroll = function () {

    let btn = document.getElementById("topBtn");

    if (!btn) return;

    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }

};

function topFunction() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ------------------------------
// Current Year in Footer
// ------------------------------
let year = document.getElementById("year");

if (year) {
    year.innerHTML = new Date().getFullYear();
}

console.log("Loan Finance Website Loaded Successfully.");