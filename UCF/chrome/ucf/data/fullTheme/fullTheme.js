/**
@UCF @param {"prop":"JsBackground","disable":true} @UCF
*/
// Register fullTheme.manifest
/* (async () => Components.manager.QueryInterface(Ci.nsIComponentRegistrar).autoRegister(
    Cc["@mozilla.org/chrome/chrome-registry;1"].getService(Ci.nsIChromeRegistry)
        .convertChromeURL(Services.io.newURI("chrome://ucf-url/content/data/fullTheme/fullTheme.manifest"))
        .QueryInterface(Ci.nsIFileURL).file
))(); */

// Quick search
(async () => {
    var { UrlbarSearchOneOffs } = ChromeUtils.importESModule("moz-src:///browser/components/urlbar/UrlbarSearchOneOffs.sys.mjs");
    var orig = UrlbarSearchOneOffs.prototype.handleSearchCommand;
    UrlbarSearchOneOffs.prototype.handleSearchCommand = function handleSearchCommand(e) {
        Object.defineProperty(e, "shiftKey", {
            enumerable: true,
            configurable: true,
            value: !e.shiftKey,
        });
        return orig.apply(this, arguments);
    };
})();
