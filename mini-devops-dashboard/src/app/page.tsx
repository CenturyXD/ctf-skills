import {
  Activity,
  Boxes,
  Check,
  ChevronDown,
  CircleDot,
  Cloud,
  Code2,
  Container,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  Gauge,
  LayoutDashboard,
  MoreHorizontal,
  RefreshCw,
  Rocket,
  Server,
  Settings,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";

const services = [
  { name: "web-frontend", type: "Deployment", version: "v1.4.2", pods: "2/2" },
  { name: "products-api", type: "Deployment", version: "v2.1.0", pods: "2/2" },
  { name: "postgresql", type: "StatefulSet", version: "15.4", pods: "1/1" },
];

const pipeline = [
  { label: "Code", detail: "a13bc92", icon: GitCommitHorizontal },
  { label: "Test", detail: "18 passed", icon: Check },
  { label: "Build", detail: "1m 24s", icon: Container },
  { label: "Scan", detail: "0 critical", icon: ShieldCheck },
  { label: "Deploy", detail: "Successful", icon: Rocket },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0d12] text-[#f6f7f9]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 border-r border-white/[0.07] bg-[#0e1117] lg:flex lg:flex-col">
        <div className="flex h-20 items-center gap-3 border-b border-white/[0.07] px-6">
          <div className="grid size-9 place-items-center rounded-lg bg-red-600 shadow-lg shadow-red-900/30">
            <Cloud className="size-5" strokeWidth={2.3} />
          </div>
          <div>
            <p className="font-semibold tracking-tight">Platform One</p>
            <p className="text-xs text-zinc-500">OpenShift Console</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-4 text-sm">
          <p className="px-3 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
            Workspace
          </p>
          <a className="nav-link nav-link-active" href="#">
            <LayoutDashboard className="size-4" /> Overview
          </a>
          <a className="nav-link" href="#services">
            <Boxes className="size-4" /> Workloads
            <span className="ml-auto rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-zinc-400">
              3
            </span>
          </a>
          <a className="nav-link" href="#pipeline">
            <GitBranch className="size-4" /> Pipelines
          </a>
          <a className="nav-link" href="#metrics">
            <Gauge className="size-4" /> Observe
          </a>
          <p className="px-3 pb-2 pt-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
            Manage
          </p>
          <a className="nav-link" href="#">
            <TerminalSquare className="size-4" /> Terminal
          </a>
          <a className="nav-link" href="#">
            <Settings className="size-4" /> Settings
          </a>
        </nav>

        <div className="m-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs text-zinc-500">Namespace quota</span>
            <span className="text-xs font-medium text-zinc-300">42%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full w-[42%] rounded-full bg-red-500" />
          </div>
          <p className="mt-3 text-[11px] text-zinc-600">4.2 of 10 CPU cores</p>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-white/[0.07] bg-[#0b0d12]/90 px-5 backdrop-blur-xl md:px-9">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-lg bg-red-600 lg:hidden">
              <Cloud className="size-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Project</p>
              <button className="flex items-center gap-2 text-sm font-medium">
                devops-lab <ChevronDown className="size-3.5 text-zinc-500" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.08] px-3 py-1.5 text-xs text-emerald-400 sm:flex">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Cluster connected
            </div>
            <button
              aria-label="Refresh dashboard"
              className="grid size-9 place-items-center rounded-lg border border-white/[0.08] text-zinc-400 transition hover:bg-white/[0.05] hover:text-white"
            >
              <RefreshCw className="size-4" />
            </button>
            <div className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-zinc-500 to-zinc-800 text-xs font-semibold ring-2 ring-white/10">
              AD
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-5 py-8 md:px-9 md:py-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-500">
                <CircleDot className="size-3.5 text-red-500" />
                ENVIRONMENT / DEVELOPMENT
              </div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Good morning, Admin
              </h1>
              <p className="mt-2 text-sm text-zinc-500">
                Your applications are running smoothly.
              </p>
            </div>
            <button className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-medium shadow-lg shadow-red-950/30 transition hover:bg-red-500">
              <Rocket className="size-4" /> New deployment
            </button>
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={Boxes} label="Workloads" value="3" detail="All healthy" tone="emerald" />
            <StatCard icon={Server} label="Running pods" value="5 / 5" detail="0 restarts" tone="blue" />
            <StatCard icon={Activity} label="CPU usage" value="1.8" unit="cores" detail="18% of limit" tone="amber" />
            <StatCard icon={Gauge} label="Memory" value="3.2" unit="GiB" detail="32% of limit" tone="violet" />
          </section>

          <section className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_1fr]">
            <div id="services" className="panel overflow-hidden">
              <div className="panel-heading">
                <div>
                  <h2 className="text-sm font-semibold">Application health</h2>
                  <p className="mt-1 text-xs text-zinc-500">Live workloads in devops-lab</p>
                </div>
                <button className="text-xs font-medium text-zinc-400 hover:text-white">View all</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead className="border-y border-white/[0.06] bg-white/[0.018] text-[10px] uppercase tracking-wider text-zinc-600">
                    <tr>
                      <th className="px-5 py-3 font-medium">Workload</th>
                      <th className="px-5 py-3 font-medium">Version</th>
                      <th className="px-5 py-3 font-medium">Pods</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                      <th className="px-5 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.055]">
                    {services.map((service) => (
                      <tr key={service.name} className="transition hover:bg-white/[0.018]">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="grid size-9 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.035] text-zinc-400">
                              <Container className="size-4" />
                            </div>
                            <div>
                              <p className="font-medium text-zinc-200">{service.name}</p>
                              <p className="mt-0.5 text-[11px] text-zinc-600">{service.type}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-zinc-400">{service.version}</td>
                        <td className="px-5 py-4 text-xs text-zinc-400">{service.pods}</td>
                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/[0.08] px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                            <span className="size-1.5 rounded-full bg-emerald-400" /> Healthy
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <MoreHorizontal className="ml-auto size-4 text-zinc-600" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div id="pipeline" className="panel">
              <div className="panel-heading">
                <div>
                  <h2 className="text-sm font-semibold">Latest pipeline</h2>
                  <p className="mt-1 text-xs text-zinc-500">frontend-build-42</p>
                </div>
                <span className="rounded-full bg-emerald-500/[0.08] px-2.5 py-1 text-[11px] font-medium text-emerald-400">Succeeded</span>
              </div>
              <div className="p-5">
                {pipeline.map((step, index) => (
                  <div key={step.label} className="relative flex gap-3 pb-5 last:pb-0">
                    {index < pipeline.length - 1 && (
                      <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-emerald-500/20" />
                    )}
                    <div className="relative z-[1] grid size-8 shrink-0 place-items-center rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-400">
                      <step.icon className="size-3.5" />
                    </div>
                    <div className="flex min-w-0 flex-1 items-center justify-between pt-1.5">
                      <span className="text-xs font-medium text-zinc-300">{step.label}</span>
                      <span className="font-mono text-[11px] text-zinc-600">{step.detail}</span>
                    </div>
                  </div>
                ))}
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] text-zinc-600">
                  <span>Completed 7 min ago</span>
                  <button className="flex items-center gap-1 text-zinc-400 hover:text-white">
                    View run <ExternalLink className="size-3" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section id="metrics" className="mt-5 grid gap-5 lg:grid-cols-3">
            <MetricCard title="Request rate" value="248" unit="req/min" bars={[35, 48, 42, 68, 54, 72, 63, 82, 66, 91, 76, 86]} color="bg-blue-500" />
            <MetricCard title="Response time" value="84" unit="ms p95" bars={[72, 60, 68, 52, 45, 58, 40, 48, 38, 52, 42, 36]} color="bg-violet-500" />
            <div className="panel p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-zinc-500">Current release</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight">v1.4.2</p>
                </div>
                <div className="grid size-9 place-items-center rounded-lg bg-red-500/[0.08] text-red-400">
                  <Code2 className="size-4" />
                </div>
              </div>
              <div className="mt-6 space-y-3 border-t border-white/[0.06] pt-4 text-xs">
                <Detail label="Git commit" value="a13bc92" mono />
                <Detail label="Deployed by" value="admin@platform" />
                <Detail label="Updated" value="7 minutes ago" />
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

type StatCardProps = {
  icon: typeof Boxes;
  label: string;
  value: string;
  unit?: string;
  detail: string;
  tone: "emerald" | "blue" | "amber" | "violet";
};

const tones = {
  emerald: "bg-emerald-500/[0.08] text-emerald-400",
  blue: "bg-blue-500/[0.08] text-blue-400",
  amber: "bg-amber-500/[0.08] text-amber-400",
  violet: "bg-violet-500/[0.08] text-violet-400",
};

function StatCard({ icon: Icon, label, value, unit, detail, tone }: StatCardProps) {
  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-zinc-500">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight">
            {value}
            {unit && <span className="ml-1.5 text-xs font-normal text-zinc-600">{unit}</span>}
          </p>
        </div>
        <div className={`grid size-9 place-items-center rounded-lg ${tones[tone]}`}>
          <Icon className="size-4" />
        </div>
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-[11px] text-zinc-600">
        <span className="size-1.5 rounded-full bg-emerald-400" /> {detail}
      </p>
    </div>
  );
}

function MetricCard({ title, value, unit, bars, color }: { title: string; value: string; unit: string; bars: number[]; color: string }) {
  return (
    <div className="panel p-5">
      <p className="text-xs font-medium text-zinc-500">{title}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        {value}<span className="ml-1.5 text-xs font-normal text-zinc-600">{unit}</span>
      </p>
      <div className="mt-6 flex h-12 items-end gap-1.5">
        {bars.map((height, index) => (
          <div key={`${title}-${index}`} className={`flex-1 rounded-sm ${color} opacity-50 transition-opacity hover:opacity-100`} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[9px] text-zinc-700"><span>12:00</span><span>Now</span></div>
    </div>
  );
}

function Detail({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-zinc-600">{label}</span>
      <span className={mono ? "font-mono text-zinc-400" : "text-zinc-400"}>{value}</span>
    </div>
  );
}
