"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Bell,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Wallet,
  AlertTriangle,
  RefreshCw,
  Database,
  Server,
  Scale,
  Users,
  Calculator,
  Activity,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Line,
} from "recharts";

const priceCards = [
  { asset: "금(g)", price: "145,320", change: "+1.82%", ref: "142,720", gap: "+2,600", positive: true },
  { asset: "은(g)", price: "1,820", change: "-0.64%", ref: "1,860", gap: "-40", positive: false },
  { asset: "플래티넘(g)", price: "48,920", change: "+0.91%", ref: "48,150", gap: "+770", positive: true },
  { asset: "팔라듐(g)", price: "52,410", change: "+2.14%", ref: "51,120", gap: "+1,290", positive: true },
  { asset: "구리(kg)", price: "13,840", change: "+0.38%", ref: "13,780", gap: "+60", positive: true },
  { asset: "니켈(kg)", price: "24,120", change: "-1.10%", ref: "24,680", gap: "-560", positive: false },
  { asset: "주석(kg)", price: "41,670", change: "+0.55%", ref: "41,220", gap: "+450", positive: true },
];

const tradeTrend = [
  { name: "03/01", amount: 8.2, revenue: 0.22 },
  { name: "03/02", amount: 8.8, revenue: 0.24 },
  { name: "03/03", amount: 9.4, revenue: 0.25 },
  { name: "03/04", amount: 10.1, revenue: 0.28 },
  { name: "03/05", amount: 9.8, revenue: 0.27 },
  { name: "03/06", amount: 11.2, revenue: 0.31 },
  { name: "03/07", amount: 12.4, revenue: 0.34 },
  { name: "03/08", amount: 11.7, revenue: 0.32 },
  { name: "03/09", amount: 13.1, revenue: 0.36 },
];

const assetTradeData = {
  day: [
    { name: "금", value: 42 },
    { name: "은", value: 18 },
    { name: "플래티넘", value: 14 },
    { name: "팔라듐", value: 11 },
    { name: "구리", value: 7 },
    { name: "니켈", value: 5 },
    { name: "주석", value: 3 },
  ],
  week: [
    { name: "금", value: 39 },
    { name: "은", value: 20 },
    { name: "플래티넘", value: 15 },
    { name: "팔라듐", value: 12 },
    { name: "구리", value: 8 },
    { name: "니켈", value: 4 },
    { name: "주석", value: 2 },
  ],
  month: [
    { name: "금", value: 36 },
    { name: "은", value: 22 },
    { name: "플래티넘", value: 16 },
    { name: "팔라듐", value: 13 },
    { name: "구리", value: 7 },
    { name: "니켈", value: 4 },
    { name: "주석", value: 2 },
  ],
};

const compareRows = [
  { period: "금일", totalAmount: "₩13.1억", quoteAmount: "₩8.4억", baseAmount: "₩4.7억", totalSales: "₩3,620만", feeSales: "₩1,420만", tradingProfit: "₩1,990만", creditFee: "₩210만", creditAmount: "₩2.4억", creditCount: "28건" },
  { period: "전일", totalAmount: "₩11.7억", quoteAmount: "₩7.6억", baseAmount: "₩4.1억", totalSales: "₩3,210만", feeSales: "₩1,260만", tradingProfit: "₩1,770만", creditFee: "₩180만", creditAmount: "₩2.1억", creditCount: "24건" },
  { period: "금주", totalAmount: "₩64.6억", quoteAmount: "₩41.3억", baseAmount: "₩23.3억", totalSales: "₩1.71억", feeSales: "₩6,540만", tradingProfit: "₩9,540만", creditFee: "₩1,020만", creditAmount: "₩10.8억", creditCount: "135건" },
  { period: "전주", totalAmount: "₩58.9억", quoteAmount: "₩37.1억", baseAmount: "₩21.8억", totalSales: "₩1.56억", feeSales: "₩5,980만", tradingProfit: "₩8,700만", creditFee: "₩920만", creditAmount: "₩9.9억", creditCount: "122건" },
  { period: "금월", totalAmount: "₩112.8억", quoteAmount: "₩71.6억", baseAmount: "₩41.2억", totalSales: "₩2.98억", feeSales: "₩1.13억", tradingProfit: "₩1.67억", creditFee: "₩1,840만", creditAmount: "₩19.4억", creditCount: "241건" },
  { period: "전월", totalAmount: "₩104.1억", quoteAmount: "₩65.8억", baseAmount: "₩38.3억", totalSales: "₩2.75억", feeSales: "₩1.05억", tradingProfit: "₩1.53억", creditFee: "₩1,690만", creditAmount: "₩17.8억", creditCount: "226건" },
];

