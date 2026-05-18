// =========================================
// Select Elements
// =========================================

const signupForm = document.getElementById('signupForm');

const mobileInput = document.getElementById('mobileNumber');

const pinCodeInput = document.getElementById('pinCode');

const pinInput = document.getElementById('pin');

const togglePin = document.getElementById('togglePin');

const formErrorSummary = document.getElementById('formErrorSummary');


// =========================================
// 1. PIN Visibility Toggle
// =========================================

if (togglePin && pinInput) {

    togglePin.addEventListener('click', function () {

        const isPassword =
            pinInput.getAttribute('type') === 'password';

        pinInput.setAttribute(
            'type',
            isPassword ? 'text' : 'password'
        );

        this.textContent =
            isPassword
                ? 'visibility_off'
                : 'visibility';

    });

}


// =========================================
// 2. Allow Only Numbers
// =========================================

function allowOnlyDigits(e) {

    e.target.value =
        e.target.value.replace(/\D/g, '');

}

if (mobileInput) {
    mobileInput.addEventListener(
        'input',
        allowOnlyDigits
    );
}

if (pinCodeInput) {
    pinCodeInput.addEventListener(
        'input',
        allowOnlyDigits
    );
}

if (pinInput) {
    pinInput.addEventListener(
        'input',
        allowOnlyDigits
    );
}


// =========================================
// 3. Form Submit
// =========================================

if (signupForm) {

    signupForm.addEventListener(
        'submit',

        async function (e) {

            // STOP NORMAL FORM SUBMIT
            e.preventDefault();

            let errorMessages = [];

            // =========================================
            // RESET ERRORS
            // =========================================

            if (formErrorSummary) {

                formErrorSummary.classList.remove('show');

                formErrorSummary.innerHTML = "";

            }

            document
                .querySelectorAll('input')
                .forEach(el => {
                    el.classList.remove('input-error');
                });


            // =========================================
            // VALIDATIONS
            // =========================================

            // MOBILE NUMBER

            if (mobileInput.value.length !== 10) {

                errorMessages.push(
                    "• Mobile number must be exactly 10 digits."
                );

                mobileInput.classList.add('input-error');

            }

            // PIN CODE

            if (pinCodeInput.value.length !== 6) {

                errorMessages.push(
                    "• PIN code must be exactly 6 digits."
                );

                pinCodeInput.classList.add('input-error');

            }

            // SECURITY PIN

            if (pinInput.value.length !== 6) {

                errorMessages.push(
                    "• Security PIN must be exactly 6 digits."
                );

                pinInput.classList.add('input-error');

            }


            // =========================================
            // SHOW VALIDATION ERRORS
            // =========================================

            if (errorMessages.length > 0) {

                formErrorSummary.innerHTML =
                    errorMessages.join('<br>');

                formErrorSummary.classList.add('show');

                return;

            }


            // =========================================
            // CREATE FORM DATA
            // =========================================

            const formData = {

                fullName: document
                    .getElementById('fullName')
                    .value,

                mobileNumber: document
                    .getElementById('mobileNumber')
                    .value,

                DOB: document
                    .getElementById('DOB')
                    .value,

                pinCode: document
                    .getElementById('pinCode')
                    .value,

                city: document
                    .getElementById('city')
                    .value,

                email: document
                    .getElementById('email')
                    .value,

                pin: document
                    .getElementById('pin')
                    .value

            };


            try {

                // =========================================
                // API CALL
                // =========================================

                const response = await fetch(

                    "https://apidata-production-9300.up.railway.app/signup",

                    {

                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(formData)

                    }

                );


                // =========================================
                // RESPONSE
                // =========================================

                const result = await response.json();

                console.log(result);


                // =========================================
                // SUCCESS
                // =========================================

                if (response.ok) {

                    

                    signupForm.reset();

                    // NAVIGATE TO LOGIN
                    window.location.href = "/login.html";

                }

                // =========================================
                // BACKEND ERROR
                // =========================================

                else {

                    formErrorSummary.innerHTML =

                        result.detail
                        ||
                        result.message
                        ||
                        "Signup Failed";

                    formErrorSummary.classList.add('show');

                }

            }


            // =========================================
            // NETWORK ERROR
            // =========================================

            catch (error) {

                console.log(error);

                formErrorSummary.innerHTML =
                    "Server Error. Please try again.";

                formErrorSummary.classList.add('show');

            }

        }

    );

}