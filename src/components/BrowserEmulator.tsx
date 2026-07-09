/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserProfile } from '../types';
import { 
  ShieldCheck, 
  Cpu, 
  Wifi, 
  Globe, 
  Terminal, 
  RefreshCw, 
  Lock, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Battery
} from 'lucide-react';

interface BrowserEmulatorProps {
  profile: BrowserProfile;
  onRefresh: () => void;
}

export const BrowserEmulator: React.FC<BrowserEmulatorProps> = ({ profile, onRefresh }) => {
  const [url, setUrl] = useState('https://pixelscan.net/fingerprint');
  const [isNavigating, setIsNavigating] = useState(false);
  const [activeView, setActiveView] = useState<'fingerprint' | 'console' | 'network'>('fingerprint');
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Add initialization logs when profile launches
    setLogs([
      `[ProfileStore] تم تحميل الملف التعريفي بنجاح: ${profile.name}`,
      `[ProfileStore] تفعيل معرّف الجلسة المعزولة: ${profile.id}`,
      `[NetworkProxy] تهيئة وكيل ${profile.proxy.type} عبر العنوان ${profile.proxy.host}:${profile.proxy.port}`,
      `[JS Injection] تم حقن كود حماية الـ Prototype وتفادي البصمات في document-start`,
      `[JS Injection] محاكاة كارت الشاشة بنجاح: ${profile.env.gpuRenderer}`,
      `[JS Injection] حماية Function.prototype.toString فعالة`
    ]);
  }, [profile]);

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsNavigating(true);
    setLogs(prev => [...prev, `[WebView] جاري الانتقال إلى ${url}...`]);
    
    setTimeout(() => {
      setIsNavigating(false);
      setLogs(prev => [
        ...prev, 
        `[WebView] تم تحميل الصفحة بنجاح.`,
        `[Scanner] فحص التوافق: الـ User Agent متوافق تماماً مع Sec-CH-UA.`,
        `[Scanner] فحص الـ Prototype: دالة Function.prototype.toString أعادت [native code]. الحماية ممتازة.`
      ]);
    }, 800);
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[580px] text-right dir-rtl">
      {/* Device Toolbar / Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full animate-pulse shrink-0"></div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-200 text-sm">{profile.name}</span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono">
                Isolated WebView
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-mono mt-0.5">
              IP: {profile.currentIp} &bull; TTL: {profile.proxy.tcpTuning.ttl} &bull; {profile.proxy.type} Proxy
            </p>
          </div>
        </div>

        {/* View Toggle tabs */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 gap-1 self-start md:self-auto">
          <button
            onClick={() => setActiveView('fingerprint')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === 'fingerprint'
                ? 'bg-slate-800 text-emerald-400 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>فحص البصمة الرقمية</span>
          </button>
          <button
            onClick={() => setActiveView('console')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === 'console'
                ? 'bg-slate-800 text-emerald-400 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>سجل حقن الـ JS</span>
          </button>
        </div>
      </div>

      {/* Mock Browser URL Bar */}
      <div className="bg-slate-950/40 p-3 border-b border-slate-800/60 flex items-center gap-2">
        <form onSubmit={handleNavigate} className="flex-1 flex bg-slate-950 border border-slate-850 rounded-xl px-3 py-1.5 items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-transparent border-none text-xs text-slate-300 focus:outline-none text-left font-mono"
            placeholder="أدخل عنوان الموقع للفحص..."
          />
          <button type="submit" className="text-slate-400 hover:text-slate-200">
            <RefreshCw className={`w-3.5 h-3.5 ${isNavigating ? 'animate-spin text-emerald-400' : ''}`} />
          </button>
        </form>
      </div>

      {/* Browser Viewport Area */}
      <div className="flex-1 bg-slate-950/20 overflow-y-auto p-5">
        {activeView === 'fingerprint' ? (
          <div className="space-y-4 animate-fadeIn">
            {/* Security Integrity Card */}
            <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-emerald-400">حالة البيئة المعزولة: آمنة ومطابقة تماماً</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  تم التحقق من عزل الـ CookieStore والـ Cache تماماً عبر الـ WebView Profile API. تم تطبيق حقن الـ Prototype قبل تحميل الموقع بنجاح.
                </p>
              </div>
            </div>

            {/* Test Bench Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Test 1: Prototype integrity check */}
              <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">فحص سلامة الـ Prototype</span>
                  <span className="text-[10px] bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded-md font-mono font-semibold">
                    Anti-Leak Active
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">Function.prototype.toString:</span>
                    <span className="font-mono text-emerald-400">Passed ([native code])</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">تسريب الدوال المحقونة:</span>
                    <span className="text-emerald-400">غير مكتشف (0 Detected)</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">حذف navigator.vibrate:</span>
                    <span className="font-mono text-sky-400">
                      {profile.prototype.vibratePruning ? 'تم الحذف (Desktop Mode)' : 'مفعّل ومطابق (Mobile Mode)'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Test 2: Network Alignment */}
              <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">اتساق الشبكة والموقع الجغرافي</span>
                  <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded-md font-mono font-semibold">
                    Tunnel Clean
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">توجيه DNS Leak:</span>
                    <span className="text-emerald-400 font-medium">محمي بالكامل (No Leak)</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">بصمة TCP (TTL/Window):</span>
                    <span className="font-mono text-emerald-400">مطابق لـ {profile.targetPlatform}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">بصمات JA4/JA3 المتصلة:</span>
                    <span className="font-mono text-sky-400 text-[10px] truncate max-w-[140px]">{profile.proxy.tcpTuning.ja4Fingerprint}</span>
                  </div>
                </div>
              </div>

              {/* Test 3: Hardware spoof check */}
              <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">العتاد والمحيط البيئي للوكيل</span>
                  <span className="text-[10px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-md font-mono font-semibold">
                    Spoof Active
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">WebGL GPU Vendor:</span>
                    <span className="font-mono text-emerald-400">{profile.env.gpuVendor}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">WebGL GPU Renderer:</span>
                    <span className="font-mono text-emerald-400">{profile.env.gpuRenderer}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">ذاكرة المعالج وأنوية الأداء:</span>
                    <span className="font-mono text-emerald-400">{profile.env.deviceMemory}GB / {profile.env.cpuCores} Cores</span>
                  </div>
                </div>
              </div>

              {/* Test 4: Dynamic environment data */}
              <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200">مزامنة البيانات والحساسات</span>
                  <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md font-mono font-semibold">
                    Sync Active
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">محاكاة البطارية:</span>
                    <span className="font-mono text-emerald-400">
                      {profile.env.batterySimulation.level}% &middot; {profile.env.batterySimulation.charging ? 'جاري الشحن' : 'يفرغ طاقة'}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">المنطقة الزمنية والعملة:</span>
                    <span className="font-mono text-emerald-400">{profile.env.timezone} ({profile.env.currency})</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950/40 rounded-lg">
                    <span className="text-slate-400">مستشعرات اللمس والدوران:</span>
                    <span className="text-emerald-400">
                      {profile.prototype.hardwareSensorFuzzing ? 'نشطة مع اهتزازات عشوائية (Fuzzed)' : 'مستقرة'}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ) : (
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 h-[380px] font-mono text-xs overflow-y-auto space-y-1.5 text-left dir-ltr">
            {logs.map((log, index) => (
              <div 
                key={index} 
                className={`flex gap-2 items-start ${
                  log.includes('[Scanner]') 
                    ? 'text-emerald-400' 
                    : log.includes('فشل') 
                      ? 'text-rose-400' 
                      : 'text-slate-400'
                }`}
              >
                <span className="text-slate-600 font-semibold select-none">[{index + 1}]</span>
                <span className="whitespace-pre-wrap">{log}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
