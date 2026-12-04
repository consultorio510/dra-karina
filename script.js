
// ==========================================
// TARJETA DIGITAL - DRA. KARINA
// CONSULTORIO 510 - MÉDICA SUR
// Versión 1.0
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // DATOS OFICIALES
    // ======================================

    const config = {

        nombre: "Dra. Karina Hernández Ayala",

        especialidad: "Medicina Interna",

        telefono: "+525514874132",

        whatsapp: "525514874132",

        correo: "consultorio510medicasur@gmail.com",

        facebook: "https://www.facebook.com/dra.kari.hdez.ayala",

        instagram: "https://www.instagram.com/dra.kari.hdez.ayala/",

        ubicacion: "Hospital Médica Sur, Torre I, piso 5, Consultorio 510",

        maps: "https://maps.app.goo.gl/o1kyc52EjybwmdSa8",

        url: "https://consultorio510.github.io/dra-karina/"

    };


    // ======================================
    // MENSAJE PARA COMPARTIR
    // ======================================

    const mensajeCompartir =
        `Te comparto la tarjeta digital de la ${config.nombre}, ` +
        `especialista en ${config.especialidad}.\n\n` +
        `📍 ${config.ubicacion}\n` +
        `📱 Citas e informes: 55 1487 4132`;


    // ======================================
    // ELEMENTOS DE LA TARJETA
    // ======================================

    const shareButton =
        document.getElementById("shareButton");

    const shareWhatsApp =
        document.getElementById("shareWhatsApp");

    const qrButton =
        document.getElementById("qrButton");

    const qrModal =
        document.getElementById("qrModal");

    const closeQR =
        document.getElementById("closeQR");

    const copyLink =
        document.getElementById("copyLink");


    // ======================================
    // COMPARTIR TARJETA DIGITAL
    // ======================================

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

    shareWhatsApp.addEventListener("click", () => {

        const mensaje =
            mensajeCompartir +
            "\n\n" +
            "Consulta su tarjeta digital aquí:\n" +
            config.url;

        const enlace =
            "https://wa.me/?text=" +
            encodeURIComponent(mensaje);

        window.open(
            enlace,
            "_blank",
            "noopener,noreferrer"
        );

    });


    // ======================================
    // ABRIR PASE QR
    // ======================================

    qrButton.addEventListener("click", () => {

        if (!qrModal.open) {

            qrModal.showModal();

        }

    });


    // ======================================
    // CERRAR PASE QR
    // ======================================

    closeQR.addEventListener("click", () => {

        qrModal.close();

    });


    // Cerrar al pulsar fuera de la ventana

    qrModal.addEventListener("click", (event) => {

        if (event.target === qrModal) {

            const rect =
                qrModal.getBoundingClientRect();

            const fueraDeVentana =

                event.clientX < rect.left ||

                event.clientX > rect.right ||

                event.clientY < rect.top ||

                event.clientY > rect.bottom;

            if (fueraDeVentana) {

                qrModal.close();

            }

        }

    });


    // ======================================
    // COPIAR ENLACE
    // ======================================

    async function copiarEnlace() {

        try {

            await navigator.clipboard.writeText(
                config.url
            );

            mostrarAviso("¡Enlace copiado!");

        } catch (error) {

            window.prompt(
                "Copia el enlace de la tarjeta digital:",
                config.url
            );

        }

    }


    copyLink.addEventListener(
        "click",
        copiarEnlace
    );


    // ======================================
    // NOTIFICACIONES VISUALES
    // ======================================

    function mostrarAviso(mensaje) {

        const avisoAnterior =
            document.getElementById("toast");

        if (avisoAnterior) {

            avisoAnterior.remove();

        }

        const aviso =
            document.createElement("div");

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

            boxShadow:
                "0 5px 25px rgba(244,198,215,0.3)",

            zIndex: "9999",

            textAlign: "center",

            maxWidth: "90%",

            width: "max-content",

            pointerEvents: "none"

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
