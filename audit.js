//frontend/js/audit.js
import { renderDashboard } from "../../modules/renderDashboard.mjs";
import { submitAudit } from "../../modules/auditURL.fromFRONTEND.mjs";

const desktopInput = document.querySelector("#desktopURL");
const mobileInput = document.querySelector("#mobileURL");

const forms = document.querySelectorAll(
    "#desktopForm, #mobileForm"
);

desktopInput.addEventListener('input',()=>{
    desktopInput.addEventListener("input", () => {
    mobileInput.value = desktopInput.value;
});
})
mobileInput.addEventListener('input',()=>{
    desktopInput.addEventListener("input", () => {
    desktopInput.value = mobileInput.value 
});
})


// Submit kedua form
forms.forEach(form => {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const input = form.querySelector('input[name="website"]');

        try {
            const result = await submitAudit(input.value);

            // Kirim hasil ke dashboard
            renderDashboard(result);

        } catch (error) {
            alert(error.message);
        }
    });
});
