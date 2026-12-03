# LIFT 주보

LIFT 청년공동체 모바일 주보를 여는 페이지입니다. 실제 주보는 Google Apps Script 웹앱에 있고, 이 페이지가 그 화면을 안에 띄워서
주소창에는 `jyy20423-cloud.github.io/lift-bulletin/` 주소만 보이게 합니다. 주보 내용은 이 저장소에 들어 있지 않습니다.

| 주소 | 화면 |
|---|---|
| `/` | 주보 (`?lang=en` 영어, `?preview=1` 미리보기) |
| `/admin/` | 주보 관리 |
| `/ride/` | 라이드 신청 (`?id=라이드ID`) |
| `/rides/` | 라이드 배정 |
| `/leaders/` | 리더 페이지 |

웹앱을 새로 배포해서 주소가 바뀌면 `wrap.js`의 `EXEC` 한 줄만 바꾸면 됩니다.
