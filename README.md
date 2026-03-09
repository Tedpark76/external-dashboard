# External Dashboard (Deploy Ready)

## 바로 배포
### Vercel
1. 이 폴더를 GitHub 저장소에 업로드
2. Vercel에서 `New Project` 선택
3. 저장소 연결
4. Framework Preset: Next.js 확인
5. Deploy 클릭

### 로컬 실행
```bash
npm install
npm run dev
```

## 포함 파일
- app/page.tsx
- app/layout.tsx
- app/globals.css
- components/dashboard-screen.tsx
- tailwind.config.js
- postcss.config.js
- next.config.mjs
- jsconfig.json
- vercel.json

## 비고
현재 버전은 더미 데이터 기반입니다.
실제 운영 배포 시 레거시 집계 API 연동이 필요합니다.