// Architecture schematics used as 16:9 covers for projects that have no screen captures yet.
// They draw the real system from each project's write-up. Swap for screenshots when available.

const C = {
  bg: '#250A1F',
  box: '#46193C',
  line: '#9A6F89',
  ink: '#FBEFF4',
  soft: '#C19BB0',
  hot: '#FF6FA8',
  aqua: '#74E3D4',
};

const font = "'Figtree Variable', system-ui, sans-serif";

type BoxProps = { x: number; y: number; w: number; h: number; title: string; sub?: string; accent?: string };
const Box = ({ x, y, w, h, title, sub, accent }: BoxProps) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={18} fill={C.box} stroke={accent ?? C.line} strokeWidth={accent ? 3 : 1.5} />
    <text x={x + 24} y={y + (sub ? h / 2 - 6 : h / 2 + 10)} fill={C.ink} fontFamily={font} fontSize={30} fontWeight={700}>
      {title}
    </text>
    {sub && (
      <text x={x + 24} y={y + h / 2 + 30} fill={C.soft} fontFamily={font} fontSize={22}>
        {sub}
      </text>
    )}
  </g>
);

const Arrow = ({ x1, y1, x2, y2, color = C.line }: { x1: number; y1: number; x2: number; y2: number; color?: string }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} markerEnd={`url(#arrow-${color.slice(1)})`} />
);

const Defs = () => (
  <defs>
    {[C.line, C.hot, C.aqua].map((c) => (
      <marker key={c} id={`arrow-${c.slice(1)}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill={c} />
      </marker>
    ))}
  </defs>
);

export const PHIAgentSchematic = () => (
  <svg viewBox="0 0 1600 900" role="img" aria-label="Diagram: incoming documents pass YARA rules and a local Gemma 4B model before reaching the PHI vault; flagged items go to quarantine.">
    <Defs />
    <rect width="1600" height="900" fill={C.bg} />
    <Box x={90} y={360} w={300} h={150} title="Incoming files" sub="untrusted edge layer" />
    <Box x={500} y={360} w={290} h={150} title="YARA rules" sub="known injection patterns" />
    <Box x={900} y={360} w={310} h={150} title="Gemma 4B" sub="local, llama.cpp" accent={C.aqua} />
    <Box x={1300} y={190} w={240} h={150} title="PHI vault" sub="air-gapped" />
    <Box x={1300} y={530} w={240} h={150} title="Quarantine" sub="flagged" accent={C.hot} />
    <Arrow x1={390} y1={435} x2={494} y2={435} />
    <Arrow x1={790} y1={435} x2={894} y2={435} />
    <Arrow x1={1210} y1={410} x2={1294} y2={290} color={C.aqua} />
    <Arrow x1={1210} y1={460} x2={1294} y2={580} color={C.hot} />
    <text x={90} y={790} fill={C.soft} fontFamily={font} fontSize={28}>Every threat mapped to MITRE ATLAS</text>
  </svg>
);

export const ZeroTrustSchematic = () => (
  <svg viewBox="0 0 1600 900" role="img" aria-label="Diagram: three VLAN tiers behind OPNsense and MikroTik, with AI inference isolated on a host-only Private Hallway bridge inside the hypervisor.">
    <Defs />
    <rect width="1600" height="900" fill={C.bg} />
    <g transform="translate(0 110)">
    <Box x={90} y={110} w={320} h={130} title="OPNsense" sub="with MikroTik edge" />
    <Box x={560} y={110} w={420} h={130} title="DMZ" sub="public-facing tier" />
    <Box x={560} y={300} w={420} h={130} title="Dashboard access" sub="staff tier" />
    <Box x={560} y={490} w={420} h={130} title="PHI vault" sub="air-gapped, LUKS-encrypted" accent={C.hot} />
    <Arrow x1={410} y1={175} x2={554} y2={175} />
    <Arrow x1={410} y1={200} x2={554} y2={360} />
    <rect x={1080} y={110} width={430} height={560} rx={24} fill="none" stroke={C.aqua} strokeWidth={2} strokeDasharray="10 10" />
    <text x={1110} y={165} fill={C.aqua} fontFamily={font} fontSize={26} fontWeight={700}>Proxmox hypervisor</text>
    <Box x={1120} y={210} w={350} h={150} title="Private Hallway" sub="host-only bridge" accent={C.aqua} />
    <Box x={1120} y={420} w={350} h={150} title="NVIDIA nodes" sub="10GbE inference" />
    <Arrow x1={1295} y1={360} x2={1295} y2={414} color={C.aqua} />
    <text x={90} y={660} fill={C.soft} fontFamily={font} fontSize={28}>No route from the internet to patient records</text>
    </g>
  </svg>
);

export const AvantSchematic = () => (
  <svg viewBox="0 0 1600 900" role="img" aria-label="Diagram: an internal certificate authority signs TLS certificates for the Apache and ASP.NET dashboard, which reads PostgreSQL through an SGID-enforced ingestion pipeline.">
    <Defs />
    <rect width="1600" height="900" fill={C.bg} />
    <Box x={90} y={360} w={320} h={150} title="Internal CA" sub="Ubuntu, built from scratch" accent={C.aqua} />
    <Box x={500} y={360} w={280} h={150} title="TLS certs" sub="signed in-house" />
    <Box x={870} y={360} w={330} h={150} title="Dashboard" sub="ASP.NET on Apache2" />
    <Box x={1290} y={360} w={240} h={150} title="PostgreSQL" sub="HIPAA scope" />
    <Box x={870} y={600} w={330} h={150} title="Ingestion" sub="SGID-enforced" accent={C.hot} />
    <Arrow x1={410} y1={435} x2={494} y2={435} />
    <Arrow x1={780} y1={435} x2={864} y2={435} />
    <Arrow x1={1200} y1={435} x2={1284} y2={435} />
    <Arrow x1={1035} y1={600} x2={1035} y2={516} color={C.hot} />
  </svg>
);
