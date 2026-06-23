(function () {
  "use strict";

  var RIPPLE_CONFIG = {
    resolution: 512, // LOWER this — counterintuitively 512 looks sharper than 1024
    // because 1024 can exceed GPU texture limits and downsample badly
    dropRadius: 20, // smaller = tighter, more defined rings
    perturbance: 0.03, // higher = more visible distortion (try 0.03-0.06)
    interactive: true,
    crossOrigin: "",
  };

  $(function () {
    var $water = $(".water");

    try {
      $water.ripples(RIPPLE_CONFIG);
    } catch (e) {
      console.warn(
        "jquery.ripples could not initialize (WebGL may be unavailable):",
        e.message,
      );
    }
  });
})();
