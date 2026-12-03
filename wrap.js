/* LIFT 주보 — GitHub Pages 껍데기
   이 주소(…github.io/lift-bulletin/…)로 열면, 안에 Apps Script 웹앱을 띄웁니다.
   ?lang=en, ?preview=1, ?id=… 같은 뒷부분은 그대로 웹앱에 넘깁니다. */
(function () {
  var EXEC = 'https://script.google.com/macros/s/AKfycbwshp6VoNPzXCD1pBgm1YNLop4y8D8Rt0_r9QkVumMgfXVsDp1gGM680GIuirAjijxTVg/exec';
  var frame = document.getElementById('app'), splash = document.getElementById('splash');
  var q = location.search.replace(/^\?/, '').split('&').filter(function (kv) { return kv && !/^page=/.test(kv); });
  if (window.LIFT_PAGE) q.unshift('page=' + window.LIFT_PAGE);
  frame.onload = function () { frame.classList.add('on'); setTimeout(function () { splash.classList.add('off'); }, 150); };
  frame.src = EXEC + (q.length ? '?' + q.join('&') : '');
  setTimeout(function () {
    if (!splash.classList.contains('off')) document.getElementById('msg').textContent = '불러오는 중… 인터넷 연결을 확인해 주세요.';
  }, 12000);
})();
