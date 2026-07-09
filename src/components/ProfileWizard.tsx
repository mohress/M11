/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserProfile, SocialPlatform, PlatformType, ProxyType } from '../types';
import { 
  Plus, 
  Settings, 
  Wifi, 
  Cpu, 
  Sparkles, 
  Info,
  Dice5,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface ProfileWizardProps {
  onSave: (profile: Omit<BrowserProfile, 'id' | 'createdAt' | 'usageCount' | 'isActive' | 'currentIp'>) => void;
  onCancel: () => void;
}

export const ProfileWizard: React.FC<ProfileWizardProps> = ({ onSave, onCancel }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'network' | 'hardware'>('general');

  // Core profile state initialized with realistic default values
  const [name, setName] = useState('ملف تعريفي جديد معزول');
  const [socialPlatform, setSocialPlatform] = useState<SocialPlatform>('Facebook');
  const [targetPlatform, setTargetPlatform] = useState<PlatformType>('Android Mobile');

  // Network State
  const [proxyType, setProxyType] = useState<ProxyType>('SOCKS5');
  const [proxyHost, setProxyHost] = useState('197.32.41.88');
  const [proxyPort, setProxyPort] = useState('1080');
  const [proxyUsername, setProxyUsername] = useState('local_user');
  const [proxyPassword, setProxyPassword] = useState('mypassword123');
  const [dnsLeak, setDnsLeak] = useState(true);
  const [dnsOverSocks, setDnsOverSocks] = useState(true);
  const [ttl, setTtl] = useState(64);
  const [windowSize, setWindowSize] = useState(64240);
  const [ipv6Matching, setIpv6Matching] = useState(true);

  // Environment & Hardware State
  const [userAgent, setUserAgent] = useState('Mozilla/5.0 (Linux; Android 13; SM-S918B Build/TP1A.220624.014) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36');
  const [secChUa, setSecChUa] = useState('"Chromium";v="116", "Not)A;Brand";v="24", "Google Chrome";v="116"');
  const [secChUaPlatform, setSecChUaPlatform] = useState('"Android"');
  const [gpuVendor, setGpuVendor] = useState('Qualcomm');
  const [gpuRenderer, setGpuRenderer] = useState('Adreno (TM) 740');
  const [deviceMemory, setDeviceMemory] = useState(8);
  const [cpuCores, setCpuCores] = useState(8);
  const [languages, setLanguages] = useState('ar-EG, ar, en-US');
  const [timezone, setTimezone] = useState('Africa/Cairo');
  const [currency, setCurrency] = useState('EGP');
  
  // Battery
  const [batteryEnabled, setBatteryEnabled] = useState(true);
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [batteryCharging, setBatteryCharging] = useState(false);
  const [networkType, setNetworkType] = useState<'wifi' | 'cellular' | 'ethernet'>('wifi');

  // Protections
  const [toStringProtection, setToStringProtection] = useState(true);
  const [vibratePruning, setVibratePruning] = useState(true);
  const [sensorFuzzing, setSensorFuzzing] = useState(true);
  const [touchFuzzing, setTouchFuzzing] = useState(true);
  const [fontSimulation, setFontSimulation] = useState(true);

  // Preset configuration helper to quick-fill authentic device configurations
  const applyPreset = (presetType: 'android-s23' | 'desktop-chrome' | 'ios-iphone') => {
    if (presetType === 'android-s23') {
      setTargetPlatform('Android Mobile');
      setUserAgent('Mozilla/5.0 (Linux; Android 13; SM-S918B Build/TP1A.220624.014) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36');
      setSecChUa('"Chromium";v="116", "Not)A;Brand";v="24", "Google Chrome";v="116"');
      setSecChUaPlatform('"Android"');
      setGpuVendor('Qualcomm');
      setGpuRenderer('Adreno (TM) 740');
      setDeviceMemory(8);
      setCpuCores(8);
      setTtl(64);
      setWindowSize(64240);
      setVibratePruning(false);
      setNetworkType('wifi');
    } else if (presetType === 'desktop-chrome') {
      setTargetPlatform('Desktop Chrome');
      setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36');
      setSecChUa('"Chromium";v="118", "Not=A?Brand";v="99", "Google Chrome";v="118"');
      setSecChUaPlatform('"Windows"');
      setGpuVendor('NVIDIA Corporation');
      setGpuRenderer('NVIDIA GeForce RTX 4070 Ti/PCIe/SSE2');
      setDeviceMemory(16);
      setCpuCores(12);
      setTtl(128);
      setWindowSize(65535);
      setVibratePruning(true); // desktop should prune vibration api
      setNetworkType('ethernet');
    } else if (presetType === 'ios-iphone') {
      setTargetPlatform('iOS Mobile');
      setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1');
      setSecChUa('');
      setSecChUaPlatform('"iOS"');
      setGpuVendor('Apple Inc.');
      setGpuRenderer('Apple GPU');
      setDeviceMemory(6);
      setCpuCores(6);
      setTtl(64);
      setWindowSize(65535);
      setVibratePruning(false);
      setNetworkType('cellular');
    }
  };

  const handleRandomIp = () => {
    const octets = Array.from({ length: 4 }, () => Math.floor(Math.random() * 223) + 1);
    setProxyHost(octets.join('.'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      socialPlatform,
      targetPlatform,
      proxy: {
        type: proxyType,
        host: proxyHost,
        port: proxyPort,
        username: proxyUsername || undefined,
        password: proxyPassword || undefined,
        dnsLeakProtection: dnsLeak,
        dnsOverSocks: dnsOverSocks,
        tcpTuning: {
          ttl,
          windowSize,
          ja3Fingerprint: targetPlatform === 'Android Mobile' 
            ? '771,4865-4866-4867-49195-49199,65281-0-23-35,23-24,0' 
            : '771,4865-4866-4867-49195-49199,0-23-35,23-24,0',
          ja4Fingerprint: targetPlatform === 'Android Mobile' 
            ? 't13d3112h2_e007_0100_1002' 
            : 't13d3112h2_e007_0100_0000'
        },
        ipv6RouteMatching: ipv6Matching
      },
      env: {
        userAgent,
        secChUa,
        secChUaMobile: targetPlatform === 'Desktop Chrome' ? '?0' : '?1',
        secChUaPlatform,
        gpuRenderer,
        gpuVendor,
        deviceMemory,
        cpuCores,
        languages: languages.split(',').map(l => l.trim()),
        timezone,
        currency,
        batterySimulation: {
          enabled: batteryEnabled,
          level: batteryLevel,
          charging: batteryCharging
        },
        networkType
      },
      prototype: {
        toStringProtection,
        vibratePruning,
        hardwareSensorFuzzing: sensorFuzzing,
        touchFuzzing,
        fontBoundingBoxSimulation: fontSimulation
      }
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden dir-rtl text-right">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5.5 h-5.5 text-emerald-400" />
            <span>معالج إنشاء الملف الشخصي المعزول</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            قم بتهيئة الهوية الرقمية للبروفايل لتفادي كشف الـ Fingerprinting وعزل الجلسات محلياً.
          </p>
        </div>

        {/* Device presets buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset('android-s23')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/60 rounded-xl text-xs font-medium flex items-center gap-1 transition-colors"
          >
            📱 أندرويد Galaxy S23
          </button>
          <button
            type="button"
            onClick={() => applyPreset('desktop-chrome')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/60 rounded-xl text-xs font-medium flex items-center gap-1 transition-colors"
          >
            💻 ويندوز Chrome
          </button>
          <button
            type="button"
            onClick={() => applyPreset('ios-iphone')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/60 rounded-xl text-xs font-medium flex items-center gap-1 transition-colors"
          >
            🍎 آيفون iOS 16
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 mb-6 p-1 bg-slate-950/60 rounded-xl gap-1">
        <button
          onClick={() => setActiveTab('general')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'general'
              ? 'bg-slate-800 text-emerald-400 shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>عام والمستهدف</span>
        </button>
        <button
          onClick={() => setActiveTab('network')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'network'
              ? 'bg-slate-800 text-emerald-400 shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
          }`}
        >
          <Wifi className="w-4 h-4" />
          <span>إعدادات الشبكة والوكيل</span>
        </button>
        <button
          onClick={() => setActiveTab('hardware')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'hardware'
              ? 'bg-slate-800 text-emerald-400 shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>التوافق البيئي والعتادي</span>
        </button>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* TAB 1: GENERAL */}
        {activeTab === 'general' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">اسم الملف التعريفي</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  placeholder="مثال: حساب تمويل فيسبوك رقم 3"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">المنصة / وسيلة التواصل الاجتماعي</label>
                <select
                  value={socialPlatform}
                  onChange={(e) => setSocialPlatform(e.target.value as SocialPlatform)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="Facebook">Facebook (فيسبوك)</option>
                  <option value="LinkedIn">LinkedIn (لينكدإن)</option>
                  <option value="Twitter">Twitter / X</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Google Ads">Google Ads (إعلانات جوجل)</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Stripe">Stripe (بوابة الدفع)</option>
                  <option value="Custom">تخصيص يدوي</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">النظام ونوع الجهاز المستهدف</label>
                <select
                  value={targetPlatform}
                  onChange={(e) => {
                    const val = e.target.value as PlatformType;
                    setTargetPlatform(val);
                    if (val === 'Android Mobile') applyPreset('android-s23');
                    if (val === 'Desktop Chrome') applyPreset('desktop-chrome');
                    if (val === 'iOS Mobile') applyPreset('ios-iphone');
                  }}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="Android Mobile">Android Mobile (هاتف أندرويد)</option>
                  <option value="Desktop Chrome">Desktop Chrome (سطح مكتب كروم)</option>
                  <option value="iOS Mobile">iOS Mobile (أيفون أبل)</option>
                </select>
              </div>

              <div className="bg-slate-950/40 p-3.5 rounded-2xl border border-slate-800/80 flex items-start gap-2">
                <Info className="w-4.5 h-4.5 text-emerald-400 mt-0.5 shrink-0" />
                <p className="text-xs text-slate-400 leading-relaxed">
                  تحديد نوع المنصة يقوم تلقائياً بضبط إعدادات التصفح وقيم العتاد الافتراضية لمنع كشف التعارض البرمجي (Contradiction Check) في مواقع التواصل الاجتماعي.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-5">
              <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-1.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400" />
                <span>إعدادات حماية وتأمين الـ Prototype للـ WebView</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={toStringProtection}
                    onChange={(e) => setToStringProtection(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">حماية Function.prototype.toString</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">تمنع كشف الدوال المعدلة بإرجاع native code</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={vibratePruning}
                    onChange={(e) => setVibratePruning(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">تقليم الواجهات البرمجية (Object Pruning)</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">إلغاء هز الهاتف (navigator.vibrate) على سطح المكتب لمنع التعارض</span>
                  </div>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NETWORK */}
        {activeTab === 'network' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">نوع الوكيل (Proxy Type)</label>
                <select
                  value={proxyType}
                  onChange={(e) => setProxyType(e.target.value as ProxyType)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="SOCKS5">SOCKS5 (مشفر بالكامل - موصى به)</option>
                  <option value="HTTPS">HTTPS (تشفير تصفح الويب)</option>
                  <option value="Direct">Direct (اتصال مباشر بدون وكيل)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-300 mb-2">عنوان الوكيل IP أو Host</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    disabled={proxyType === 'Direct'}
                    value={proxyHost}
                    onChange={(e) => setProxyHost(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none disabled:opacity-40 font-mono text-left"
                    placeholder="12.34.56.78"
                  />
                  <button
                    type="button"
                    onClick={handleRandomIp}
                    disabled={proxyType === 'Direct'}
                    className="px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700/60 flex items-center justify-center transition-colors disabled:opacity-40"
                    title="توليد IP عشوائي لمزود خدمة محلي"
                  >
                    <Dice5 className="w-4 h-4 text-emerald-400" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">منفذ الوكيل (Port)</label>
                <input
                  type="text"
                  required
                  disabled={proxyType === 'Direct'}
                  value={proxyPort}
                  onChange={(e) => setProxyPort(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none disabled:opacity-40 font-mono text-left"
                  placeholder="1080"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">اسم المستخدم (مخفي)</label>
                <input
                  type="text"
                  disabled={proxyType === 'Direct'}
                  value={proxyUsername}
                  onChange={(e) => setProxyUsername(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none disabled:opacity-40 text-left font-mono"
                  placeholder="مستخدم الوكيل"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">كلمة المرور (مخفي)</label>
                <input
                  type="password"
                  disabled={proxyType === 'Direct'}
                  value={proxyPassword}
                  onChange={(e) => setProxyPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none disabled:opacity-40 text-left font-mono"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="border-t border-slate-800 pt-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                <Wifi className="w-4.5 h-4.5 text-emerald-400" />
                <span>إدارة بروتوكولات العزل الشبكي والـ TCP</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={dnsLeak}
                    onChange={(e) => setDnsLeak(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">منع تسريب الـ DNS (DNS Leak Protection)</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">توجيه طلبات الـ DNS كلياً عبر الخادم الوكيل المخصص للبروفايل</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={dnsOverSocks}
                    onChange={(e) => setDnsOverSocks(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">الـ DNS عبر SOCKS5 (Socks5 Resolving)</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">فك أسماء الخوادم على مستوى الوكيل بدلاً من مزود الـ ISP المحلي</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={ipv6Matching}
                    onChange={(e) => setIpv6Matching(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">مطابقة بروتوكول IPv6 للموقع الجغرافي</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">تعطيل أو محاكاة الـ IPv6 ليتوافق تماماً مع مدينة خادم الوكيل</span>
                  </div>
                </label>

                <div className="p-3 bg-slate-950/30 rounded-xl border border-slate-850 flex flex-col gap-2">
                  <span className="block text-xs font-semibold text-slate-200">مطابقة TCP Packet Headers للهدف</span>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-1">الـ TTL للشبكة</span>
                      <input
                        type="number"
                        value={ttl}
                        onChange={(e) => setTtl(Number(e.target.value))}
                        className="w-full px-2 py-1 bg-slate-950 border border-slate-850 text-xs font-mono text-emerald-400 rounded focus:outline-none text-center"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-1">Window Size</span>
                      <input
                        type="number"
                        value={windowSize}
                        onChange={(e) => setWindowSize(Number(e.target.value))}
                        className="w-full px-2 py-1 bg-slate-950 border border-slate-850 text-xs font-mono text-emerald-400 rounded focus:outline-none text-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: HARDWARE & ENVIRONMENT */}
        {activeTab === 'hardware' && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">سلسلة الـ User-Agent الكاملة</label>
              <textarea
                value={userAgent}
                onChange={(e) => setUserAgent(e.target.value)}
                rows={2}
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono focus:border-emerald-500 focus:outline-none text-left"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">ترويسة Sec-CH-UA المضافة</label>
                <input
                  type="text"
                  value={secChUa}
                  onChange={(e) => setSecChUa(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono focus:border-emerald-500 focus:outline-none text-left"
                  placeholder='Chrome Client Hints'
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">بصمة كارت الشاشة (WebGL Renderer)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={gpuVendor}
                    onChange={(e) => setGpuVendor(e.target.value)}
                    className="w-1/3 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono focus:border-emerald-500 focus:outline-none text-left"
                    placeholder="Vendor"
                  />
                  <input
                    type="text"
                    value={gpuRenderer}
                    onChange={(e) => setGpuRenderer(e.target.value)}
                    className="w-2/3 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono focus:border-emerald-500 focus:outline-none text-left"
                    placeholder="Renderer"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">الذاكرة (RAM)</label>
                <select
                  value={deviceMemory}
                  onChange={(e) => setDeviceMemory(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                >
                  <option value={2}>2 GB RAM</option>
                  <option value={4}>4 GB RAM</option>
                  <option value={6}>6 GB RAM</option>
                  <option value={8}>8 GB RAM</option>
                  <option value={12}>12 GB RAM</option>
                  <option value={16}>16 GB RAM</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">الأنوية (CPU Cores)</label>
                <select
                  value={cpuCores}
                  onChange={(e) => setCpuCores(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                >
                  <option value={2}>2 Cores</option>
                  <option value={4}>4 Cores</option>
                  <option value={6}>6 Cores</option>
                  <option value={8}>8 Cores</option>
                  <option value={12}>12 Cores</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">اللغة (Languages)</label>
                <input
                  type="text"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono text-left"
                  placeholder="ar-EG, ar, en-US"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">المنطقة الزمنية</label>
                <input
                  type="text"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono text-left"
                  placeholder="Africa/Cairo"
                />
              </div>
            </div>

            <div className="border-t border-slate-800 pt-5">
              <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-1.5">
                <Sparkles className="w-4.5 h-4.5 text-emerald-400" />
                <span>محاكاة الحساسات والأجهزة والمحيط البيئي</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={sensorFuzzing}
                    onChange={(e) => setSensorFuzzing(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">التشويش الميكروي للمستشعرات (Sensor Fuzzing)</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">توليد اهتزازات غير مرئية في حساس الدوران (Gyroscope) لتبدو كإمساك طبيعي باليد</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={touchFuzzing}
                    onChange={(e) => setTouchFuzzing(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">تشويش تفاعلات اللمس (Touch Event Fuzzing)</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">ضبط قيم كسرية عشوائية لـ Touch.force و Touch.radius لمحاكاة اللمس البشري</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-850 cursor-pointer hover:bg-slate-950/50">
                  <input
                    type="checkbox"
                    checked={fontSimulation}
                    onChange={(e) => setFontSimulation(e.target.checked)}
                    className="rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-0"
                  />
                  <div>
                    <span className="block text-xs font-semibold text-slate-200">تطبيع قياسات صناديق الخطوط (Font Bounding Box Metrics)</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">تعديل طفيف لقياسات الخطوط بالبكسل لمنع الكشف عن طريق تجميع هندسة خطوط النظام</span>
                  </div>
                </label>

                <div className="p-3 bg-slate-950/30 rounded-xl border border-slate-850 flex flex-col gap-2">
                  <span className="block text-xs font-semibold text-slate-200">محاكاة طاقة البطارية وحالة الاتصال</span>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-1">المحاكاة</span>
                      <select
                        value={batteryEnabled ? 'on' : 'off'}
                        onChange={(e) => setBatteryEnabled(e.target.value === 'on')}
                        className="w-full px-2 py-1 bg-slate-950 border border-slate-850 text-xs rounded text-slate-300 focus:outline-none"
                      >
                        <option value="on">مفعل</option>
                        <option value="off">معطل</option>
                      </select>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-1">الشحن</span>
                      <select
                        value={batteryCharging ? 'on' : 'off'}
                        onChange={(e) => setBatteryCharging(e.target.value === 'on')}
                        className="w-full px-2 py-1 bg-slate-950 border border-slate-850 text-xs rounded text-slate-300 focus:outline-none"
                      >
                        <option value="on">يشحن ⚡</option>
                        <option value="off">يفرغ 🔋</option>
                      </select>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-1">النسبة (%)</span>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={batteryLevel}
                        onChange={(e) => setBatteryLevel(Number(e.target.value))}
                        className="w-full px-2 py-1 bg-slate-950 border border-slate-850 text-xs text-center font-mono text-slate-300 rounded focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-5 mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-semibold transition-colors"
          >
            إلغاء الأمر
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>حفظ وإنشاء البروفايل</span>
          </button>
        </div>
      </form>
    </div>
  );
};
