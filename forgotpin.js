// =========================================
// SELECT ELEMENTS
// =========================================

const forgotPinForm =
    document.getElementById('forgotPinForm');

const emailInput =
    document.getElementById('email');

const otpSection =
    document.getElementById('otpSection');

const otpInput =
    document.getElementById('otpInput');

const newPinSection =
    document.getElementById('newPinSection');

const newPinInput =
    document.getElementById('newPin');

const toggleNewPin =
    document.getElementById('toggleNewPin');

const formErrorSummary =
    document.getElementById('formErrorSummary');

const mainActionBtn =
    document.getElementById('mainActionBtn');


// =========================================
// FLOW STATES
// =========================================

let currentStep = "sendOtp";


// =========================================
// ALLOW ONLY DIGITS
// =========================================

function allowOnlyDigits(e) {

    e.target.value =
        e.target.value.replace(/\D/g, '');
}


// =========================================
// APPLY DIGIT VALIDATION
// =========================================

otpInput.addEventListener(
    'input',
    allowOnlyDigits
);

newPinInput.addEventListener(
    'input',
    allowOnlyDigits
);


// =========================================
// TOGGLE PIN VISIBILITY
// =========================================

toggleNewPin.addEventListener(
    'click',
    function () {

        const isPassword =
            newPinInput.type === 'password';

        newPinInput.type =
            isPassword
                ? 'text'
                : 'password';

        this.textContent =
            isPassword
                ? 'visibility_off'
                : 'visibility';
    }
);


// =========================================
// SHOW ERROR
// =========================================

function showError(message) {

    formErrorSummary.innerHTML =
        message;

    formErrorSummary.classList.add(
        'show'
    );
}


// =========================================
// RESET ERROR
// =========================================

function resetError() {

    formErrorSummary.classList.remove(
        'show'
    );

    formErrorSummary.innerHTML = "";
}


// =========================================
// MAIN BUTTON CLICK
// =========================================

mainActionBtn.addEventListener(
    'click',
    function () {

        resetError();


        // =========================================
        // STEP 1 → SEND OTP
        // =========================================

        if (currentStep === "sendOtp") {

            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !emailRegex.test(
                    emailInput.value
                )
            ) {

                showError(
                    "Please enter valid email."
                );

                return;
            }


            // Loading State
            mainActionBtn.classList.add(
                'loading'
            );

            mainActionBtn.innerHTML = `

                Sending OTP...

            `;


            // Fake Delay
            setTimeout(() => {

                // Show OTP Section
                otpSection.style.display =
                    "block";

                // Lock Email
                emailInput.readOnly =
                    true;

                emailInput.style.opacity =
                    "0.7";

                // Update Button
                mainActionBtn.classList.remove(
                    'loading'
                );

                mainActionBtn.innerHTML = `

                    Verify OTP

                    <span class="material-symbols-outlined">
                        verified
                    </span>

                `;

                // Update State
                currentStep =
                    "verifyOtp";

            }, 1200);
        }


        // =========================================
        // STEP 2 → VERIFY OTP
        // =========================================

        else if (
            currentStep === "verifyOtp"
        ) {

            if (
                otpInput.value.length !== 6
            ) {

                showError(
                    "Please enter valid 6 digit OTP."
                );

                return;
            }


            // Loading
            mainActionBtn.classList.add(
                'loading'
            );

            mainActionBtn.innerHTML = `

                Verifying OTP...

            `;


            // Fake Delay
            setTimeout(() => {

                // Lock OTP
                otpInput.readOnly =
                    true;

                otpInput.classList.add(
                    'otp-success'
                );

                // Show New PIN Section
                newPinSection.style.display =
                    "block";

                // Update Button
                mainActionBtn.classList.remove(
                    'loading'
                );

                mainActionBtn.innerHTML = `

                    Set New PIN

                    <span class="material-symbols-outlined">
                        lock_reset
                    </span>

                `;

                // Update State
                currentStep =
                    "setPin";

            }, 1200);
        }


        // =========================================
        // STEP 3 → SET NEW PIN
        // =========================================

        else if (
            currentStep === "setPin"
        ) {

            if (
                newPinInput.value.length !== 6
            ) {

                showError(
                    "PIN must be exactly 6 digits."
                );

                return;
            }


            // Loading
            mainActionBtn.classList.add(
                'loading'
            );

            mainActionBtn.innerHTML = `

                Updating PIN...

            `;


            // Fake Delay
            setTimeout(() => {

                // Success State
                mainActionBtn.classList.remove(
                    'loading'
                );

                mainActionBtn.classList.add(
                    'success'
                );

                mainActionBtn.innerHTML = `

                    PIN Updated Successfully

                    <span class="material-symbols-outlined">
                        check_circle
                    </span>

                `;


                // Redirect
                setTimeout(() => {

                    window.location.href =
                        "/login.html";

                }, 1800);

            }, 1500);
        }
    }
);