import Link from "next/link";

const menuItems = [
  { label: "首页", href: "/dashboard", active: true },
  { label: "采集任务", href: "#" },
  { label: "内容库", href: "#" },
  { label: "事件库", href: "#" },
  { label: "时间轴分析", href: "#" },
  { label: "报告中心", href: "#" },
  { label: "系统设置", href: "#" },
];

export function AppSidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col bg-slate-950 text-white">
      <div className="border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 shadow-lg shadow-blue-600/30">
            <ShieldIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight">
              OpenIntel Collector
            </p>
            <p className="text-xs text-slate-400">开源情报采集系统</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={
              item.active
                ? "flex items-center rounded-md bg-blue-600 px-3 py-2.5 text-sm font-medium text-white shadow-sm shadow-blue-600/20"
                : "flex items-center rounded-md px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            }
          >
            <span className="mr-3 grid h-5 w-5 place-items-center">
              <span className="h-2 w-2 rounded-full bg-current opacity-80" />
            </span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-white/10 px-6 py-4 text-xs leading-6 text-slate-400">
        <p>系统状态：正常运行</p>
        <p>版本：v1.0.0</p>
      </div>
    </aside>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2 4 6v6c0 5.25 3.4 8.8 8 10 4.6-1.2 8-4.75 8-10V6l-8-4Zm0 4.2 4.6 2.3V12c0 3.1-1.65 5.35-4.6 6.55V6.2Z" />
    </svg>
  );
}
