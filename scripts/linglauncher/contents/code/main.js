// KWin 6 scripting API: windows instead of clients, frameGeometry instead of geometry
function forceFullScreen(window) {
    window.frameGeometry = workspace.clientArea(KWin.ScreenArea, window);
}

function isLauncherWindow(window) {
    if (window.resourceClass != "lingmo-launcher"
            || window.resourceName != "lingmo-launcher") {
        return false;
    }
    // Wayland: the launcher is a layer surface anchored to every edge, so it already
    // fills the output. Every other surface of that process (its right-click menus,
    // layer surfaces of their own) has the same class and must keep its own size
    if (!window.x11Client) {
        return false;
    }
    return !window.dialog && !window.popupWindow;
}

function setupConnection(window) {
    if (!isLauncherWindow(window)) {
        return;
    }

    forceFullScreen(window);
    window.frameGeometryChanged.connect(function () {
        forceFullScreen(window);
    });
}

workspace.windowAdded.connect(setupConnection);
// connect all existing windows
workspace.windowList().forEach(setupConnection);
