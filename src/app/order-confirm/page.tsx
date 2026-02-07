"use client";
import { CreditCard, ChevronLeft, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function OrderConfirmPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-500 mb-8 hover:text-blue-600 transition font-bold">
          <ChevronLeft size={20} /> 返回修改报价
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white p-8 rounded-[2rem] shadow-xl border">
            <h2 className="text-2xl font-black mb-6 text-slate-800">确认报价订单</h2>
            <div className="space-y-4 mb-8">
              {[
                { name: '钢结构构件加工', price: 30 },
                { name: '电力电缆敷设', price: 50 },
                { name: '体育馆座椅安装', price: 100 }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-slate-50">
                  <span className="font-bold text-slate-700">{item.name}</span>
                  <span className="font-mono font-bold">¥{item.price}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 p-4 border-2 border-blue-600 rounded-2xl bg-blue-50 text-blue-700 font-bold">
                <CreditCard size={18}/> 微信支付
              </button>
              <button className="p-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-600">
                支付宝
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl h-fit">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">实付款金额</p>
            <h3 className="text-4xl font-black mt-2 text-emerald-400">¥180</h3>
            <div className="mt-8 space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                支付后正万华造价工程师将在2小时内联系您。
              </p>
              <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 py-4 rounded-xl font-black transition">
                立即支付
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}