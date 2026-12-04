
// ==========================================
// TARJETA DIGITAL - DRA. KARINA
// CONSULTORIO 510
// Funciones interactivas
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // CONFIGURACIÓN GENERAL

    const config = {
        nombre: "Dra. Karina Hernández Ayala",
        especialidad: "Medicina Interna",
        whatsapp: "525514874132",
        telefono: "",
        correo: "",
        url: "https://consultorio510.github.io/dra-karina/"
    };

    const mensajeCompartir =
        `Te comparto la tarjeta digital de la ${config.nombre}, ` +
        `especialista en ${config.especialidad}, ` +
        `Hospital Médica Sur, Consultorio 510.`;

    // ======================================
    // COMPARTIR TARJETA DIGITAL
    // ======================================

    const shareButton = document.getElementById("shareButton");

    shareButton.addEventListener("click", async () => {

        if (navigator.share) {

            try {

                await navigator.share({
                    title: config.nombre,
                    text: mensajeCompartir,
                    url: config.url
                });

            } catch (error) {

                if (error.name !== "AbortError") {
                    await copiarEnlace();
                }

            }

        } else {

            await copiarEnlace();

        }

    });

    // ======================================
    // COMPARTIR POR WHATSAPP
    // ======================================

    const shareWhatsApp =
        document.getElementById("shareWhatsApp");

    shareWhatsApp.addEventListener("click", () => {

        const mensaje =
            mensajeCompartir + "\n\n" + config.url;

        const enlace =
            "https://wa.me/?text=" +
            encodeURIComponent(mensaje);

        window.open(enlace, "_blank", "noopener,noreferrer");

    });

    // ======================================
    // LLAMAR AL CONSULTORIO
    // ======================================

    const callButton =
        document.getElementById("callButton");

    callButton.addEventListener("click", () => {

        if (config.telefono) {

            window.location.href =
                "tel:" + config.telefono;

        } else {

            alert(
                "Por el momento, contáctanos por WhatsApp."
            );

        }

    });

    // ======================================
    // CORREO ELECTRÓNICO
    // ======================================

    const emailButton =
        document.getElementById("emailButton");

    emailButton.addEventListener("click", () => {

        if (config.correo) {

            window.location.href =
                "mailto:" + config.correo +
                "?subject=" +
                encodeURIComponent(
                    "Información de consulta médica"
                );

        } else {

            alert(
                "Por el momento, contáctanos por WhatsApp."
            );

        }

    });

    // ======================================
    // ABRIR Y CERRAR PASE QR
    // ======================================

    const qrButton =
        document.getElementById("qrButton");

    const qrModal =
        document.getElementById("qrModal");

    const closeQR =
        document.getElementById("closeQR");

    qrButton.addEventListener("click", () => {

        qrModal.showModal();

    });

    closeQR.addEventListener("click", () => {

        qrModal.close();

    });

    // Cerrar al pulsar fuera de la ventana

    qrModal.addEventListener("click", (event) => {

        if (event.target === qrModal) {

            const rect = qrModal.getBoundingClientRect();

            if (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            ) {
                qrModal.close();
            }

        }

    });

    // ======================================
    // COPIAR ENLACE
    // ======================================

    async function copiarEnlace() {

        try {

            await navigator.clipboard.writeText(config.url);

            mostrarAviso("¡Enlace copiado!");

        } catch (error) {

            window.prompt(
                "Copia el enlace de la tarjeta digital:",
                config.url
            );

        }

    }

    document
        .getElementById("copyLink")
        .addEventListener("click", copiarEnlace);

    // ======================================
    // NOTIFICACIÓN VISUAL
    // ======================================

    function mostrarAviso(mensaje) {

        const anterior =
            document.getElementById("toast");

        if (anterior) {
            anterior.remove();
        }

        const aviso = document.createElement("div");

        aviso.id = "toast";
        aviso.textContent = mensaje;
        aviso.setAttribute("role", "status");

        Object.assign(aviso.style, {
            position: "fixed",
            bottom: "30px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#f4c6d7",
            color: "#21151c",
            padding: "14px 24px",
            borderRadius: "16px",
            fontWeight: "600",
            fontSize: "14px",
            boxShadow: "0 5px 25px rgba(244,198,215,0.3)",
            zIndex: "9999",
            textAlign: "center",
            maxWidth: "90%"
        });

        const contenedor = qrModal.open
            ? qrModal
            : document.body;

        contenedor.appendChild(aviso);

        setTimeout(() => {

            aviso.remove();

        }, 3000);

    }

});
