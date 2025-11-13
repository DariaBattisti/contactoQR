// Referencias a elementos del DOM
const form = document.getElementById("contactForm");
const qrSection = document.getElementById("qrSection");
const qrContainer = document.getElementById("qrcode");

// Envio del formulario
form.addEventListener("submit", function (event) {
    // Evita que el formulario recargue la pagina
    event.preventDefault();

    // Leer los valores de los campos
    const nameInput = document.getElementById("nombre");
    const mobileInput = document.getElementById("movil");
    const homePhoneInput = document.getElementById("casa");
    const workPhoneInput = document.getElementById("trabajo");
    const emailInput = document.getElementById("email");
    const addressInput = document.getElementById("direccion");
    const companyInput = document.getElementById("empresa");
    const websiteInput = document.getElementById("website");
    const notesInput = document.getElementById("notas");

    const fullName = nameInput.value.trim();
    const mobilePhone = mobileInput.value.trim();
    const homePhone = homePhoneInput.value.trim();
    const workPhone = workPhoneInput.value.trim();
    const emailValue = emailInput.value.trim();
    const addressValue = addressInput.value.trim();
    const companyValue = companyInput.value.trim();
    const websiteValue = websiteInput.value.trim();
    const notesValue = notesInput.value.trim();

    // Construir el texto vCard (formato de contacto)
    let vcard = "BEGIN:VCARD\n";
    vcard += "VERSION:3.0\n";

    // Nombre completo
    vcard += "FN:" + fullName + "\n";

    // Telefono movil (y WhatsApp)
    vcard += "TEL;TYPE=CELL:" + mobilePhone + "\n";
    vcard += "TEL;TYPE=WHATSAPP:" + mobilePhone + "\n";

    // Telefono de casa 
    if (homePhone) {
        vcard += "TEL;TYPE=HOME:" + homePhone + "\n";
    }

    // Telefono de trabajo 
    if (workPhone) {
        vcard += "TEL;TYPE=WORK:" + workPhone + "\n";
    }

    // Correo electronico 
    if (emailValue) {
        vcard += "EMAIL:" + emailValue + "\n";
    }

    // Direccion (todo en el campo de calle)
    if (addressValue) {
        vcard += "ADR;TYPE=HOME:;;" + addressValue + ";;;;\n";
    }

    // Empresa 
    if (companyValue) {
        vcard += "ORG:" + companyValue + "\n";
    }

    // Sitio web 
    if (websiteValue) {
        vcard += "URL:" + websiteValue + "\n";
    }

    // Notas adicionales
    if (notesValue) {
        vcard += "NOTE:" + notesValue + "\n";
    }

    vcard += "END:VCARD";

    // Limpiar cualquier QR previo
    qrContainer.innerHTML = "";

    // Generar el codigo QR usando la libreria QRCode.js
    new QRCode(qrContainer, {
        text: vcard,
        width: 300,
        height: 300,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H // Alta corrección de errores
    });

    // Mostrar la seccion del QR
    qrSection.classList.add("show");

    // Desplazarse a la seccion del QR
    qrSection.scrollIntoView({ behavior: "smooth" });

});


