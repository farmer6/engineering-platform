"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation'; // 引入路由
import { FileText, Download, Calculator, Plus, Trash2, ShieldCheck, HardHat, Zap, Building2, ShoppingCart, Lock } from 'lucide-react';

// --- 修复：将数据定义为静态，避免水合冲突 ---
const STATIC_FILES = [
  { cat: '钢结构', name: '钢结构焊缝无损检测记录表(通用).xlsx', size: '45KB' },
  { cat: '电力工程', name: '10KV配电室高压柜停电检修倒闸操作票.pdf', size: '88KB' },
  { cat: '体育馆', name: '体育场馆运动木地板龙骨减震系统结构图.dwg', size: '5.8MB' },
  { cat: '市政工程', name: '市政道路雨污水管网闭水试验记录表.xlsx', size: '32KB' },
  // ... 更多真实数据可在此静态罗列
];

const PROJECT_TYPES = ['钢结构构件加工', '电力电缆敷设', '体育馆座椅安装', '设备安装调试', '道路标线施工', '工程咨询服务'];
const PRICE_OPTIONS = [10, 30, 50, 100];

export default function EngineeringHomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false); // 解决水合问题的开关
  const [activeTag, setActiveTag] = useState('全部资料');
  
  // 严格匹配截图默认值
  const [rows, setRows] = useState([
    { id: 1, type: '钢结构构件加工', price: 30, qty: 1 },
    { id: 2, type: '电力电缆敷设', price: 50, qty: 1 },
    { id: 3, type: '体育馆座椅安装', price: 100, qty: 1 }
  ]);

  useEffect(() => {
    setMounted(true); // 组件挂载后再显示动态内容
  }, []);

  const totalAmount = useMemo(() => rows.reduce((sum, row) => sum + (row.price * row.qty), 0), [rows]);

  // 处理跳转逻辑
  const handleOrderSubmit = () => {
    // 这里可以将当前 rows 数据存入 localStorage 或 URL 参数
    localStorage.setItem('current_order', JSON.stringify(rows));
    router.push('/order-confirm'); 
  };

  const handleVipClick = () => {
    router.push('/vip');
  };

  if (!mounted) return null; // 防止水合错误引发的闪烁

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* 导航栏 */}
      <nav className="bg-white border-b px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white"><Building2 size={24} /></div>
          <span className="text-xl font-black text-slate-800">正万华工程云服务</span>
        </div>
        <button 
          onClick={handleVipClick}
          className="bg-amber-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:shadow-lg transition"
        >
          开通 VIP
        </button>
      </nav>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-10">
        
        {/* 左侧：网盘 */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3"><HardHat className="text-blue-600" /> 行业资料网盘</h2>
          <div className="bg-white rounded-3xl shadow-xl border overflow-hidden flex flex-col h-[650px]">
            <div className="p-4 bg-slate-50/50 flex gap-2 overflow-x-auto border-b">
              {['全部资料', '钢结构', '电力工程', '体育馆', '市政工程'].map((tag) => (
                <button key={tag} onClick={() => setActiveTag(tag)} className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition ${activeTag === tag ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 border'}`}>
                  {tag}
                </button>
              ))}
            </div>
            <div className="overflow-y-auto flex-1 divide-y divide-slate-50">
              {STATIC_FILES.filter(f => activeTag === '全部资料' || f.cat === activeTag).map((file, i) => (
                <div key={i} className="p-4 flex items-center justify-between group">
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 shrink-0"><FileText size={20} /></div>
                    <div className="overflow-hidden">
                      <h4 className="text-sm font-bold text-slate-700 truncate">{file.name}</h4>
                      <p className="text-[10px] text-amber-600 font-black flex items-center gap-0.5 mt-1"><Lock size={10}/> VIP 专享 · {file.size}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：报价平台 */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3"><Zap className="text-amber-500" fill="currentColor" /> 智能报价台</h2>
          <div className="bg-white rounded-3xl shadow-2xl border-2 border-slate-900 p-8">
            <div className="space-y-4">
              {rows.map((row, index) => (
                <div key={row.id} className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-6">
                    <select className="w-full bg-slate-50 border p-3.5 rounded-2xl text-sm font-bold outline-none"
                      value={row.type} onChange={(e) => setRows(rows.map(r => r.id === row.id ? {...r, type: e.target.value} : r))}>
                      {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="col-span-3">
                    <select className="w-full bg-slate-50 border p-3.5 rounded-2xl text-sm font-mono font-bold text-center outline-none"
                      value={row.price} onChange={(e) => setRows(rows.map(r => r.id === row.id ? {...r, price: Number(e.target.value)} : r))}>
                      {PRICE_OPTIONS.map(p => <option key={p} value={p}>¥{p}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <input type="number" className="w-full bg-slate-50 border p-3.5 rounded-2xl text-sm font-bold text-center"
                      min="1" value={row.qty} onChange={(e) => setRows(rows.map(r => r.id === row.id ? {...r, qty: Number(e.target.value)} : r))} />
                  </div>
                  <div className="col-span-1">
                    <button onClick={() => setRows(rows.filter(r => r.id !== row.id))} className="text-slate-300 hover:text-red-500"><Trash2 size={20} /></button>
                  </div>
                </div>
              ))}

              <div className="mt-12 p-8 bg-slate-900 rounded-[2.5rem] text-white flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">订单预估总额</p>
                  <h3 className="text-5xl font-black mt-2 text-emerald-400">¥{totalAmount.toLocaleString()}</h3>
                </div>
                <button 
                  onClick={handleOrderSubmit}
                  className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-10 py-5 rounded-2xl font-black flex items-center justify-center gap-3 active:scale-95 transition"
                >
                  <ShoppingCart size={24} /> <span className="text-lg">提交报价订单</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}