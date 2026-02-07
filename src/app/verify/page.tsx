"use client";
import { Upload, Building2, FileCheck, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function VerifyPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-12">
      <div className="max-w-3xl mx-auto">
        <button onClick={() => router.back()} className="mb-8 flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 transition">
          <ArrowLeft size={20} /> 返回方案选择
        </button>

        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-black text-slate-900">企业实名认证</h2>
            <p className="text-slate-400 text-sm mt-2 font-bold">认证通过后可享受对公结算、批量开票及5个子账号共享特权</p>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">企业全称</label>
                <input className="w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold text-sm" placeholder="需与营业执照一致" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">统一社会信用代码</label>
                <input className="w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold text-sm" placeholder="18位信用代码" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">上传营业执照副本</label>
              <div className="border-2 border-dashed border-slate-200 rounded-[2rem] p-12 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition cursor-pointer group">
                <Upload size={40} className="text-slate-300 group-hover:text-blue-600 mb-4 transition" />
                <p className="text-sm font-bold text-slate-500">点击或拖拽文件上传</p>
                <p className="text-[10px] text-slate-400 mt-1">支持 JPG, PNG, PDF (最大 10MB)</p>
              </div>
            </div>

            <button type="button" onClick={() => router.push('/')} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl hover:bg-slate-800 transition active:scale-[0.98]">
              提交认证申请
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}