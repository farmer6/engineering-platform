"use client";
import React, { useState, useEffect } from 'react';
import { Check, Zap, Crown, Building, ArrowLeft, X, CheckCircle2, ShieldCheck, CreditCard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

// --- 1. 支付弹窗组件 (集成 Toast 反馈) ---
const PaymentModal = ({ isOpen, onClose, planName, price }: any) => {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // 发起加载状态
    const loadingToast = toast.loading('正在连接安全支付网关...', {
      style: { borderRadius: '12px', fontSize: '14px', fontWeight: '600' }
    });

    // 模拟支付逻辑
    setTimeout(() => {
      toast.success(`支付成功！已为您开通 ${planName}`, {
        id: loadingToast,
        duration: 3000,
        style: {
          borderRadius: '16px',
          background: '#0F172A',
          color: '#fff',
          fontWeight: 'bold',
        },
      });

      // 支付成功后的跳转逻辑
      setTimeout(() => {
        setIsProcessing(false);
        onClose();
        router.push('/dashboard'); // 跳转至个人中心管理资产
      }, 1500);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] w-full h-full flex items-center justify-center p-4">
      {/* 遮罩层 */}
      <div className="absolute inset-0 bg-slate-900/80" onClick={!isProcessing ? onClose : undefined} />
      
      <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        {!isProcessing && (
          <button onClick={onClose} className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 p-2">
            <X size={24} />
          </button>
        )}

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-blue-600" size={32} />
          </div>

          <h3 className="text-xl font-black text-slate-800 tracking-tight">确认订阅 {planName}</h3>
          <p className="text-slate-400 text-sm mt-1 font-bold">开通后立享 120+ 份行业资料全库下载</p>
          
          <div className="my-10 p-8 bg-slate-50 rounded-[2rem] border-2 border-slate-100 flex flex-col items-center justify-center font-sans">
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-2">应付总额</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900">¥</span>
              <span className="text-5xl font-black text-slate-900 tracking-tighter">{price}</span>
            </div>
          </div>

          <button 
            onClick={handlePayment}
            disabled={isProcessing}
            className={`w-full py-5 rounded-2xl font-black text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${
              isProcessing 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 active:scale-[0.98]'
            }`}
          >
            <CreditCard size={22} />
            {isProcessing ? '处理中...' : '立即支付'}
          </button>

          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest font-sans">
            <ShieldCheck size={14} className="text-emerald-500" />
            安全支付环境 · 正万华工程云
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 2. 会员中心主页面 ---
export default function VipCenterPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({ name: '', price: '' });

  useEffect(() => {
    setMounted(true);
  }, []);

  const TIERS = [
    {
      name: '普通用户',
      price: '0',
      icon: <Zap size={24} className="text-slate-400" />,
      features: ['每日 1 次报价导出', '基础行业资料预览', '社区技术问答'],
      button: '当前等级',
      current: true
    },
    {
      name: '专业 VIP',
      price: '50',
      period: '/年',
      icon: <Crown size={24} className="text-amber-500" />,
      features: ['无限次报价单导出', '120份专业文件全库下载', '优先人工审核报价', '去除导出水印'],
      button: '立即升级',
      highlight: true
    },
    {
      name: '企业会员',
      price: '100',
      period: '/年',
      icon: <Building size={24} className="text-blue-600" />,
      features: ['支持 5 个子账号共享', '对公转账及批量开票', '享受息票账期特权', '专属资深造价师对接'],
      button: '立即认证'
    }
  ];

  const handleUpgradeClick = (tier: any) => {
    if (tier.current) return;
    if (tier.name === '企业会员') {
      router.push('/verify'); 
    } else {
      setSelectedPlan({ name: tier.name, price: tier.price });
      setIsModalOpen(true);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col overflow-x-hidden">
      <PaymentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        planName={selectedPlan.name} 
        price={selectedPlan.price} 
      />

      <div className="max-w-6xl mx-auto w-full p-6 md:p-12 flex-grow">
        <button 
          onClick={() => router.push('/')} 
          className="mb-8 flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 transition"
        >
          <ArrowLeft size={20} /> 返回首页工作台
        </button>

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">选择适合您的专业方案</h1>
          <p className="text-slate-500 font-bold text-sm md:text-base">加入正万华 VIP，与 7000+ 工程造价师一同高效办公</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
          {TIERS.map((tier, i) => (
            <div 
              key={i} 
              className={`flex flex-col bg-white rounded-[2.5rem] p-8 border-2 transition-all ${
                tier.highlight ? 'border-blue-600 shadow-2xl scale-100 md:scale-105 z-10' : 'border-slate-100 shadow-sm'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                  最受欢迎
                </div>
              )}
              
              <div className="mb-6 shrink-0">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-4">
                  {tier.icon}
                </div>
                <h3 className="text-lg font-black text-slate-800">{tier.name}</h3>
                <div className="mt-2 flex items-baseline">
                  <span className="text-3xl font-black text-slate-900 font-sans">¥{tier.price}</span>
                  {tier.period && <span className="text-slate-400 font-bold ml-1 text-xs">{tier.period}</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feat, j) => (
                  <li key={j} className="flex items-start gap-3 text-xs font-bold text-slate-600 leading-tight">
                    <Check size={16} className="text-emerald-500 shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleUpgradeClick(tier)}
                className={`w-full py-4 rounded-xl font-black transition-all active:scale-[0.98] ${
                  tier.current 
                    ? 'bg-slate-100 text-slate-400 cursor-default font-bold' 
                    : tier.highlight 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700' 
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {tier.button}
              </button>
            </div>
          ))}
        </div>

        <div className="w-full pb-10">
          <div className="bg-blue-600 rounded-[2.5rem] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-black mb-3 tracking-tight">正万华工程云：企业定制化服务</h2>
              <p className="text-blue-100 font-medium text-sm leading-relaxed max-w-2xl">
                支持土建、安装、装修、市政、园林等全专业预结算。可接急单，量身定制，满意为止。
              </p>
            </div>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-black text-sm shadow-xl hover:bg-blue-50 transition shrink-0 whitespace-nowrap">
              咨询企业客服
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}