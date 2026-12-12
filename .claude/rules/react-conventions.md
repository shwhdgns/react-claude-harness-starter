---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---
# React Conventions
- 4-way 상태 분리: Server State(TanStack Query v5 객체 문법), URL State(searchParams), Form State, Local UI State
- 로딩/에러/빈 상태 UI 3종을 빠뜨리지 말 것
- 기존 레거시 파일의 스타일은 억지로 한 번에 고치지 말고, 신규/수정 부분만 Tailwind 규칙 준수
