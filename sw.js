// 이 파일은 "홈 화면에 추가(설치)" 기능이 안드로이드 크롬에서 뜨려면 반드시 있어야 하는
// 최소한의 서비스 워커입니다. 오프라인 캐시 같은 복잡한 기능은 전혀 하지 않고,
// 그냥 요청을 네트워크로 그대로 흘려보내기만 합니다.
self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request));
});
