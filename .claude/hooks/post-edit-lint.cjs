const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

// fail-open: 비정상 stdin JSON이면 검증 없이 통과한다
let input = {};
try {
  input = JSON.parse(fs.readFileSync(0, "utf8") || "{}");
} catch {
  process.exit(0);
}

const filePath = input.tool_input?.file_path || "";
if (!/\.(ts|tsx|js|jsx)$/.test(filePath)) process.exit(0);

const binName = process.platform === "win32" ? "eslint.cmd" : "eslint";
const binPath = path.join(process.cwd(), "node_modules", ".bin", binName);
if (!fs.existsSync(binPath)) {
  process.stderr.write("eslint가 설치되어 있지 않습니다. 프로젝트 루트에서 `npm i -D eslint typescript@^5 typescript-eslint`를 먼저 실행해 주세요.\n");
  process.exit(2);
}

try {
  execFileSync(binPath, [filePath], { stdio: ["ignore", "pipe", "pipe"], maxBuffer: 5 * 1024 * 1024 });
} catch (err) {
  const out = (err.stdout?.toString() || "") + (err.stderr?.toString() || "");
  process.stderr.write(out || "ESLint check failed\n");
  process.exit(2);
}
