import { useState, useRef, useEffect } from "react";

// ─── HUMAND BRAND SYSTEM ─────────────────────────────────────────────────────
const H = {
  // Brand colors from screenshot
  white: "#FFFFFF",
  bgPage: "#F5F7FA",
  bgCard: "#FFFFFF",
  bgSidebar: "#FFFFFF",
  navActive: "#EEF2FF",
  
  // Primary blue (Humand logo + buttons)
  blue: "#3B5BDB",
  blueDark: "#2F4AC4",
  blueLight: "#EEF2FF",
  blueMid: "#4C6EF5",
  
  // Text
  textPrimary: "#1A1F36",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  
  // Borders
  border: "#E5E7EB",
  borderLight: "#F3F4F6",
  
  // Semantic
  green: "#10B981",
  greenBg: "#ECFDF5",
  greenBorder: "#A7F3D0",
  amber: "#F59E0B",
  amberBg: "#FFFBEB",
  amberBorder: "#FDE68A",
  red: "#EF4444",
  redBg: "#FEF2F2",
  redBorder: "#FECACA",
  purple: "#8B5CF6",
  purpleBg: "#F5F3FF",
  
  // Segments
  smb: "#10B981",
  smbBg: "#ECFDF5",
  growth: "#F59E0B",
  growthBg: "#FFFBEB",
  strategic: "#3B5BDB",
  strategicBg: "#EEF2FF",
};

// ─── SEGMENT CONFIG ───────────────────────────────────────────────────────────
const SEGMENTS = {
  smb: {
    id: "smb",
    label: "SMB",
    range: "10 – 99 personas",
    color: H.smb,
    bg: H.smbBg,
    border: H.greenBorder,
    icon: "🌱",
    desc: "Pequeñas empresas en crecimiento",
    icp_notes: "Precio sensible · Decisión rápida · CHRO = Gerente de RRHH · Ciclo 1–2 meses",
    pain_focus: "Falta de herramientas básicas de comunicación y gestión de solicitudes",
    archetypes: ["Gerente de RRHH", "CEO/Fundador", "Office Manager"],
    target_titles: ["Gerente de Recursos Humanos", "CEO", "Director General", "Office Manager"],
    criteria_weights: { tamano: 15, geografia: 20, sector: 15, senales_dolor: 25, capacidad_compra: 10, momento: 15 },
  },
  growth: {
    id: "growth",
    label: "Growth",
    range: "100 – 999 personas",
    color: H.growth,
    bg: H.growthBg,
    border: H.amberBorder,
    icon: "🚀",
    desc: "Empresas en expansión activa",
    icp_notes: "Precio-valor balanceado · Ciclo 2–4 meses · CHRO emergente · Decisión CHRO + CEO",
    pain_focus: "Escalamiento de cultura y procesos al crecer. Comunicación fragmentada entre sedes",
    archetypes: ["CHRO en construcción", "VP Personas", "Dir. Comunicación Interna"],
    target_titles: ["VP de Recursos Humanos", "Director de Personas", "Gerente de Cultura", "HR Business Partner"],
    criteria_weights: { tamano: 20, geografia: 20, sector: 15, senales_dolor: 20, capacidad_compra: 10, momento: 15 },
  },
  strategic: {
    id: "strategic",
    label: "Strategic",
    range: "1,000+ personas",
    color: H.strategic,
    bg: H.strategicBg,
    border: "#93C5FD",
    icon: "🏢",
    desc: "Grandes corporaciones y multinacionales",
    icp_notes: "ACV $60–250K · Ciclo 3–6 meses · Decisión CHRO + board · Integración con ERP existente",
    pain_focus: "Frontline workers sin email. Múltiples países/sistemas. Cultura difícil de escalar",
    archetypes: ["CHRO Transformadora", "CEO/COO División LATAM", "Dir. Cultura"],
    target_titles: ["Chief Human Resources Officer", "VP People", "Director de Personas", "Country Manager"],
    criteria_weights: { tamano: 25, geografia: 20, sector: 15, senales_dolor: 20, capacidad_compra: 10, momento: 10 },
  },
};

const CRITERIA_LABELS = {
  tamano: "Tamaño de empresa",
  geografia: "Presencia LATAM",
  sector: "Sector objetivo",
  senales_dolor: "Señales de dolor HR",
  capacidad_compra: "Capacidad de compra",
  momento: "Momento de compra",
};

// ─── MARKET DATA ─────────────────────────────────────────────────────────────
const MARKET_STATS = [
  { label: "TAM — HR Tech LATAM", value: "$1,540M", sub: "Mercado total 2025", color: H.blue },
  { label: "SAM — 1,000+ excl. Chile", value: "$312M", sub: "Segmento accesible real", color: H.green },
  { label: "SOM — Objetivo 2030", value: "$31M", sub: "10% del SAM en 5 años", color: H.purple },
  { label: "CAGR proyectado", value: "11%", sub: "Promedio fuentes 2025–2030", color: H.amber },
];

const COMPETITORS = [
  { name: "Buk", origin: "Chile", threat: "ALTA", color: H.red, funding: "$135M", price: "$6–10/u/mes", note: "Nómina nativa · 7K+ clientes · HQ Chile (excluido de tu ICP)" },
  { name: "Workvivo / Zoom", origin: "USA", threat: "ALTA", color: H.red, funding: "Zoom $4.5B", price: "$5–8/u/mes", note: "9M usuarios legacy Meta · Sin HR nativo · Débil LATAM" },
  { name: "Rankmi", origin: "Chile/MX", threat: "ALTA", color: H.red, funding: "$49.6M", price: "$4–8/u/mes", note: "HCM 360° + IA · Fusión Osmos · Post-integración aún compleja" },
  { name: "SAP SuccessFactors", origin: "Global", threat: "MEDIA", color: H.amber, funding: "SAP $260B", price: "$8–20/u/mes", note: "Trust institucional · Implementación 6–18 meses · Costo alto" },
  { name: "Microsoft Viva", origin: "USA", threat: "MEDIA", color: H.amber, funding: "MSFT $3T", price: "Bundle M365", note: "Penetración masiva M365 · No frontline · Sin HR operativo" },
  { name: "Factorial HR", origin: "España", threat: "MEDIA", color: H.amber, funding: "$420M", price: "$5–9/u/mes", note: "UX mobile-first · Europa-centric · Sin nómina LATAM" },
];

