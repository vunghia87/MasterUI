import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  TodoList,
  computeDAGLayout,
  useCanvasState,
  useHostTheme,
  useMemo,
} from "cursor/canvas";
import type { TodoItem } from "cursor/canvas";

type PhaseId = "p1" | "p2" | "p3" | "p4";

const phases: Record<PhaseId, { title: string; goal: string; status: string; todos: TodoItem[] }> = {
  p1: {
    title: "Phase 1 - Bộ khung agent",
    goal: "AGENTS.md + .agents/ (chuẩn chung) và .cursor/ (riêng Cursor), toàn bộ docs tiếng Việt trong repo.",
    status: "Done",
    todos: [
      { id: "1", content: "AGENTS.md: mục tiêu, stack, lệnh, DoD, quy trình", status: "completed" },
      { id: "2", content: "docs/: architecture, conventions, workflow, ADR, specs, plans, catalog", status: "completed" },
      { id: "3", content: ".cursor/rules: 7 rule theo glob", status: "completed" },
      { id: "4", content: "9 skill nội bộ masterui-*", status: "completed" },
      { id: "5", content: "Hooks: guard-shell, format-on-edit, check-on-stop (13 unit test)", status: "completed" },
      { id: "6", content: "MCP: shadcn, playwright, context7, github", status: "completed" },
      { id: "7", content: "24 skill ngoài khoá trong skills-lock.json", status: "completed" },
    ],
  },
  p2: {
    title: "Phase 2 - Khởi tạo bằng npx",
    goal: "Vite + React + TS + Tailwind v4 + shadcn (Base UI), app preview để review UI với mock JSON.",
    status: "Draft",
    todos: [
      { id: "1", content: "npx shadcn@latest create / init (Base UI)", status: "pending" },
      { id: "2", content: "TS strict, alias @/*, scripts npm", status: "pending" },
      { id: "3", content: "Vitest + ESLint + Prettier", status: "pending" },
      { id: "4", content: "src/preview: sidebar + registry + route /<type>/<name>", status: "pending" },
      { id: "5", content: "src/lib/fetcher.ts + mocks/", status: "pending" },
      { id: "6", content: "Mẫu: 1 component, 1 block, template kanban", status: "pending" },
    ],
  },
  p3: {
    title: "Phase 3 - GitHub Actions + branch rules",
    goal: "Mọi branch tự build/test, chỉ merge main khi CI xanh + có review.",
    status: "Draft",
    todos: [
      { id: "1", content: "ci.yml: typecheck, lint, test, build", status: "pending" },
      { id: "2", content: "e2e.yml: Playwright bắt buộc trước merge", status: "pending" },
      { id: "3", content: "pr-review.yml: AI review (tuỳ chọn)", status: "pending" },
      { id: "4", content: "Branch protection main + PR template tiếng Việt", status: "pending" },
    ],
  },
  p4: {
    title: "Phase 4 - Playwright evidence",
    goal: "Screenshot + video + trace cho mỗi PR, visual regression.",
    status: "Draft",
    todos: [
      { id: "1", content: "playwright.config.ts: video on, trace on failure", status: "pending" },
      { id: "2", content: "Desktop 1280 + mobile 375, light + dark", status: "pending" },
      { id: "3", content: "toHaveScreenshot cho mọi trạng thái preview", status: "pending" },
      { id: "4", content: "Upload artifact + comment link evidence vào PR", status: "pending" },
    ],
  },
};

const graphNodes = [
  { id: "docs", label: "docs/" },
  { id: "agentsMd", label: "AGENTS.md" },
  { id: "skills", label: ".agents/skills" },
  { id: "hooks", label: ".agents/hooks" },
  { id: "rules", label: ".cursor/rules" },
  { id: "hooksJson", label: ".cursor/hooks.json" },
  { id: "mcp", label: ".cursor/mcp.json" },
  { id: "codexCfg", label: ".codex/config.toml" },
  { id: "cursor", label: "Cursor" },
  { id: "codex", label: "Codex" },
];

const graphEdges = [
  { from: "docs", to: "agentsMd" },
  { from: "agentsMd", to: "cursor" },
  { from: "agentsMd", to: "codex" },
  { from: "skills", to: "cursor" },
  { from: "skills", to: "codex" },
  { from: "hooks", to: "hooksJson" },
  { from: "hooksJson", to: "cursor" },
  { from: "rules", to: "cursor" },
  { from: "mcp", to: "cursor" },
  { from: "codexCfg", to: "codex" },
];

