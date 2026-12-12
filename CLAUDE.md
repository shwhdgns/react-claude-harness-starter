# Project Harness Rules

## Stack & Golden Sample
- React + TypeScript + Vite (프로젝트 루트에서 작업) · Typecheck: `npx tsc --noEmit` / Lint: `npx eslint <file>`
- Golden Sample 참고: `src/pages/OrdersPage.tsx`

## Core Rules (6줄 헌법)
- 화면은 `src/pages`, 재사용 부품은 `src/components`에 둔다. 한 파일 200줄 넘기면 나눈다.
- 데이터는 컴포넌트 안에서 직접 부르지 않는다. TanStack Query 훅으로만 부른다. `queryKey`는 `['orders', 필터]` 형태다.
- 상태는 4가지로 나눈다: 서버에서 온 데이터 / 화면 안에서만 쓰는 값 / 입력 폼 값 / 전역 설정. 헷갈리면 서버 데이터부터 확인한다.
- `any` 타입 금지. 모르면 `unknown`으로 받고, 타입을 좁혀서 쓴다.
- 파일 저장 후 `eslint`와 `tsc` 검사를 통과해야 완료다. 실패하면 에러를 읽고 스스로 고친다.
- 규칙을 어겼으면 코드를 직접 고치지 말고, 이 파일에 규칙 1줄을 추가한다.

## Before Finishing
- 수정 후 `style-reviewer` 서브에이전트로 3항목(O/X) 점검 (호출 1번 추가 비용 발생)