const ICP_ARCHETYPES = [
  { emoji: "👩‍💼", name: "La CHRO Transformadora", role: "CHRO / VP de Personas · 1,500–8,000 colabs", segment: "strategic", color: H.blue, pains: ["3 sistemas sin integración", "70% sin email corporativo", "Sin métricas de cultura", "Solicitudes por WhatsApp"], goals: ["RRHH como socio estratégico", "Reducir rotación 20–30%", "People Dashboard para el board"], acv: "$60–150K ACV" },
  { emoji: "🌎", name: "CEO/COO División LATAM", role: "Country Manager · Subsidiaria global · 1K–25K op. LATAM", segment: "strategic", color: H.green, pains: ["HQ exige SAP/Workday: 18 meses $500K", "Comunicación no llega a campo", "Proveedor global sin español"], goals: ["Demostrar eficiencia a HQ", "Capa sobre ERP sin reemplazarlo", "Ser modelo LATAM"], acv: "$80–250K ACV" },
  { emoji: "✨", name: "Gerente de Cultura / Comms", role: "Influencer clave · 28–40 años · Millennial", segment: "growth", color: H.purple, pains: ["Envía correos y nadie los lee", "Comunicación por WhatsApp perdida", "Encuestas en Google Forms"], goals: ["Dashboard de engagement en tiempo real", "Alcanzar frontline y planta", "Demostrar ROI al CHRO"], acv: "Entrada bottom-up" },
];

const PROSPECTS = [
  { name: "Grupo Carrefour Brasil", sector: "Retail", hq: "🇫🇷 Francia", country: "Brasil", employees: "50,000+", rev: "$19.4B", stars: 5, seg: "strategic" },
  { name: "Bancolombia", sector: "Banca", hq: "🇨🇴 Colombia", country: "Colombia", employees: "30,000+", rev: "$10.5B", stars: 5, seg: "strategic" },
  { name: "BBVA México", sector: "Banca", hq: "🇪🇸 España", country: "México", employees: "22,000+", rev: "$11.7B", stars: 5, seg: "strategic" },
  { name: "Nubank", sector: "Fintech", hq: "🇧🇷 Brasil", country: "BR/MX/CO", employees: "10,000+", rev: "$15.9B", stars: 5, seg: "strategic" },
  { name: "Ambev", sector: "Bebidas", hq: "🇧🇪 Bélgica", country: "Brasil", employees: "40,000+", rev: "$17B", stars: 5, seg: "strategic" },
  { name: "Lojas Renner", sector: "Retail Moda", hq: "🇧🇷 Brasil", country: "Brasil", employees: "18,000+", rev: "$2.9B", stars: 4, seg: "strategic" },
  { name: "Grupo Vidanta", sector: "Hospitality", hq: "🇲🇽 México", country: "México", employees: "25,000+", rev: "$1.5B+", stars: 5, seg: "strategic" },
  { name: "Gerdau", sector: "Manufactura", hq: "🇧🇷 Brasil", country: "10 países", employees: "26,000+", rev: "$13.3B", stars: 4, seg: "strategic" },
];

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Card({ children, style = {} }) {
  return <div style={{ background: H.bgCard, border: `1px solid ${H.border}`, borderRadius: 12, padding: 20, ...style }}>{children}</div>;
}

