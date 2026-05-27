import { AppLayout } from "@/components/layout/app-layout";

const stats = [
  { label: "今日采集数量", value: "1,245", trend: "较昨日 +23.5%" },
  { label: "新增重要素材", value: "86", trend: "较昨日 +12.2%" },
  { label: "待审核素材", value: "312", trend: "较昨日 -5.1%" },
  { label: "采集失败任务", value: "7", trend: "较昨日 +16.7%" },
  { label: "已配置来源数", value: "128", trend: "较昨日 +3.2%" },
];

const latestContents = [
  ["以色列空袭叙利亚境内目标", "Al Jazeera", "10分钟前"],
  ["美军在红海拦截多枚胡塞武装导弹", "USNI News", "25分钟前"],
  ["俄军在顿涅茨克推进并控制新区域", "RIA Novosti", "35分钟前"],
  ["北约将在波罗的海举行大规模军演", "NATO.int", "1小时前"],
  ["中国发布新型防空导弹系统公开信息", "国防部官网", "1小时前"],
];

const events = [
  ["1", "以色列与伊朗紧张局势升级", "高", "10分钟前"],
  ["2", "俄乌战局最新动态", "高", "35分钟前"],
  ["3", "红海航运安全危机", "中", "1小时前"],
  ["4", "台海局势持续变化", "中", "2小时前"],
  ["5", "朝鲜半岛军事动态", "低", "3小时前"],
];

const topics = [
  "以色列空袭行动背后的战略意图分析",
  "红海危机对全球航运和能源市场的影响",
  "俄乌战争最新战况与未来走向预测",
  "台海局势变化对地区安全格局的影响",
  "中东地区军备竞赛现状与发展趋势",
];

export default function DashboardPage() {
  return (
    <AppLayout>
      <section className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">
              情报采集驾驶舱
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              实时掌握系统运行状态与情报动态
            </p>
          </div>
          <p className="text-sm text-slate-500">最后更新：2024-05-20 10:30:45</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {stats.map((item) => (
            <article
              key={item.label}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
              <p className="mt-4 text-3xl font-semibold text-slate-950">
                {item.value}
              </p>
              <p className="mt-3 text-sm text-emerald-600">{item.trend}</p>
            </article>
          ))}
        </div>

        <div className="grid gap-4 xl:grid-cols-[1fr_1fr_1fr_1.25fr]">
          <Panel title="来源类型分布">
            <div className="flex items-center gap-6">
              <div className="h-36 w-36 rounded-full bg-[conic-gradient(#2563eb_0_39%,#f97316_39%_67%,#7c3aed_67%_82%,#22c55e_82%_100%)] p-8">
                <div className="grid h-full w-full place-items-center rounded-full bg-white text-center text-sm font-semibold text-slate-700">
                  总计
                  <br />
                  128
                </div>
              </div>
              <Legend
                items={[
                  ["RSS源", "45"],
                  ["新闻网站", "50"],
                  ["智库报告", "18"],
                  ["社交媒体", "15"],
                ]}
              />
            </div>
          </Panel>

          <Panel title="主题分类分布">
            <div className="flex items-center gap-6">
              <div className="h-36 w-36 rounded-full bg-[conic-gradient(#2563eb_0_36%,#8b5cf6_36%_59%,#db2777_59%_74%,#f59e0b_74%_87%,#14b8a6_87%_100%)] p-8">
                <div className="grid h-full w-full place-items-center rounded-full bg-white text-center text-sm font-semibold text-slate-700">
                  总计
                  <br />
                  1,245
                </div>
              </div>
              <Legend
                items={[
                  ["军事冲突", "35.6%"],
                  ["军备动态", "22.4%"],
                  ["国际关系", "15.3%"],
                  ["地缘政治", "13.2%"],
                ]}
              />
            </div>
          </Panel>

          <Panel title="国家/地区热度">
            <div className="space-y-3">
              {[
                ["中东地区", "285", "92%"],
                ["乌克兰", "246", "82%"],
                ["俄罗斯", "198", "68%"],
                ["中国", "158", "54%"],
                ["美国", "142", "48%"],
              ].map(([name, value, width]) => (
                <div key={name} className="grid grid-cols-[70px_1fr_42px] items-center gap-3 text-sm">
                  <span className="text-slate-600">{name}</span>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-blue-600" style={{ width }} />
                  </div>
                  <span className="text-right text-slate-500">{value}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="关键词热度排行">
            <div className="flex min-h-36 flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
              {[
                ["无人机", "text-4xl text-blue-600"],
                ["空袭", "text-2xl text-amber-500"],
                ["军事冲突", "text-xl text-orange-500"],
                ["导弹", "text-lg text-emerald-600"],
                ["防空系统", "text-lg text-sky-600"],
                ["以色列", "text-xl text-green-600"],
                ["中东局势", "text-base text-amber-600"],
              ].map(([word, className]) => (
                <span key={word} className={`font-semibold ${className}`}>
                  {word}
                </span>
              ))}
            </div>
          </Panel>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.15fr_1fr_0.95fr]">
          <Panel title="最新采集内容">
            <div className="divide-y divide-slate-100">
              {latestContents.map(([title, source, time]) => (
                <div key={title} className="grid grid-cols-[1fr_110px_78px] gap-3 py-3 text-sm">
                  <span className="truncate text-slate-800">{title}</span>
                  <span className="truncate text-slate-500">{source}</span>
                  <span className="text-right text-slate-500">{time}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="重点关注事件">
            <div className="divide-y divide-slate-100">
              {events.map(([rank, title, level, time]) => (
                <div key={title} className="grid grid-cols-[28px_1fr_34px_78px] items-center gap-3 py-3 text-sm">
                  <span className="grid h-6 w-6 place-items-center rounded bg-blue-100 text-xs font-semibold text-blue-700">
                    {rank}
                  </span>
                  <span className="truncate text-slate-800">{title}</span>
                  <span className="rounded border border-amber-300 px-1.5 py-0.5 text-center text-xs text-amber-600">
                    {level}
                  </span>
                  <span className="text-right text-slate-500">{time}</span>
                </div>
              ))}
            </div>
          </Panel>

          <div className="space-y-4">
            <Panel title="今日推荐选题">
              <ul className="space-y-3 text-sm text-slate-700">
                {topics.map((topic) => (
                  <li key={topic} className="flex gap-2">
                    <span className="text-orange-500">●</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="采集异常提示">
              <ul className="space-y-3 text-sm text-slate-700">
                <li>● RSS源“国防新闻周报”无法连接</li>
                <li>● PDF源“某智库报告”下载超时</li>
                <li>● 来源“某军事论坛”连续 3 次采集失败</li>
              </ul>
            </Panel>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-950">{title}</h3>
        <span className="text-sm text-blue-600">更多</span>
      </div>
      {children}
    </section>
  );
}

function Legend({ items }: { items: Array<[string, string]> }) {
  return (
    <div className="min-w-0 flex-1 space-y-3 text-sm">
      {items.map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-3">
          <span className="truncate text-slate-600">{label}</span>
          <span className="font-medium text-slate-900">{value}</span>
        </div>
      ))}
    </div>
  );
}
