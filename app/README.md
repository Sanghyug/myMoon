# 나의 달 · Mea Luna

Flutter 원작의 콘텐츠와 천문 계산을 이어받은 React 18 / TypeScript / Vite 독립 웹앱입니다. 앱인토스 런타임, 토스 UI, 식별키 및 광고 SDK 없이 실행합니다.

## 실행과 빌드

Node.js 22 이상에서:

```powershell
cd myMoon/app
npm ci
npm run dev
npm test
npm run build
npm run preview
```

빌드 결과는 dist/입니다. HTTPS 정적 호스팅의 루트 경로에 dist 전체를 올리면 됩니다. 앱 전용 API 키나 백엔드는 필요하지 않습니다. 빌드 결과를 간단히 확인하려면 start-preview.cmd를 실행하고 http://127.0.0.1:5173 을 엽니다.

환경 변수는 선택 사항인 VITE_COPYRIGHT_OWNER만 사용합니다. .env.example을 참고하세요. 과거 .ait 산출물과 work/의 SDK 조사 자료는 현재 웹앱 실행에 사용하지 않습니다.

## 기능

- 생년월일과 시간으로 태어난 순간의 달과 150개 성향 이야기를 조회합니다.
- 오늘의 운세 240개 원작 문구를 무료로 조회합니다. 같은 입력에는 한국시간 기준 같은 날 같은 결과를 제공합니다.
- 현재 달의 위상, 조명 비율, 방위각, 고도, 월출·월몰, 고도 그래프와 달력을 계산합니다.
- 기본 서울과 8개 도시, 사용자가 요청한 현재 위치를 지원합니다.
- 브라우저 공유창을 사용하고, 미지원 시 클립보드에 메시지와 링크를 복사합니다.
- 웹앱 manifest를 제공하여 지원 브라우저의 홈 화면 추가에 대응합니다. 서비스 워커와 오프라인 최초 실행은 제공하지 않습니다.

## 데이터와 권한

생년월일·시간·관측 위치는 mealuna: 접두사의 localStorage에 저장하며 서버로 업로드하지 않습니다. 개인정보 안내에서 모두 삭제할 수 있습니다. 저장 차단 시 현재 방문 중 이용은 가능합니다. 예전 토스 식별키와 광고 열람 기록은 시작 시 정리합니다. 기기 간 동기화는 없습니다.

현재 위치·공유·클립보드·방향 센서는 브라우저 지원과 권한에 따라 작동합니다. 배포 환경은 HTTPS를 사용하세요. 위치 거절 시 도시 선택, 센서 미지원 시 방위각 안내를 제공합니다.

## Google AdSense 광고

광고 계정 ID가 아직 없어 기본값은 비활성입니다. 운세 등 모든 콘텐츠는 광고와 무관하게 무료로 열립니다. 배너 위치는 관측 영역과 달력 사이 한 곳입니다.

1. AdSense에 mea-luna.com 사이트를 등록합니다.
2. Vercel mymoon의 Production 환경 변수에 VITE_ADSENSE_CLIENT=ca-pub-게시자번호를 설정하고 재배포합니다. 게시자 ID는 숫자 16자리여야 합니다. 광고를 활성화하지 않아도 확인용 google-adsense-account 메타 태그와 /ads.txt가 빌드에 생성됩니다. 가짜 ID나 예시 ID는 실제 설정에 사용하지 마세요.
3. Google 사이트 승인 후 반응형 디스플레이 광고 단위를 만들고 VITE_ADSENSE_SLOT에 광고 단위 숫자 ID를 설정합니다.
4. AdSense 개인정보 보호 및 메시지에서 필요한 메시지를 구성합니다. EEA·영국·스위스 대상 광고에는 Google 인증 CMP 요건을 확인하세요. https://support.google.com/adsense/answer/13554116
5. VITE_ADSENSE_ENABLED=true로 설정하고 다시 배포합니다.

광고는 Production 빌드의 mea-luna.com / www.mea-luna.com에서만 요청하며 개발 서버·Vercel 미리보기·기존 vercel.app 주소에서는 송출하지 않습니다. 화면 근처로 스크롤할 때 Google 스크립트를 한 번 로딩합니다. 광고 차단·로딩 오류·미송출 시 콘텐츠 이용은 유지됩니다. 광고 클릭 유도나 리워드 잠금은 없습니다. 앱은 생일·위치 정보를 광고 호출에 넣지 않습니다.

광고 스크립트: https://support.google.com/adsense/answer/9183460
ads.txt: https://support.google.com/adsense/answer/12171612

## 계산과 콘텐츠

Astronomy Engine을 사용하며 모든 날짜·달력·월출·월몰은 KST 기준입니다. 태어난 시간을 모르면 한국시간 정오를 사용합니다. 태어난 장소의 시간대가 다르면 한국시간으로 변환해서 입력해야 합니다. 관측은 해발 0m와 표준 대기 굴절을 가정하며 지형·기상에 따라 실제 관측과 차이가 있습니다.

달 유형은 실제 태양-달 황경 차를 30구간으로 연결합니다. Flutter 원작의 평균 삭망월 근사와 경계 날짜에서 달라질 수 있습니다. 원작 달 이름과 천문 관측용 일반 명칭은 구분합니다. 운세 user_type=2의 원본 중복 번호는 파일을 보존하고 조회 시 해당 순서로 연결합니다.

달 성향과 MBTI 연결은 재미와 자기 성찰을 위한 편집상 비유이며 실제 성격 검사나 미래 예측이 아닙니다. 150개 성향의 개정 전 원문은 content-review/에 보존합니다. Flutter 원작은 저장소 루트의 lib/, assets/와 플랫폼 폴더에 있습니다.

## 검증

npm test: 천문 계산, KST 날짜 경계, 원작 문구 보존, 운세 일관성과 성향 문구 테스트.

node tests/browser.cjs: 로컬 미리보기 서버에서 생일 저장·복원, 무료 운세, 지역 변경, 나침반 대체 안내, 달력, 로드 후 오프라인 계산, 모바일 너비와 정보 삭제를 검증합니다. 이 스크립트는 현재 노트북의 Playwright/Edge 경로를 사용합니다.

원작 이미지·콘텐츠 저작권은 원 저작권자에게 있습니다. Astronomy Engine: MIT, Lucide: ISC.


## Vercel 자동 배포

공개 주소: https://mymoon-two.vercel.app
프로젝트: sanghyug-park-s-projects/mymoon
GitHub: Sanghyug/myMoon, 프로덕션 브랜치 main

Vercel Root Directory는 app, Framework는 Vite, Install Command는 npm ci, Build Command는 npm run build, Output Directory는 dist, Node.js는 22.x입니다. app/vercel.json도 동일한 빌드 설정을 버전 관리합니다. main에 푸시하면 프로덕션 자동 배포가 실행됩니다. Vercel 인증정보를 GitHub에 추가할 필요가 없습니다.

저장소의 최신 수호월 성향 문구·달 이야기·공유 카드 기능을 유지하며 토스 딥링크는 HTTPS 웹 링크로 바꿨습니다.