const alerts = [
  { title: "외상거래 금액 급증", desc: "금일 외상거래 금액이 전일 대비 14.3% 증가했습니다." },
  { title: "금 시세 Gap 확대", desc: "금(g) 시세 Gap이 기준가 대비 +1.82%입니다." },
];

const pieColors = ["#0f172a", "#334155", "#64748b", "#94a3b8", "#cbd5e1", "#e2e8f0", "#f1f5f9"];

const holdingValuation = {
  service: {
    title: "보유자산 평가",
    description: "서비스 전체 보유 자산을 기준가 기준으로 평가",
    totalValue: "₩58.4억",
    serviceTotal: "₩17.46억",
    companyTotal: "₩10.27억",
    items: [
      { asset: "금", serviceWeight: "8,420.0g", companyWeight: "5,240.0g", refPrice: "₩142,720/g", serviceValue: "₩12.02억", companyValue: "₩7.48억" },
      { asset: "은", serviceWeight: "6,180.0g", companyWeight: "2,940.0g", refPrice: "₩1,860/g", serviceValue: "₩1,149만", companyValue: "₩547만" },
      { asset: "플래티넘", serviceWeight: "2,140.0g", companyWeight: "940.0g", refPrice: "₩48,150/g", serviceValue: "₩1.03억", companyValue: "₩4,526만" },
      { asset: "팔라듐", serviceWeight: "2,002.5g", companyWeight: "745.0g", refPrice: "₩51,120/g", serviceValue: "₩1.02억", companyValue: "₩3,808만" },
      { asset: "구리", serviceWeight: "1,480kg", companyWeight: "760kg", refPrice: "₩13,780/kg", serviceValue: "₩2,039만", companyValue: "₩1,047만" },
      { asset: "니켈", serviceWeight: "920kg", companyWeight: "520kg", refPrice: "₩24,680/kg", serviceValue: "₩2,271만", companyValue: "₩1,283만" },
      { asset: "주석", serviceWeight: "880kg", companyWeight: "460kg", refPrice: "₩41,220/kg", serviceValue: "₩3,627만", companyValue: "₩1,896만" },
    ],
  },
};

const memberStats = {
  newMembers: { today: "24명", week: "132명", month: "418명" },
  cumulativeMembers: "12,480명",
  activeTraders: "2,184명",
  dau: "1,126명",
  mau: "6,842명",
};

const averageTradeAmounts = [
  { label: "전체 회원 기준", value: "₩90.4만" },
  { label: "MAU 기준", value: "₩164.9만" },
  { label: "실거래 회원 기준", value: "₩517.6만" },
  { label: "거래건수 기준", value: "₩102.8만" },
];

