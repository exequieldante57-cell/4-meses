document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById("open-btn");
    const envelopeScreen = document.getElementById("envelope-screen");
    const mainContent = document.getElementById("main-content");

    if (!openBtn || !envelopeScreen || !mainContent) return;

    let isOpening = false;

    const openEnvelope = () => {
        if (isOpening) return;
        isOpening = true;

        openBtn.classList.add("open");

        setTimeout(() => {
            envelopeScreen.classList.add("hidden");
            mainContent.classList.remove("hidden");
            window.scrollTo(0, 0);
        }, 700);
    };

    openBtn.addEventListener("click", openEnvelope);
    openBtn.addEventListener("touchend", (event) => {
        event.preventDefault();
        openEnvelope();
    }, { passive: false });
});
