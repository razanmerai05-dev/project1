window.$crisp = [];
window.CRISP_WEBSITE_ID = "2730fd14-38af-40c2-b3bf-003b3447f73f";
window.$crisp.push(["config", "color:theme", ["blue"]]);

(function () {
    let loaded = false;

    function loadCrisp() {
        if (loaded) return;
        loaded = true;
        const script = document.createElement("script");
        script.src = "https://client.crisp.chat/l.js";
        script.async = true;
        document.head.appendChild(script);
    }

    function scheduleCrisp() {
        if ("requestIdleCallback" in window) {
            window.requestIdleCallback(loadCrisp, { timeout: 2000 });
        } else {
            window.setTimeout(loadCrisp, 1200);
        }
    }

    if (document.readyState === "complete") {
        scheduleCrisp();
    } else {
        window.addEventListener("load", scheduleCrisp, { once: true });
    }
})();