/* Konfigurasi deployment SIKOS — dibaca oleh index.html
 *
 * Isi URL_WEB_APP dengan URL /exec hasil deploy Web App Apps Script
 * (Deploy > Manage deployments > URL /exec, dengan:
 *  Execute as: Me, Who has access: Anyone).
 *
 * Bila halaman dibuka langsung dari URL /exec Apps Script, URL terdeteksi
 * otomatis sehingga config.js boleh dikosongkan.
 */
(function () {
  var URL_WEB_APP = ''; // contoh: 'https://script.google.com/macros/s/AKfycbzwgnNM_hEyHwXtdADiSMFo22rmgDNznTkOMS_QvCtOCcxKfS4fkHE3rbo83JILLYcm/exec'

  if (URL_WEB_APP && !window.BACKEND_URL) {
    window.BACKEND_URL = URL_WEB_APP;
  }
  window.SCRIPT_URL = window.SCRIPT_URL || window.BACKEND_URL || '';
  window.GAS_URL = window.GAS_URL || window.BACKEND_URL || '';
  window.URL_WEB_APP = window.URL_WEB_APP || window.BACKEND_URL || '';
  window.SIKOS_API_URL = window.SIKOS_API_URL || window.BACKEND_URL || '';
})();
