# 조미현 웹 퍼블리셔 포트폴리오

React와 Vite로 구성한 웹 퍼블리셔 포트폴리오입니다.

```sh
npm ci
npm run dev
npm run build
```

- `src/data/portfolio.js`에서 프로젝트 제목, 기간, 담당 범위, 기술, 링크를 관리합니다.
- `src/components/`에는 섹션, 탐색, 프로젝트 상세를 구성하는 컴포넌트가 있습니다.
- `css/style.css`에 색상, 타이포그래피, 반응형 레이아웃, 모션 스타일이 있습니다.
- `images/optimized/`에는 기존 이미지에서 만든 화면 표시용 사본이 있습니다.
- 루트의 `main.js`와 기존 SCSS 및 최소화 CSS는 이전 구현 자료입니다. 현재 진입점은 `index.html`과 `src/main.jsx`입니다.
