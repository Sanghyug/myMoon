# 독립 웹앱 / Git 자동 배포 전환 · 2026-11-26

기존 GitHub main의 최신 달 이야기·수호월 문구·공유 카드를 보존하고 토스 SDK·광고 열람 제한·전용 UI를 제거했습니다. 웹 공유 링크는 HTTPS 주소를 사용하며 생일과 위치는 브라우저에만 저장합니다. Vercel은 기존 mymoon 프로젝트와 mymoon-two.vercel.app 주소를 유지합니다. Root Directory app, Vite, Node 22.x, npm ci, npm run build, dist 설정으로 Git main 자동 배포합니다.

검증: npm test 13개 통과(천문·원문 보존·수호월·공유 콘텐츠), TypeScript 및 Vite 프로덕션 빌드 성공. mea-luna-web 삭제 후 팀 프로젝트 목록에서 부재 확인.
