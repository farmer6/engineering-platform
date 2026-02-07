"use client";

import React, { useState, useEffect } from 'react';
import { User, Lock, ArrowRight, ShieldCheck, Download, HardHat, Calculator, ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isLogin, setIsLogin] = useState(true); // 切换登录与注册状态

  // 确保客户端挂载后再渲染，防止 Hydration Error
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-4 md:p-6">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-[2.5rem] md:rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
        
        {/* 左侧：VIP 权益品牌区 */}
        <div className="bg-slate-900 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <button 
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition mb-12 text-sm font-bold"
            >
              <ChevronLeft size={18} /> 返回工作台
            </button>
            
            <div className="bg-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-900/50">
              <HardHat size={28} />
            </div>
            
            <h2 className="text-3xl font-black mb-8 leading-tight">
              加入正万华 VIP<br/>
              <span className="text-blue-400">高效解锁</span> 行业核心资源
            </h2>
            
            <ul className="space-y-6">
              {[
                { icon: <Download size={18}/>, text: '2026最新工程规范与标准全库下载' },
                { icon: <ShieldCheck size={18}/>, text: '造价工程师一对一订单审核服务' },
                { icon: <Calculator size={18}/>, text: '无限量保存报价单模板与历史记录' }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-slate-300">
                  <span className="text-emerald-400 shrink-0">{item.icon}</span>
                  <span className="text-sm font-bold tracking-wide">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 text-[10px] text-slate-500 relative z-10 font-medium">
            © 2026 正万华工程造价咨询有限公司 · 专业造价服务
          </div>

          {/* 装饰性底纹 */}
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>
        </div>

        {/* 右侧：交互表单区 */}
        <div className="p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10">
            <h3 className="text-2xl font-black text-slate-800">
              {isLogin ? '欢迎回来' : '开启专业之旅'}
            </h3>
            <p className="text-slate-400 text-sm mt-2 font-bold">
              {isLogin ? '请登录您的工程师账号以继续' : '注册正万华账号，立享基础行业资料预览'}
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">
                手机号码
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="tel"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition font-bold text-slate-700" 
                  placeholder="请输入11位手机号" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between px-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  {isLogin ? '登录密码' : '设置密码'}
                </label>
                {isLogin && (
                  <button type="button" className="text-[10px] font-bold text-blue-600 hover:underline">
                    获取验证码登录
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="password" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition font-bold text-slate-700" 
                  placeholder={isLogin ? '请输入访问密码' : '请设置6-16位密码'} 
                />
              </div>
            </div>

            <button 
              onClick={() => router.push('/')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-2 group active:scale-[0.98]"
            >
              {isLogin ? '立即进入工作台' : '完成注册并登录'} 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </form>

          {/* 注册指引与反馈区 */}
          <div className="mt-8 pt-8 border-t border-slate-100 space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-bold">
                {isLogin ? '还没有账号？' : '已有工程师账号？'}
              </span>
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="font-black text-blue-600 hover:text-blue-800 transition underline-offset-4 hover:underline"
              >
                {isLogin ? '立即免费注册' : '返回登录界面'}
              </button>
            </div>
            
            {isLogin && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-bold">无法访问账号？</span>
                <button className="font-bold text-slate-500 hover:text-slate-800 transition">
                  找回密码
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}