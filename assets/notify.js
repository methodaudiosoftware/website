// Avisa al sistema de entregas que hubo una compra, para que el mail con la descarga salga al instante.
(function () {
  var URL_ = "https://script.google.com/macros/s/AKfycbzriOBMrEJfmSGnCTtv9pcYxsSBS4IfaRsaOzTwabt5n3elN_I_TgsAGJ8PTDQCNmDF/exec";
  window.methodNotifySale = function () {
    try { fetch(URL_ + "?t=" + Date.now(), { mode: "no-cors", keepalive: true }); } catch (e) {}
  };
})();