function StatCard({ title, value, sub, icon: Icon, weekValue, monthValue }) {
  return (
    <Card className="rounded-2xl border-0 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm text-slate-500">{title}</p>
            <div className="mt-2 flex items-end gap-3">
              <p className="text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
              <div className="mb-1 flex flex-col gap-1 text-xs text-slate-500 sm:flex-row sm:gap-3">
                <div><span className="mr-1">금주</span><span className="font-medium text-slate-700">{weekValue}</span></div>
                <div><span className="mr-1">금월</span><span className="font-medium text-slate-700">{monthValue}</span></div>
              </div>
            </div>
            <p className="mt-1 text-xs text-slate-500">{sub}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function HoldingCard({ section }) {
  return (
    <Card className="rounded-3xl border-0 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Scale className="h-5 w-5" /> {section.title}
            </CardTitle>
            <p className="mt-1 text-sm text-slate-500">{section.description}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 px-4 py-3 text-right">
            <p className="text-xs text-slate-500">평가액</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{section.totalValue}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="pb-3 pr-4 font-medium">자산</th>
                <th className="pb-3 pr-4 font-medium">서비스 보유량</th>
                <th className="pb-3 pr-4 font-medium">회사 보유량</th>
                <th className="pb-3 pr-4 font-medium">기준가</th>
                <th className="pb-3 pr-4 font-medium">서비스 평가액</th>
                <th className="pb-3 font-medium">회사 평가액</th>
              </tr>
            </thead>
            <tbody>
              {section.items.map((row, idx) => (
                <tr key={row.asset} className={idx !== section.items.length - 1 ? "border-b border-slate-100" : ""}>
                  <td className="py-4 pr-4 font-medium text-slate-900">{row.asset}</td>
                  <td className="py-4 pr-4">{row.serviceWeight}</td>
                  <td className="py-4 pr-4">{row.companyWeight}</td>
                  <td className="py-4 pr-4">{row.refPrice}</td>
                  <td className="py-4 pr-4">{row.serviceValue}</td>
                  <td className="py-4">{row.companyValue}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-slate-300 bg-slate-50 font-semibold">
                <td className="py-3 pr-4">합계</td>
                <td />
                <td />
                <td />
                <td className="py-3 pr-4">{section.serviceTotal}</td>
                <td className="py-3">{section.companyTotal}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardScreen() {
  const [period, setPeriod] = useState("day");

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Badge className="rounded-full bg-slate-900 px-3 py-1 text-white">Public Dashboard</Badge>
              <Badge variant="outline" className="rounded-full">10분 주기 업데이트</Badge>
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">서비스 운영 대시보드</h1>
            <p className="mt-1 text-sm text-slate-500">거래현황 · 매출현황 · 자산현황</p>
          </div>
          <div className="grid gap-2 text-sm text-slate-600">
            <div className="flex items-center gap-2"><RefreshCw className="h-4 w-4" /> 마지막 갱신: 2026-03-09 14:20</div>
            <div className="flex items-center gap-2"><Database className="h-4 w-4" /> 데이터: Legacy 시스템</div>
            <div className="flex items-center gap-2"><Server className="h-4 w-4" /> dashboard.company.com</div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="금일 거래금액" value="₩13.1억" weekValue="₩64.6억" monthValue="₩112.8억" sub="전일 대비 +12.0%" icon={BarChart3} />
          <StatCard title="금일 매출" value="₩3,620만" weekValue="₩1.71억" monthValue="₩2.98억" sub="전일 대비 +12.8%" icon={TrendingUp} />
          <StatCard title="총 보유자산" value="₩58.4억" weekValue="₩57.9억" monthValue="₩56.8억" sub="기준가 기준 평가액" icon={Wallet} />
          <StatCard title="금일 트랜젝션" value="1,284건" weekValue="6,842건" monthValue="12,418건" sub="거래 체결건수 기준 (전일 대비 +6.4%)" icon={Activity} />
        </div>

        <div className="grid gap-4 xl:grid-cols-[2fr,1fr]">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader><CardTitle className="text-lg">자산 시세 모니터링</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {priceCards.map((item) => (
                  <div key={item.asset} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900">{item.asset}</p>
                      <Badge variant="outline" className={item.positive ? "text-emerald-700" : "text-rose-700"}>
                        {item.positive ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                        {item.change}
                      </Badge>
                    </div>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">₩{item.price}</p>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-500">
                      <div className="rounded-xl bg-white p-2">기준가<br /><span className="text-sm font-medium text-slate-800">₩{item.ref}</span></div>
                      <div className="rounded-xl bg-white p-2">시세 Gap<br /><span className={`text-sm font-medium ${item.positive ? "text-emerald-700" : "text-rose-700"}`}>{item.gap}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Bell className="h-5 w-5" /> 서비스 알림</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((alert) => (
                <Alert key={alert.title} className="rounded-2xl border-slate-200">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle className="text-sm">{alert.title}</AlertTitle>
                  <AlertDescription className="text-xs text-slate-500">{alert.desc}</AlertDescription>
                </Alert>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl border-0 shadow-sm">
          <CardHeader><CardTitle className="text-lg">기간별 거래현황</CardTitle></CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1280px] text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-slate-500">
                    <th rowSpan={2} className="pb-3 pr-4 font-medium align-bottom">구분</th>
                    <th colSpan={3} className="pb-3 pr-4 text-center font-medium">거래금액</th>
                    <th colSpan={4} className="pb-3 pr-4 text-center font-medium">매출</th>
                    <th rowSpan={2} className="pb-3 pr-4 font-medium align-bottom">외상거래금액</th>
                    <th rowSpan={2} className="pb-3 font-medium align-bottom">외상거래건수</th>
                  </tr>
                  <tr className="border-b border-slate-200 text-left text-slate-500">
                    <th className="py-3 pr-4 font-medium">합계</th>
                    <th className="py-3 pr-4 font-medium">호가거래</th>
                    <th className="py-3 pr-4 font-medium">기준가거래</th>
                    <th className="py-3 pr-4 font-medium">합계</th>
                    <th className="py-3 pr-4 font-medium">거래수수료</th>
                    <th className="py-3 pr-4 font-medium">판매수익</th>
                    <th className="py-3 pr-4 font-medium">외상거래수수료</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, idx) => {
                    const highlight = row.period === "금일" || row.period === "금주" || row.period === "금월";
                    return (
                      <tr key={row.period} className={`${highlight ? "bg-amber-50" : ""} ${idx !== compareRows.length - 1 ? "border-b border-slate-100" : ""}`}>
                        <td className="py-4 pr-4 font-medium text-slate-900">{row.period}</td>
                        <td className="py-4 pr-4">{row.totalAmount}</td>
                        <td className="py-4 pr-4">{row.quoteAmount}</td>
                        <td className="py-4 pr-4">{row.baseAmount}</td>
                        <td className="py-4 pr-4">{row.totalSales}</td>
                        <td className="py-4 pr-4">{row.feeSales}</td>
                        <td className="py-4 pr-4">{row.tradingProfit}</td>
                        <td className="py-4 pr-4">{row.creditFee}</td>
                        <td className="py-4 pr-4">{row.creditAmount}</td>
                        <td className="py-4">{row.creditCount}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 xl:grid-cols-[1.5fr,1fr]">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader><CardTitle className="text-lg">거래 추이</CardTitle></CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tradeTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="amount" fill="#0f172a" name="거래금액(억)" />
                    <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#ef4444" strokeWidth={3} name="매출(억)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">자산별 거래 비중</CardTitle>
                <div className="flex gap-2 text-xs">
                  <button onClick={() => setPeriod("day")} className={`rounded px-2 py-1 ${period === "day" ? "bg-slate-900 text-white" : "bg-slate-200"}`}>일</button>
                  <button onClick={() => setPeriod("week")} className={`rounded px-2 py-1 ${period === "week" ? "bg-slate-900 text-white" : "bg-slate-200"}`}>주</button>
                  <button onClick={() => setPeriod("month")} className={`rounded px-2 py-1 ${period === "month" ? "bg-slate-900 text-white" : "bg-slate-200"}`}>월</button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={assetTradeData[period]} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={3}>
                      {assetTradeData[period].map((entry, index) => (
                        <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600">
                {assetTradeData[period].map((item, index) => (
                  <div key={item.name} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: pieColors[index % pieColors.length] }} />
                    <span className="font-medium text-slate-700">{item.name}</span>
                    <span className="ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <HoldingCard section={holdingValuation.service} />

        <div className="grid gap-4 xl:grid-cols-[1.2fr,0.8fr]">
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Users className="h-5 w-5" /> 회원현황</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                <div className="rounded-2xl bg-slate-50 p-4 xl:col-span-2">
                  <p className="text-sm text-slate-500">신규회원</p>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
                    <div className="rounded-xl bg-white p-3"><p className="text-xs text-slate-500">오늘</p><p className="mt-1 text-lg font-semibold text-slate-900">{memberStats.newMembers.today}</p></div>
                    <div className="rounded-xl bg-white p-3"><p className="text-xs text-slate-500">금주</p><p className="mt-1 text-lg font-semibold text-slate-900">{memberStats.newMembers.week}</p></div>
                    <div className="rounded-xl bg-white p-3"><p className="text-xs text-slate-500">금월</p><p className="mt-1 text-lg font-semibold text-slate-900">{memberStats.newMembers.month}</p></div>
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">누적회원</p><p className="mt-3 text-2xl font-semibold text-slate-900">{memberStats.cumulativeMembers}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">실거래회원</p><p className="mt-3 text-2xl font-semibold text-slate-900">{memberStats.activeTraders}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">DAU(-1day)</p><p className="mt-3 text-2xl font-semibold text-slate-900">{memberStats.dau}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">MAU(-1day)</p><p className="mt-3 text-2xl font-semibold text-slate-900">{memberStats.mau}</p></div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><Calculator className="h-5 w-5" /> 평균거래금액</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {averageTradeAmounts.map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                    <span className="text-sm text-slate-600">{item.label}</span>
                    <span className="text-xl font-semibold text-slate-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}