# React + Claude Code(Qwen4-35B-A3B) 하네스 스타터 키트

> **✅ 검증 상태: 커밋 `b4a25ef` 기준 .cjs 훅 2종 12개 시나리오 격리 dry-run 통과 (훅 안내 문구 수정 커밋 후 재검증 대기, 실제 React 앱·Claude Code 세션 연동 전)**
> 이 저장소의 `.cjs` Hook 스크립트 2종(`post-edit-lint.cjs`, `stop-typecheck.cjs`)은 커밋 `b4a25ef` 기준으로 격리 환경에서 12개 시나리오 dry-run을 모두 통과했습니다. 설치 안내 문구를 `npm i -D eslint typescript@^5 typescript-eslint`로 맞춘 커밋은 그 뒤에 나왔으므로, 새 커밋 기준 재확인은 아직 통과 전입니다. 실제 React 앱과 Claude Code 세션에 연결해 보는 단계도 아직 남아 있습니다.

---

## 이 저장소 사용법
1. 오른쪽 위 **`Use this template` → `Create a new repository`** 로 내 프로젝트에 그대로 복사합니다.
2. 복사한 `CLAUDE.md`, `eslint.config.mjs`, `.claude/` 폴더를 작업할 프로젝트 루트(`package.json`이 있는 폴더)에 둡니다.

---

## 사전 준비 (필수)
1. 프로젝트 루트(`package.json`이 있는 폴더)에 아래 `.claude/` 폴더, `CLAUDE.md`, `eslint.config.mjs`를 복사합니다.
2. ESLint와 TypeScript가 설치되어 있어야 합니다:
   ```bash
   npm i -D eslint typescript@^5 typescript-eslint
   ```
   - `typescript@^5`로 고정하는 이유: TypeScript 7과 `typescript-eslint@8`은 peer 의존성이 충돌합니다.
   - `typescript-eslint`는 `eslint`가 `.ts`/`.tsx` 파일을 파싱할 수 있게 하는 파서·플러그인 묶음입니다.
3. **반드시 프로젝트 루트에서 Claude Code를 실행**하세요 (`node_modules/.bin` 경로 기준).

### 폴더 구조
```text
your-react-project/
├── CLAUDE.md
├── eslint.config.mjs
└── .claude/
    ├── settings.json
    ├── hooks/
    │   ├── post-edit-lint.cjs
    │   └── stop-typecheck.cjs
    ├── rules/
    │   └── react-conventions.md
    ├── skills/
    │   └── build-feature/
    │       └── SKILL.md
    └── agents/
        └── style-reviewer.md
```