function SectionTitle({ children, color = H.textSecondary }) {
  return <div style={{ fontSize: 11, fontWeight: 600, color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>{children}</div>;
}

function Badge({ children, color = H.blue, bg, border }) {
  const bgC = bg || color + "15";
  const bdC = border || color + "40";
  return <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: bgC, color, border: `1px solid ${bdC}`, letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</span>;
}

function ProgressBar({ value, color = H.blue, height = 6 }) {
  return (
    <div style={{ height, background: H.borderLight, borderRadius: height, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: height, transition: "width 0.8s ease" }} />
    </div>
  );
}

function ScoreDot({ value }) {
  const color = value >= 75 ? H.green : value >= 50 ? H.amber : H.red;
  return <span style={{ fontSize: 13, fontWeight: 700, color }}>{value}</span>;
}

// ─── TAB: MERCADO ─────────────────────────────────────────────────────────────
function TabMercado() {
  const maxSam = 527;
  const years = [
    { y: "2025", sam: 312, som: 6 }, { y: "2026", sam: 346, som: 9 },
    { y: "2027", sam: 385, som: 13 }, { y: "2028", sam: 427, som: 18 },
    { y: "2029", sam: 474, som: 23 }, { y: "2030", sam: 527, som: 31 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
        {MARKET_STATS.map(m => (
          <Card key={m.label} style={{ padding: 18 }}>
            <div style={{ fontSize: 10, color: H.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: m.color, letterSpacing: "-0.03em", marginBottom: 3 }}>{m.value}</div>
            <div style={{ fontSize: 12, color: H.textSecondary }}>{m.sub}</div>
          </Card>
        ))}
      </div>

      <Card>
        <SectionTitle>Proyección SAM vs SOM · CAGR 11% · 2025–2030</SectionTitle>
        {years.map(d => (
          <div key={d.y} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 12, color: H.textSecondary, minWidth: 40 }}>{d.y}</span>
              <div style={{ display: "flex", gap: 16 }}>
                <span style={{ fontSize: 11, color: H.blue, fontWeight: 500 }}>SAM ${d.sam}M</span>
                <span style={{ fontSize: 11, color: H.purple, fontWeight: 500 }}>SOM ${d.som}M</span>
              </div>
            </div>
            <ProgressBar value={(d.sam / maxSam) * 100} color={H.blue} height={8} />
            <div style={{ marginTop: 3 }}>
              <ProgressBar value={(d.som / maxSam) * 100} color={H.purple} height={4} />
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <SectionTitle>Fuentes de investigación</SectionTitle>
        {[
          { firm: "IMARC Group", val: "$1,174.5M", cagr: "6.8%", scope: "HR Tech LATAM 2024" },
          { firm: "Grand View Research", val: "$1,983.5M", cagr: "13.1%", scope: "HR Software LATAM 2023" },
          { firm: "Cognitive Market Research", val: "$812.9M", cagr: "10.0%", scope: "HR Software LATAM 2024" },
          { firm: "MarketDataForecast", val: "56.6% share", cagr: "10.7%", scope: "Segmento Large Enterprise" },
        ].map(s => (
          <div key={s.firm} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${H.borderLight}` }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: H.textPrimary }}>{s.firm}</div>
              <div style={{ fontSize: 11, color: H.textMuted }}>{s.scope}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 13, color: H.blue, fontWeight: 600 }}>{s.val}</div>
              <div style={{ fontSize: 11, color: H.green }}>CAGR {s.cagr}</div>
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <SectionTitle>Supuestos clave</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { k: "Universo empresas", v: "~6,400 empresas 1,000+ (excl. Chile)" },
            { k: "Pricing LATAM", v: "$3.50/usuario/mes (25% descuento vs. global)" },
            { k: "ACV promedio", v: "$147K por empresa (3,500 colabs × $3.5 × 12)" },
            { k: "CAGR proyectado", v: "11% promedio ponderado 3 fuentes primarias" },
          ].map(a => (
            <div key={a.k} style={{ background: H.bgPage, borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 10, color: H.textMuted, marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.07em" }}>{a.k}</div>
              <div style={{ fontSize: 12, color: H.textPrimary, fontWeight: 500 }}>{a.v}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── TAB: COMPETIDORES ────────────────────────────────────────────────────────
function TabCompetidores() {
  const [open, setOpen] = useState(null);
  const tc = t => t === "ALTA" ? H.red : H.amber;
  const WHITE_SPACES = [
    { n: "01", title: "Frontline sin email corporativo", desc: "60–70% de colaboradores sin correo. Nadie lo ha resuelto bien en LATAM. Humand es el canal." },
    { n: "02", title: "Cultura sin migrar nómina (1K–5K)", desc: "Buk y Rankmi empujan payroll. Humand entra por cultura e integra con cualquier sistema existente." },
    { n: "03", title: "Capa neutral para holding multisistema", desc: "Grupos con subsidiarias en distintos países con distintos ERPs necesitan capa unificada neutral." },
    { n: "04", title: "People Analytics en español para LATAM", desc: "Culture Amp y Qualtrics son para mercados anglosajones. El gap regional es una oportunidad enorme." },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <SectionTitle>Mapa de posicionamiento — Precio vs. Profundidad LATAM</SectionTitle>
        <div style={{ position: "relative", height: 240, background: H.bgPage, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: H.border }} />
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: H.border }} />
          <div style={{ position: "absolute", top: 8, left: "52%", fontSize: 9, color: H.textMuted, fontWeight: 600 }}>DEEP LATAM ↑</div>
          <div style={{ position: "absolute", bottom: 8, left: "52%", fontSize: 9, color: H.textMuted, fontWeight: 600 }}>GLOBAL-FIRST ↓</div>
          <div style={{ position: "absolute", bottom: "52%", left: 6, fontSize: 9, color: H.textMuted }}>← Bajo precio</div>
          <div style={{ position: "absolute", bottom: "52%", right: 6, fontSize: 9, color: H.textMuted }}>Alto precio →</div>
          {[
            { l: "Buk", x: 72, y: 18, c: H.red },
            { l: "Rankmi", x: 58, y: 24, c: H.red },
            { l: "Humand ★", x: 38, y: 29, c: H.blue, s: 14, fw: 700 },
            { l: "Factorial", x: 55, y: 62, c: H.amber },
            { l: "SAP SF", x: 88, y: 60, c: H.amber },
            { l: "MS Viva", x: 82, y: 72, c: H.amber },
            { l: "Workvivo", x: 62, y: 74, c: H.red },
          ].map(d => (
            <div key={d.l} style={{ position: "absolute", left: `${d.x}%`, top: `${d.y}%`, transform: "translate(-50%,-50%)" }}>
              <div style={{ width: d.s || 9, height: d.s || 9, borderRadius: "50%", background: d.c, boxShadow: `0 0 6px ${d.c}50` }} />
              <div style={{ position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", fontSize: 9, color: H.textPrimary, whiteSpace: "nowrap", marginTop: 3, fontWeight: d.fw || 400 }}>{d.l}</div>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {COMPETITORS.map(c => (
          <div key={c.name} onClick={() => setOpen(open === c.name ? null : c.name)}
            style={{ background: H.bgCard, border: `1px solid ${open === c.name ? c.color + "50" : H.border}`, borderRadius: 10, padding: 14, cursor: "pointer", transition: "all 0.15s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: tc(c.threat) }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: H.textPrimary }}>{c.name}</span>
                <span style={{ fontSize: 11, color: H.textMuted }}>{c.origin}</span>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Badge color={tc(c.threat)}>Amenaza {c.threat}</Badge>
                <span style={{ fontSize: 11, color: H.textMuted }}>{open === c.name ? "▲" : "▼"}</span>
              </div>
            </div>
            {open === c.name && (
              <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                {[{ k: "Financiación", v: c.funding }, { k: "Precio", v: c.price }].map(f => (
                  <div key={f.k} style={{ background: H.bgPage, borderRadius: 8, padding: 10 }}>
                    <div style={{ fontSize: 10, color: H.textMuted, textTransform: "uppercase", marginBottom: 3 }}>{f.k}</div>
                    <div style={{ fontSize: 12, color: H.textPrimary, fontWeight: 500 }}>{f.v}</div>
                  </div>
                ))}
                <div style={{ background: H.bgPage, borderRadius: 8, padding: 10 }}>
                  <div style={{ fontSize: 10, color: H.textMuted, textTransform: "uppercase", marginBottom: 3 }}>Nota clave</div>
                  <div style={{ fontSize: 11, color: H.textSecondary, lineHeight: 1.5 }}>{c.note}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Card>
        <SectionTitle>Espacios en blanco — Oportunidades sin competidor dominante</SectionTitle>
        {WHITE_SPACES.map(w => (
          <div key={w.n} style={{ display: "flex", gap: 14, padding: "12px 0", borderBottom: `1px solid ${H.borderLight}` }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: H.blueLight, minWidth: 30 }}>{w.n}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: H.textPrimary, marginBottom: 4 }}>{w.title}</div>
              <div style={{ fontSize: 12, color: H.textSecondary, lineHeight: 1.6 }}>{w.desc}</div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── TAB: ICP ─────────────────────────────────────────────────────────────────
function TabICP() {
  const segColors = { strategic: H.blue, growth: H.growth, smb: H.smb };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <SectionTitle>Segmentación de cuentas Humand</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
          {Object.values(SEGMENTS).map(s => (
            <div key={s.id} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.label}</div>
              <div style={{ fontSize: 11, color: H.textSecondary, marginBottom: 6 }}>{s.range}</div>
              <div style={{ fontSize: 11, color: H.textSecondary, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      {ICP_ARCHETYPES.map(a => (
        <Card key={a.name}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <span style={{ fontSize: 32 }}>{a.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: H.textPrimary }}>{a.name}</div>
              <div style={{ fontSize: 12, color: H.textSecondary }}>{a.role}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <Badge color={SEGMENTS[a.segment]?.color || H.blue}>{SEGMENTS[a.segment]?.label || a.segment}</Badge>
              <div style={{ fontSize: 11, color: H.textMuted, marginTop: 4 }}>{a.acv}</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={{ background: H.redBg, borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 10, color: H.red, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>Puntos de dolor</div>
              {a.pains.map(p => <div key={p} style={{ fontSize: 11, color: H.textSecondary, marginBottom: 4 }}>• {p}</div>)}
            </div>
            <div style={{ background: H.greenBg, borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 10, color: H.green, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>Objetivos</div>
              {a.goals.map(g => <div key={g} style={{ fontSize: 11, color: H.textSecondary, marginBottom: 4 }}>→ {g}</div>)}
            </div>
          </div>
        </Card>
      ))}

      <Card>
        <SectionTitle>Top 8 prospectos prioritarios</SectionTitle>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>{["Empresa", "Sector", "HQ", "País Op.", "Empleados", "Revenue", "Prioridad"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px 10px", color: H.textMuted, fontWeight: 600, fontSize: 10, textTransform: "uppercase", borderBottom: `1px solid ${H.border}` }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {PROSPECTS.map((p, i) => (
                <tr key={p.name} style={{ background: i % 2 ? H.bgPage : "transparent" }}>
                  <td style={{ padding: "10px", fontWeight: 600, color: H.textPrimary }}>{p.name}</td>
                  <td style={{ padding: "10px" }}><Badge color={H.blue}>{p.sector}</Badge></td>
                  <td style={{ padding: "10px", color: H.textSecondary }}>{p.hq}</td>
                  <td style={{ padding: "10px", color: H.textSecondary }}>{p.country}</td>
                  <td style={{ padding: "10px", color: H.textSecondary }}>{p.employees}</td>
                  <td style={{ padding: "10px", color: H.blue, fontWeight: 500 }}>{p.rev}</td>
                  <td style={{ padding: "10px", color: H.amber }}>{"★".repeat(p.stars)}{"☆".repeat(5 - p.stars)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── AI OUTREACH AGENT ────────────────────────────────────────────────────────
function OutreachAgent({ result, segment, onClose }) {
  const [step, setStep] = useState("menu"); // menu | generating | done
  const [channel, setChannel] = useState(null);
  const [role, setRole] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const seg = SEGMENTS[segment];

  const CHANNELS = [
    { id: "email", label: "Email frío", icon: "📧", desc: "Mensaje formal con asunto y cuerpo" },
    { id: "linkedin", label: "LinkedIn DM", icon: "💼", desc: "Mensaje corto y directo (300 chars)" },
    { id: "whatsapp", label: "WhatsApp / SMS", icon: "💬", desc: "Texto conversacional ultra-corto" },
    { id: "call", label: "Script de llamada", icon: "📞", desc: "Apertura + preguntas de calificación" },
  ];

  const ROLES = seg?.target_titles?.slice(0, 4) || ["CHRO", "VP Personas", "Director RRHH", "CEO"];

  const generate = async () => {
    setStep("generating");
    setLoading(true);
    const pains = result.pain_points_detected?.slice(0, 3).join("; ") || "comunicación interna fragmentada, procesos manuales de RRHH";
    const company = result.company_name;
    const score = result.overall_score;
    const fitLabel = result.fit_label;

    const channelInstructions = {
      email: `Redacta un email frío en español con: Asunto (máximo 8 palabras que genere curiosidad), Cuerpo (4-5 oraciones máximo: gancho con pain point detectado, propuesta de valor Humand, referencia implícita a un caso similar, CTA con pregunta de apertura). Firma: "Rodolfo Santos · Director de Ventas · Humand"`,
      linkedin: `Redacta un mensaje de LinkedIn en español de máximo 280 caracteres. Debe ser personal, no corporativo, mencionar algo específico de la empresa, y terminar con una pregunta de una sola línea.`,
      whatsapp: `Redacta un mensaje de WhatsApp/SMS en español de máximo 3 líneas. Casual, directo, sin formalidades excesivas. Que no parezca spam. Termina con pregunta simple.`,
      call: `Redacta un script de llamada en español con: (1) Apertura 15 segundos, (2) Propuesta de valor 20 segundos, (3) 2 preguntas de calificación abiertas, (4) CTA para agendar demo. Usa corchetes para indicar pausas o instrucciones al vendedor.`,
    };

    const prompt = `Eres el agente de ventas de Humand.co, una plataforma SaaS de RRHH para cultura organizacional, comunicación interna y gestión de solicitudes (NO maneja nómina).

DATOS DEL PROSPECTO:
- Empresa: ${company}
- Sector: ${result.sector}
- País operación: ${result.country_op}
- Empleados estimados: ${result.employees_estimate}
- Score ICP: ${score}/100 (${fitLabel})
- Segmento: ${seg?.label} (${seg?.range})
- Pain points detectados: ${pains}
- Destinatario del mensaje: ${role}

INSTRUCCIÓN: ${channelInstructions[channel]}

REGLAS IMPORTANTES:
- Humand no reemplaza el sistema de nómina actual, se integra con él
- Menciona el caso Miniso LATAM si es relevante para el sector retail/consumo
- NO uses palabras genéricas como "solución integral" o "plataforma innovadora"
- Enfócate en el pain point más relevante detectado para esta empresa específica
- El tono debe ser consultivo, no de vendedor agresivo

Solo responde con el mensaje listo para usar, sin explicaciones adicionales.`;

    try {
      const resp = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 800,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (!resp.ok) {
        const errData = await resp.text();
        throw new Error("HTTP " + resp.status + ": " + errData);
      }
      const data = await resp.json();
      const text = data.content?.filter(b => b.type === "text").map(b => b.text).join("") || "";
      if (!text) throw new Error("Respuesta vacía del modelo.");
      setMessage(text);
      setStep("done");
    } catch (e) {
      const msg = e?.message || String(e);
      if (msg.includes("529") || msg.includes("overloaded")) {
        setMessage("⚠️ API sobrecargada. Espera unos segundos y presiona Regenerar.");
      } else if (msg.includes("401") || msg.includes("403")) {
        setMessage("⚠️ Error de autenticación con la API.");
      } else {
        setMessage("⚠️ Error: " + msg + ". Presiona Regenerar para intentar nuevamente.");
      }
      setStep("done");
    } finally {
      setLoading(false);
    }
  };

  const copyMsg = () => { navigator.clipboard?.writeText(message); };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15,20,40,0.55)", zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0 0 24px 0" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: H.white, borderRadius: 16, width: "100%", maxWidth: 560, maxHeight: "85vh", overflowY: "auto", boxShadow: "0 25px 50px rgba(0,0,0,0.2)" }}>
        {/* Header */}
        <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${H.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: H.textPrimary }}>Agente de Outreach IA</div>
            <div style={{ fontSize: 12, color: H.textSecondary }}>{result.company_name} · Score {result.overall_score}/100</div>
          </div>
          <button onClick={onClose} style={{ background: H.bgPage, border: "none", borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: H.textSecondary }}>×</button>
        </div>

        <div style={{ padding: 20 }}>
          {step === "menu" && (
            <>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: H.textSecondary, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.07em" }}>¿A quién va dirigido?</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {ROLES.map(r => (
                    <button key={r} onClick={() => setRole(r)} style={{ padding: "7px 14px", borderRadius: 8, border: `1.5px solid ${role === r ? H.blue : H.border}`, background: role === r ? H.blueLight : H.white, color: role === r ? H.blue : H.textSecondary, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>{r}</button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: H.textSecondary, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.07em" }}>¿Por qué canal?</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {CHANNELS.map(c => (
                    <button key={c.id} onClick={() => setChannel(c.id)} style={{ padding: 12, borderRadius: 10, border: `1.5px solid ${channel === c.id ? H.blue : H.border}`, background: channel === c.id ? H.blueLight : H.bgPage, textAlign: "left", cursor: "pointer", fontFamily: "inherit" }}>
                      <div style={{ fontSize: 18, marginBottom: 4 }}>{c.icon}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: channel === c.id ? H.blue : H.textPrimary }}>{c.label}</div>
                      <div style={{ fontSize: 11, color: H.textMuted }}>{c.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              {result.pain_points_detected?.length > 0 && (
                <div style={{ background: H.redBg, borderRadius: 8, padding: 12, marginBottom: 16 }}>
                  <div style={{ fontSize: 10, color: H.red, fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>Pain points detectados que usará el agente</div>
                  {result.pain_points_detected.map(p => <div key={p} style={{ fontSize: 11, color: H.textSecondary, marginBottom: 3 }}>• {p}</div>)}
                </div>
              )}
              <button onClick={generate} disabled={!channel || !role}
                style={{ width: "100%", padding: "13px", background: (!channel || !role) ? H.border : H.blue, color: (!channel || !role) ? H.textMuted : H.white, border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: (!channel || !role) ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
                Generar mensaje →
              </button>
            </>
          )}

          {step === "generating" && (
            <div style={{ textAlign: "center", padding: "32px 0" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>✍️</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: H.textPrimary, marginBottom: 6 }}>Generando mensaje personalizado...</div>
              <div style={{ fontSize: 12, color: H.textSecondary }}>Usando pain points detectados de {result.company_name}</div>
              <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 16 }}>
                {[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: H.blue, animation: `hpulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />)}
              </div>
            </div>
          )}

          {step === "done" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: H.textSecondary, textTransform: "uppercase", letterSpacing: "0.07em" }}>
                  {CHANNELS.find(c => c.id === channel)?.icon} Mensaje generado — {CHANNELS.find(c => c.id === channel)?.label}
                </div>
                <button onClick={copyMsg} style={{ padding: "5px 12px", background: H.blueLight, border: "none", borderRadius: 6, color: H.blue, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Copiar</button>
              </div>
              <div style={{ background: H.bgPage, borderRadius: 10, padding: 16, fontSize: 13, color: H.textPrimary, lineHeight: 1.7, whiteSpace: "pre-wrap", marginBottom: 14, minHeight: 100 }}>{message}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => { setStep("menu"); setMessage(""); }} style={{ flex: 1, padding: "11px", background: H.bgPage, border: `1px solid ${H.border}`, borderRadius: 10, color: H.textSecondary, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Cambiar canal</button>
                <button onClick={generate} style={{ flex: 1, padding: "11px", background: H.blue, border: "none", borderRadius: 10, color: H.white, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Regenerar →</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── TAB: VALIDADOR ───────────────────────────────────────────────────────────
function TabValidador() {
  const [segment, setSegment] = useState("strategic");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("Buscando información...");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showAgent, setShowAgent] = useState(false);
  const seg = SEGMENTS[segment];

  const buildSystem = () => `Eres el motor de validación ICP de Humand.co, plataforma SaaS de RRHH para cultura organizacional, comunicación interna, gestión de solicitudes y horarios. Humand NO maneja nómina — es su ventaja principal.

SEGMENTO ACTIVO: ${seg.label} (${seg.range})
FOCO DE DOLOR: ${seg.pain_focus}
ARQUETIPOS TARGET: ${seg.archetypes.join(", ")}
NOTAS ICP PARA ESTE SEGMENTO: ${seg.icp_notes}

PESOS DE CRITERIOS PARA ${seg.label.toUpperCase()}:
${Object.entries(seg.criteria_weights).map(([k, v]) => `- ${CRITERIA_LABELS[k]}: ${v}%`).join("\n")}

CRITERIOS:
1. TAMAÑO (${seg.criteria_weights.tamano}%): ${seg.id === "smb" ? "10–99 empleados" : seg.id === "growth" ? "100–999 empleados" : "1,000+ empleados en LATAM"}
2. GEOGRAFÍA (${seg.criteria_weights.geografia}%): Operación en México, Brasil, Colombia, Argentina, Perú u otro país LATAM (excluir si SOLO Chile)
3. SECTOR (${seg.criteria_weights.sector}%): Retail, BFSI, manufactura, consumo masivo, hospitality, telecom, farma, logística
4. SEÑALES DOLOR (${seg.criteria_weights.senales_dolor}%): ${seg.pain_focus}
5. CAPACIDAD COMPRA (${seg.criteria_weights.capacidad_compra}%): ${seg.id === "smb" ? "Revenue >$5M o inversión reciente" : seg.id === "growth" ? "Revenue >$20M o VC-backed" : "Revenue >$100M o multinacional"}
6. MOMENTO (${seg.criteria_weights.momento}%): Expansión, hiring activo, transformación digital RRHH, nueva posición cultura/HR

RESPONDE SOLO JSON PURO sin markdown:
{"company_name":"","domain":"","overall_score":0,"fit_label":"MUY ALTO/ALTO/MEDIO/BAJO/NO FIT","country_op":"","sector":"","employees_estimate":"","revenue_estimate":"","hq_location":"","segment_match":"${seg.label}","criteria_scores":{"tamano":{"score":0,"label":"","evidence":""},"geografia":{"score":0,"label":"","evidence":""},"sector":{"score":0,"label":"","evidence":""},"senales_dolor":{"score":0,"label":"","evidence":""},"capacidad_compra":{"score":0,"label":"","evidence":""},"momento":{"score":0,"label":"","evidence":""}},"pain_points_detected":[],"recommended_archetype":"","opening_message":"","red_flags":[],"next_action":""}`;

  const validate = async () => {
    if (!url.trim()) return;
    setLoading(true); setError(null); setResult(null); setShowAgent(false);
    setLoadingMsg("Buscando información de la empresa en la web...");

    const raw = url.trim();
    const domain = raw.replace(/https?:\/\//, "").replace(/www\./, "").split("/")[0].split("?")[0].trim();

    try {
      // ── Step 1: call Claude with web_search tool enabled ──────────────────
      const body1 = {
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        system: buildSystem(),
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        messages: [{
          role: "user",
          content: `Busca información sobre la empresa con dominio "${domain}" en la web. Necesito: nombre oficial, sector/industria, número de empleados, países de operación en América Latina, revenue aproximado, sede central (HQ), tipo de workforce (¿tienen trabajadores de campo/frontline/operarios sin email corporativo?), y cualquier señal relevante de dolor en RRHH. Luego evalúa el fit ICP según las instrucciones y responde ÚNICAMENTE con el JSON especificado, sin texto adicional antes ni después.`
        }],
      };

      const resp1 = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body1),
      });

      if (!resp1.ok) {
        const errText = await resp1.text();
        throw new Error(`API error ${resp1.status}: ${errText}`);
      }

      const data1 = await resp1.json();

      // ── Step 2: if model used tool_use, send tool_result and get final answer
      let finalText = "";
      const hasToolUse = data1.content?.some(b => b.type === "tool_use");

      setLoadingMsg("Analizando presencia LATAM, tamaño y pain points HR...");

      if (hasToolUse) {
        // Build tool results from the search blocks
        const toolResults = data1.content
          .filter(b => b.type === "tool_use")
          .map(b => ({
            type: "tool_result",
            tool_use_id: b.id,
            content: b.input?.query
              ? `Búsqueda realizada para: ${b.input.query}. Continúa con el análisis ICP usando tu conocimiento de la empresa.`
              : "Búsqueda completada.",
          }));

        // Also collect any text already in the first response
        const partialText = data1.content.filter(b => b.type === "text").map(b => b.text).join("");

        const body2 = {
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: buildSystem(),
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [
            { role: "user", content: body1.messages[0].content },
            { role: "assistant", content: data1.content },
            { role: "user", content: toolResults },
          ],
        };

        const resp2 = await fetch("/api/claude", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body2),
        });

        if (!resp2.ok) {
          const errText2 = await resp2.text();
          throw new Error(`API step2 error ${resp2.status}: ${errText2}`);
        }

        const data2 = await resp2.json();
        finalText = data2.content?.filter(b => b.type === "text").map(b => b.text).join("") || "";
      } else {
        // Model answered directly without tool use
        finalText = data1.content?.filter(b => b.type === "text").map(b => b.text).join("") || "";
      }

      setLoadingMsg("Calculando score ICP y generando análisis...");

      // ── Step 3: extract JSON robustly ──────────────────────────────────────
      if (!finalText) throw new Error("Respuesta vacía del modelo.");

      // Try to find JSON object — handle cases where model wraps it in ```json
      let jsonStr = finalText
        .replace(/```json\s*/gi, "")
        .replace(/```\s*/g, "")
        .trim();

      // Find the outermost { ... }
      const start = jsonStr.indexOf("{");
      const end = jsonStr.lastIndexOf("}");
      if (start === -1 || end === -1) throw new Error("JSON no encontrado en la respuesta.");
      jsonStr = jsonStr.slice(start, end + 1);

      const parsed = JSON.parse(jsonStr);

      // Validate it has the minimum required fields
      if (!parsed.company_name && !parsed.overall_score) {
        throw new Error("Respuesta incompleta del modelo.");
      }

      setResult(parsed);

    } catch (err) {
      console.error("Validation error:", err);
      const msg = err.message || "";
      if (msg.includes("401") || msg.includes("403")) {
        setError("Error de autenticación con la API. Verifica que el Artifact tenga acceso a la API de Anthropic.");
      } else if (msg.includes("529") || msg.includes("overloaded")) {
        setError("La API está sobrecargada en este momento. Espera unos segundos e intenta nuevamente.");
      } else if (msg.includes("JSON")) {
        setError("La IA no devolvió un análisis estructurado. Intenta con un dominio diferente (ej: femsa.com, nubank.com.br).");
      } else if (msg.includes("Failed to fetch") || msg.includes("NetworkError")) {
        setError("Error de conexión. Verifica tu conexión a internet e intenta nuevamente.");
      } else {
        setError(`Error al analizar: ${msg || "Verifica la URL e intenta nuevamente."}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const fitColor = l => {
    if (!l) return H.textMuted;
    if (l.includes("MUY ALTO")) return H.green;
    if (l.includes("ALTO")) return "#059669";
    if (l.includes("MEDIO")) return H.amber;
    return H.red;
  };
  const scoreC = s => s >= 75 ? H.green : s >= 50 ? H.amber : H.red;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Segment selector */}
      <Card>
        <SectionTitle>Segmento que estás prospectando</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 0 }}>
          {Object.values(SEGMENTS).map(s => (
            <button key={s.id} onClick={() => { setSegment(s.id); setResult(null); setError(null); }}
              style={{ padding: 14, borderRadius: 10, border: `2px solid ${segment === s.id ? s.color : H.border}`, background: segment === s.id ? s.bg : H.bgPage, cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "all 0.15s" }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: segment === s.id ? s.color : H.textPrimary }}>{s.label}</div>
              <div style={{ fontSize: 11, color: H.textSecondary }}>{s.range}</div>
            </button>
          ))}
        </div>
        {/* Segment context pill */}
        <div style={{ marginTop: 12, background: seg.bg, border: `1px solid ${seg.border}`, borderRadius: 8, padding: "10px 14px" }}>
          <div style={{ fontSize: 11, color: seg.color, fontWeight: 600, marginBottom: 3 }}>Criterios activos para {seg.label}</div>
          <div style={{ fontSize: 11, color: H.textSecondary }}>{seg.icp_notes}</div>
        </div>
      </Card>

      {/* URL input */}
      <Card>
        <SectionTitle>URL o dominio del prospecto</SectionTitle>
        <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
          <input value={url} onChange={e => setUrl(e.target.value)} onKeyDown={e => e.key === "Enter" && validate()}
            placeholder="ej: bancolombia.com o https://www.femsa.com"
            style={{ flex: 1, background: H.bgPage, border: `1.5px solid ${H.border}`, borderRadius: 8, padding: "11px 14px", color: H.textPrimary, fontSize: 13, outline: "none", fontFamily: "inherit" }} />
          <button onClick={validate} disabled={loading || !url.trim()}
            style={{ background: loading ? H.border : H.blue, border: "none", borderRadius: 8, padding: "11px 22px", color: loading ? H.textMuted : H.white, fontSize: 13, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit", transition: "all 0.2s", whiteSpace: "nowrap" }}>
            {loading ? "Analizando..." : "Validar →"}
          </button>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["bancolombia.com", "nubank.com.br", "femsa.com", "grupoboticario.com.br", "backus.pe"].map(s => (
            <button key={s} onClick={() => setUrl(s)} style={{ fontSize: 11, color: H.blue, background: H.blueLight, border: `1px solid ${H.blue}30`, borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontFamily: "inherit" }}>{s}</button>
          ))}
        </div>
      </Card>

      {/* Loading */}
      {loading && (
        <Card style={{ textAlign: "center", padding: 36 }}>
          <div style={{ fontSize: 36, marginBottom: 14 }}>🔍</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: H.textPrimary, marginBottom: 6 }}>{loadingMsg}</div>
          <div style={{ fontSize: 12, color: H.textSecondary, marginBottom: 4 }}>Segmento: <strong>{seg.label}</strong> ({seg.range})</div>
          <div style={{ fontSize: 11, color: H.textMuted, marginBottom: 20 }}>Este proceso puede tomar 10–20 segundos</div>
          <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
            {[0, 1, 2].map(i => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: seg.color, animation: `hpulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />)}
          </div>
        </Card>
      )}

      {error && <div style={{ background: H.redBg, border: `1px solid ${H.redBorder}`, borderRadius: 10, padding: 14 }}><div style={{ fontSize: 13, color: H.red }}>{error}</div></div>}

      {result && !loading && (
        <>
          {/* Score header */}
          <Card style={{ borderTop: `4px solid ${fitColor(result.fit_label)}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: H.textPrimary, marginBottom: 4 }}>{result.company_name}</div>
                <div style={{ fontSize: 12, color: H.textMuted, marginBottom: 8 }}>{result.domain} · {result.hq_location}</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {result.sector && <Badge color={H.blue}>{result.sector}</Badge>}
                  {result.country_op && <Badge color={H.green}>{result.country_op}</Badge>}
                  {result.employees_estimate && <Badge color={H.textMuted}>{result.employees_estimate}</Badge>}
                  <Badge color={seg.color} bg={seg.bg} border={seg.border}>{seg.icon} {seg.label}</Badge>
                </div>
              </div>
              <div style={{ textAlign: "center", minWidth: 80 }}>
                <div style={{ fontSize: 52, fontWeight: 900, color: fitColor(result.fit_label), letterSpacing: "-0.04em", lineHeight: 1 }}>{result.overall_score}</div>
                <div style={{ fontSize: 9, color: H.textMuted, marginBottom: 3 }}>SCORE ICP</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: fitColor(result.fit_label) }}>{result.fit_label}</div>
              </div>
            </div>
            <ProgressBar value={result.overall_score} color={fitColor(result.fit_label)} height={8} />

            {/* Criteria */}
            <div style={{ marginTop: 16 }}>
              <SectionTitle>Evaluación por criterio</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {result.criteria_scores && Object.entries(result.criteria_scores).map(([key, val]) => (
                  <div key={key} style={{ background: H.bgPage, borderRadius: 8, padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: H.textPrimary }}>{CRITERIA_LABELS[key] || key}</span>
                        <span style={{ fontSize: 10, color: H.textMuted }}>Peso {seg.criteria_weights[key]}%</span>
                      </div>
                      <ScoreDot value={val.score} />
                    </div>
                    <ProgressBar value={val.score} color={scoreC(val.score)} height={5} />
                    {val.evidence && <div style={{ fontSize: 11, color: H.textSecondary, marginTop: 6, lineHeight: 1.5 }}>📌 {val.evidence}</div>}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Pain points */}
          {result.pain_points_detected?.length > 0 && (
            <Card>
              <SectionTitle color={H.red}>Puntos de dolor detectados</SectionTitle>
              {result.pain_points_detected.map(p => (
                <div key={p} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: `1px solid ${H.borderLight}` }}>
                  <span style={{ color: H.red, fontSize: 14 }}>⚡</span>
                  <span style={{ fontSize: 12, color: H.textSecondary }}>{p}</span>
                </div>
              ))}
            </Card>
          )}

          {/* Opening msg preview */}
          {result.opening_message && (
            <div style={{ background: H.blueLight, border: `1px solid ${H.blue}30`, borderRadius: 10, padding: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: H.blue, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>💬 Mensaje de apertura sugerido</div>
              <div style={{ fontSize: 13, color: H.textPrimary, lineHeight: 1.7, fontStyle: "italic" }}>"{result.opening_message}"</div>
              {result.recommended_archetype && <div style={{ marginTop: 8, fontSize: 11, color: H.textMuted }}>Arquetipo: <strong style={{ color: H.textSecondary }}>{result.recommended_archetype}</strong></div>}
            </div>
          )}

          {/* Red flags + next action */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {result.red_flags?.length > 0 && (
              <Card style={{ padding: 14 }}>
                <SectionTitle color={H.red}>🚩 Red flags</SectionTitle>
                {result.red_flags.map(f => <div key={f} style={{ fontSize: 11, color: H.textSecondary, marginBottom: 5 }}>• {f}</div>)}
              </Card>
            )}
            {result.next_action && (
              <Card style={{ padding: 14 }}>
                <SectionTitle color={H.green}>✅ Siguiente paso</SectionTitle>
                <div style={{ fontSize: 12, color: H.textPrimary, lineHeight: 1.6 }}>{result.next_action}</div>
              </Card>
            )}
          </div>

          {/* CTA: Outreach Agent */}
          <button onClick={() => setShowAgent(true)}
            style={{ width: "100%", padding: "14px", background: H.blue, border: "none", borderRadius: 12, color: H.white, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "background 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = H.blueDark}
            onMouseLeave={e => e.currentTarget.style.background = H.blue}>
            <span style={{ fontSize: 18 }}>✍️</span>
            Generar mensaje de primer contacto para {result.company_name}
            <span style={{ fontSize: 12, opacity: 0.7 }}>→</span>
          </button>
        </>
      )}

      {/* How it works (empty state) */}
      {!result && !loading && !error && (
        <Card>
          <SectionTitle>Cómo funciona el validador</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
            {[
              { n: "01", t: "Selecciona segmento", d: "SMB, Growth o Strategic. Los criterios y pesos se ajustan automáticamente." },
              { n: "02", t: "Ingresa la URL", d: "Claude busca información pública de la empresa en tiempo real con web search." },
              { n: "03", t: "Score ICP + Outreach", d: "Evaluación en 6 criterios, pain points detectados y mensaje personalizado." },
            ].map(s => (
              <div key={s.n} style={{ background: H.bgPage, borderRadius: 8, padding: 14 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: H.blueLight, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: H.textPrimary, marginBottom: 6 }}>{s.t}</div>
                <div style={{ fontSize: 11, color: H.textSecondary, lineHeight: 1.6 }}>{s.d}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {showAgent && result && <OutreachAgent result={result} segment={segment} onClose={() => setShowAgent(false)} />}
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("validador");

  const TABS = [
    { id: "mercado", label: "📊 Mercado" },
    { id: "competidores", label: "⚔️ Competidores" },
    { id: "icp", label: "👥 Perfiles ICP" },
    { id: "validador", label: "🎯 Validador de Fit" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: H.bgPage, fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        input::placeholder { color: #9CA3AF; }
        input:focus { border-color: #3B5BDB !important; outline: none; box-shadow: 0 0 0 3px rgba(59,91,219,0.1); }
        @keyframes hpulse { 0%,100%{opacity:.3;transform:scale(.8)} 50%{opacity:1;transform:scale(1)} }
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#F5F7FA}::-webkit-scrollbar-thumb{background:#E5E7EB;border-radius:3px}
      `}</style>

      {/* Top nav — Humand style */}
      <div style={{ background: H.white, borderBottom: `1px solid ${H.border}`, padding: "0 24px", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Humand logo style */}
            <div style={{ width: 30, height: 30, borderRadius: 8, background: H.blue, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="6" r="3.5" fill="white" />
                <path d="M2 16c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, color: H.textPrimary, letterSpacing: "-0.02em" }}>humand</span>
            <div style={{ width: 1, height: 18, background: H.border, margin: "0 6px" }} />
            <span style={{ fontSize: 12, color: H.textSecondary, fontWeight: 500 }}>ICP Intelligence</span>
          </div>
          <div style={{ fontSize: 11, color: H.textMuted, background: H.bgPage, padding: "4px 10px", borderRadius: 6 }}>Sales Tool · Abril 2026</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: H.white, borderBottom: `1px solid ${H.border}`, padding: "0 24px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", gap: 2 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "13px 16px", fontSize: 13, fontWeight: tab === t.id ? 600 : 400,
              color: tab === t.id ? H.blue : H.textSecondary,
              background: tab === t.id ? H.blueLight : "transparent",
              border: "none", borderBottom: `2px solid ${tab === t.id ? H.blue : "transparent"}`,
              cursor: "pointer", fontFamily: "inherit", borderRadius: "4px 4px 0 0", transition: "all 0.12s",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "24px 24px 64px" }}>
        {tab === "mercado" && <TabMercado />}
        {tab === "competidores" && <TabCompetidores />}
        {tab === "icp" && <TabICP />}
        {tab === "validador" && <TabValidador />}
      </div>
    </div>
  );
}
