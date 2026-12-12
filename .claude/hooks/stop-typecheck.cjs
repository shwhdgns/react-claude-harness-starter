const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

// fail-open: 비정상 stdin JSON이면 검증 없이 통과한다
let input = {};
try {
  input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0);
}

const binName = process.platform === "win32" ? "tsc.cmd" : "tsc";
const binPath = path.join(process.cwd(), "node_modules", ".bin", binName);
if (!fs.existsSync(binPath)) {
  process.stdout.write(JSON.stringify({
    continue: false,
    stopReason: "typescript가 설치되어 있지 않습니다. 프로젝트 루트에서 `npm i -D eslint typescript@^5 typescript-eslint`를 먼저 실행해 주세요."
  }));
  process.exit(0);
}

const sessionId = (input.session_id || "default").replace(/[^a-zA-Z0-9_-]/g, "_");
const counterFile = path.join(os.tmpdir(), `claude-stop-${sessionId}.txt`);

try {
  execFileSync(binPath, ["--noEmit"], { stdio: ["ignore", "pipe", "pipe"], maxBuffer: 10 * 1024 * 1024 });
  if (fs.existsSync(counterFile)) fs.unlinkSync(counterFile);
  process.exit(0);
} catch (err) {
  const prev = fs.existsSync(counterFile) ? parseInt(fs.readFileSync(counterFile, "utf8"), 10) || 0 : 0;
  const next = prev + 1;
  if (next >= 3) {
    if (fs.existsSync(counterFile)) fs.unlinkSync(counterFile);
    process.stdout.write(JSON.stringify({
      continue: false,
      stopReason: "3회 연속 타입체크 실패로 자동 수정을 멈췄습니다. 에러를 확인해 주세요."
    }));
    process.exit(0);
  }
  fs.writeFileSync(counterFile, String(next), "utf8");
  const out = (err.stdout?.toString() || "") + (err.stderr?.toString() || "");
  process.stderr.write(out || "TypeScript check failed\n");
  process.exit(2);
}
