(function () {
    document.addEventListener("contextmenu", function (e) {
        e.preventDefault();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "F12") {
            return;
        }

        var key = (e.key || "").toLowerCase();
        var ctrl = e.ctrlKey || e.metaKey;
        var shift = e.shiftKey;
        var alt = e.altKey;

        var blocked =
            (ctrl && key === "u") ||
            (ctrl && key === "s") ||
            (ctrl && key === "p") ||
            (ctrl && shift && (key === "i" || key === "j" || key === "c" || key === "k")) ||
            (alt && ctrl && key === "u") ||
            (alt && ctrl && key === "i") ||
            (alt && ctrl && key === "j") ||
            (alt && ctrl && key === "c");

        if (blocked) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    });

    document.addEventListener("dragstart", function (e) {
        if (e.target && e.target.tagName === "IMG") {
            e.preventDefault();
        }
    });
})();
