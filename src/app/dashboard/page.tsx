"use client";
import { Clock, Download, FileText, ChevronRight, Settings } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* 侧边导航 */}
      <aside className="w-full md:w-64 bg-white border-r p-6 flex flex-col gap-8">
        <div className="font-black text-xl text-blue-600">个人管理中心</div>
        <nav className="space-y-2">
          {['我的资产', '历史订单', '报价模板', '账号设置'].map((item, i) => (
            <button key={i} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition ${i === 0 ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
              {item}
            </button>
          ))}
        </nav>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 p-6 md:p-12 space-y-10">
        {/* 已购资料库 */}
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-slate-800">已购资料库</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="bg-blue-50 w-10 h-10 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  <FileText size={20} />
                </div>
                <h4 className="font-bold text-slate-700 text-sm mb-1">2026钢结构工程预算标准 v2.0</h4>
                <p className="text-xs text-slate-400 mb-4">购买时间：2026-02-01</p>
                <button className="flex items-center gap-2 text-xs font-black text-blue-600">
                  <Download size={14} /> 再次下载
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 历史报价单 */}
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-slate-800">历史报价单记录</h2>
          <div className="bg-white rounded-[2rem] border overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <tr>
                  <th className="p-5">项目名称</th>
                  <th className="p-5 text-center">总额</th>
                  <th className="p-5 text-center">状态</th>
                  <th className="p-5 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm font-bold">
                {[
                  { name: '滨海体育馆座椅安装工程', price: '1,280', status: '已支付' },
                  { name: '10KV电力线路迁改项目', price: '3,450', status: '审核中' }
                ].map((order, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition">
                    <td className="p-5 text-slate-700">{order.name}</td>
                    <td className="p-5 text-center font-mono">¥{order.price}</td>
                    <td className="p-5 text-center">
                      <span className={`px-2 py-1 rounded text-[10px] ${order.status === '已支付' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-5 text-right text-blue-600 cursor-pointer hover:underline">查看详情</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}