function AgentGraph() {
  const theme = useHostTheme();
  const layout = useMemo(
    () => computeDAGLayout({ nodes: graphNodes, edges: graphEdges, nodeWidth: 132, nodeHeight: 30, rankGap: 48, nodeGap: 12 }),
    [],
  );
  const labels = Object.fromEntries(graphNodes.map((n) => [n.id, n.label]));
  const isTarget = (id: string) => id === "cursor" || id === "codex";

  return (
    <svg width="100%" viewBox={`0 0 ${layout.width} ${layout.height}`} role="img" aria-label="Sơ đồ cấu hình agent">
      {layout.edges.map((e) => (
        <line
          key={`${e.from}-${e.to}`}
          x1={e.sourceX}
          y1={e.sourceY}
          x2={e.targetX}
          y2={e.targetY}
          stroke={theme.stroke.secondary}
          strokeWidth={1}
        />
      ))}
      {layout.nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x}
            y={n.y}
            width={132}
            height={30}
            rx={4}
            fill={isTarget(n.id) ? theme.accent.primary : theme.bg.elevated}
            stroke={isTarget(n.id) ? theme.accent.primary : theme.stroke.primary}
          />
          <text
            x={n.x + 66}
            y={n.y + 19}
            textAnchor="middle"
            fontSize={11}
            fontFamily="ui-monospace, monospace"
            fill={isTarget(n.id) ? theme.text.onAccent : theme.text.primary}
          >
            {labels[n.id]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function MasterUIRoadmap() {
  const [active, setActive] = useCanvasState<PhaseId>("phase", "p1");
  const phase = phases[active];

  return (
    <Stack gap={20}>
      <Stack gap={6}>
        <H1>MasterUI - Roadmap và thiết lập agent</H1>
        <Text tone="secondary">
          Kho component, block và app-template trên shadcn + Base UI. Dev bằng npx + TypeScript, review trên app preview;
          đóng gói JS/CSS tĩnh cho Blade/HTML chỉ khi có yêu cầu. Nguồn chuẩn: `AGENTS.md`, `docs/`.
        </Text>
      </Stack>

      <Row gap={24}>
        <Stat value="1 / 4" label="Phase hoàn thành" tone="success" />
        <Stat value="33" label="Skills trong .agents/skills" />
        <Stat value="7" label="Cursor rules" />
        <Stat value="4" label="MCP servers" />
      </Row>

      <Divider />

      <Grid columns="minmax(0, 3fr) minmax(0, 2fr)" gap={24} align="start">
        <Stack gap={12}>
          <Row gap={8} wrap>
            {(Object.keys(phases) as PhaseId[]).map((id) => (
              <Pill key={id} active={id === active} onClick={() => setActive(id)}>
                {phases[id].title.split(" - ")[0]}
              </Pill>
            ))}
          </Row>
          <H2>{phase.title}</H2>
          <Text tone="secondary">{phase.goal}</Text>
          <TodoList todos={phase.todos} />
        </Stack>

        <Card>
          <CardHeader trailing="Cursor + Codex">Cấu hình agent</CardHeader>
          <CardBody>
            <AgentGraph />
            <Text size="small" tone="tertiary">
              Cursor và Codex cùng đọc `AGENTS.md` và `.agents/skills`; `.cursor/` chỉ chứa phần riêng của Cursor.
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <H2>Skills ngoài đã cài</H2>
      <Table
        headers={["Nguồn", "Skills", "Dùng cho"]}
        rows={[
          ["obra/superpowers", "14 skill: brainstorming, writing-plans, TDD, debugging, code review...", "Quy trình vibe coding có kỷ luật"],
          ["shadcn-ui/ui", "shadcn, migrate-radix-to-base", "CLI/registry shadcn, port block sang Base UI"],
          ["anthropics/skills", "frontend-design, webapp-testing, skill-creator", "Thẩm mỹ UI, test Playwright, tạo skill"],
          ["vercel-labs/agent-skills", "react-best-practices, composition-patterns, web-design-guidelines", "Hiệu năng React, API component, audit a11y"],
          ["softaworks/agent-toolkit", "mermaid-diagrams", "Sơ đồ mermaid nhúng trong file .md"],
          ["cathrynlavery/diagram-design", "diagram-design", "54 loại sơ đồ HTML + SVG cho artifact, offline"],
        ]}
      />

      <Grid columns={2} gap={16} align="start">
        <Callout tone="info" title="Câu hỏi mở trong spec">
          Kanban: dùng `@dnd-kit/core` hay pointer events tự viết? Code editor: CodeMirror 6 hay Monaco? Mailbox: có
          hỗ trợ thread ngay bản đầu?
        </Callout>
        <Callout tone="warning" title="Lưu ý bảo mật skill">
          skills.sh gắn cờ MEDIUM cho `using-superpowers`, `writing-skills`, `systematic-debugging` và CRITICAL (Socket)
          cho `shadcn`, `skill-creator`, `webapp-testing` do có script đi kèm. Đã rà: chỉ chạy local, không gọi mạng ra
          ngoài.
        </Callout>
      </Grid>
    </Stack>
  );
}
