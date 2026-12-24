/* Konfigurasi deployment SIKOS — dibaca oleh index.html
 *
 * URL Web App Apps Script hasil deploy (Execute as: Me, Who has access: Anyone).
 * Bila halaman dibuka langsung dari /exec Apps Script, URL terdeteksi otomatis.
 */
(function () {
  var URL_WEB_APP = 'https://script.google.com/macros/s/AKfycbzwgnNM_hEyHwXtdADiSMFo22rmgDNznTkOMS_QvCtOCcxKfS4fkHE3rbo83JILLYcm/exec';

  if (!URL_WEB_APP && /script\.google\.com\/macros\/s\//.test(window.location.href)) {
    URL_WEB_APP = window.location.href.split('?')[0].split('#')[0];
  }
  if (URL_WEB_APP && !window.BACKEND_URL) {
    window.BACKEND_URL = URL_WEB_APP;
  }
  window.SCRIPT_URL = window.SCRIPT_URL || window.BACKEND_URL || '';
  window.GAS_URL = window.GAS_URL || window.BACKEND_URL || '';
  window.URL_WEB_APP = window.URL_WEB_APP || window.BACKEND_URL || '';
  window.SIKOS_API_URL = window.SIKOS_API_URL || window.BACKEND_URL || '';
})();
