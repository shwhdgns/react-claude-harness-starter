# React + Claude Code(Qwen4-35B-A3B) 하네스 스타터 키트

> **⚠️ 검증 상태: 설계·정적 검토 완료 (아직 실환경 dry-run 전)**
> 이 저장소의 `.cjs` Hook 스크립트 2종은 공식 Claude Code Hooks 문서 기준 정적 검토를 마쳤으며, 실제 로컬 환경 dry-run 테스트 전 단계입니다.

---

## 이 저장소 사용법
1. 오른쪽 위 **`Use this template` → `Create a new repository`** 로 내 프로젝트에 그대로 복사합니다.
2. 복사한 `CLAUDE.md`와 `.claude/` 폴더를 작업할 프로젝트 루트(`package.json`이 있는 폴더)에 둡니다.

---

## 사전 준비 (필수)
1. 프로젝트 루트(`package.json`이 있는 폴더)에 아래 `.claude/` 폴더와 `CLAUDE.md`를 복사합니다.
2. ESLint와 TypeScript가 설치되어 있어야 합니다:
   ```bash
   npm i -D eslint typescript
   ```
3. **반드시 프로젝트 루트에서 Claude Code를 실행**하세요 (`node_modules/.bin` 경로 기준).

### 폴더 구조
```text
your-react-project/
├── CLAUDE.md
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
