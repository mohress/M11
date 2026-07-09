/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserProfile } from './types';
import { INITIAL_PROFILES } from './data/defaultProfiles';
import { ProfileCard } from './components/ProfileCard';
import { ProfileWizard } from './components/ProfileWizard';
import { BrowserEmulator } from './components/BrowserEmulator';
import { CodeExporter } from './components/CodeExporter';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Layers, 
  ShieldAlert, 
  Wifi, 
  Settings, 
  Code2, 
  Globe, 
  Sparkles,
  Smartphone,
  Cpu,
  BookmarkCheck,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [profiles, setProfiles] = useState<BrowserProfile[]>(INITIAL_PROFILES);
  const [selectedProfileId, setSelectedProfileId] = useState<string>('prof-1');
  const [showWizard, setShowWizard] = useState<boolean>(false);
  const [activeSidePanel, setActiveSidePanel] = useState<'emulator' | 'code'>('emulator');

  const selectedProfile = profiles.find(p => p.id === selectedProfileId) || profiles[0];

  const handleCreateProfile = (newProfileData: Omit<BrowserProfile, 'id' | 'createdAt' | 'usageCount' | 'isActive' | 'currentIp'>) => {
    // Generate a random IP inside the Class C local pool or similar for proxy simulation
    const randomIp = `197.${Math.floor(Math.random() * 80) + 10}.${Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 254)}`;
    const newProfile: BrowserProfile = {
      ...newProfileData,
      id: `prof-${Date.now()}`,
      isActive: false,
      currentIp: randomIp,
      createdAt: new Date().toISOString().split('T')[0],
      usageCount: 0,
    };

    setProfiles(prev => [newProfile, ...prev]);
    setSelectedProfileId(newProfile.id);
    setShowWizard(false);
  };

  const handleDeleteProfile = (id: string) => {
    setProfiles(prev => {
      const filtered = prev.filter(p => p.id !== id);
      // Adjust selected ID if we deleted the current one
      if (selectedProfileId === id && filtered.length > 0) {
        setSelectedProfileId(filtered[0].id);
      }
      return filtered;
    });
  };

  const handleToggleActive = (id: string) => {
    setProfiles(prev => prev.map(p => {
      if (p.id === id) {
        const nextState = !p.isActive;
        return {
          ...p,
          isActive: nextState,
          usageCount: nextState ? p.usageCount + 1 : p.usageCount
        };
      }
      return p;
    }));
  };

  const activeProfilesCount = profiles.filter(p => p.isActive).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-400">
      
      {/* Top Professional Navigation Header */}
      <header className="bg-slate-900/60 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-50 px-6 py-4 flex items-center justify-between dir-rtl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center">
            <Layers className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="text-right">
            <h1 className="text-lg font-extrabold tracking-tight text-slate-100">إطار عزل وإدارة البيئات المتعددة</h1>
            <p className="text-xs text-slate-400 font-medium">نظام محاكاة وعزل الهوية الرقمية للبروفايلات | إصدار 2026</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-slate-400">حماية ISP Local WiFi مفعلة</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6 dir-rtl text-right">
        
        {/* Bento Summary Stats Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-850 flex items-center justify-between">
            <div>
              <span className="text-slate-500 text-xs font-semibold block">إجمالي البروفايلات المعزولة</span>
              <span className="text-2xl font-bold text-slate-100 mt-1 block">{profiles.length}</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/50">
              <Layers className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-850 flex items-center justify-between">
            <div>
              <span className="text-slate-500 text-xs font-semibold block">جلسات الوكيل النشطة</span>
              <span className="text-2xl font-bold text-emerald-400 mt-1 block">{activeProfilesCount}</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/50">
              <Wifi className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-850 flex items-center justify-between">
            <div>
              <span className="text-slate-500 text-xs font-semibold block">مستوى عزل الـ Prototype</span>
              <span className="text-2xl font-bold text-teal-400 mt-1 block">100% مؤمن</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/50">
              <Smartphone className="w-5 h-5 text-teal-400" />
            </div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-850 flex items-center justify-between">
            <div>
              <span className="text-slate-500 text-xs font-semibold block">مستوى تفادي الـ DNS Leak</span>
              <span className="text-2xl font-bold text-sky-400 mt-1 block">SOCKS5 Tunnel</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/50">
              <Globe className="w-5 h-5 text-sky-400" />
            </div>
          </div>

        </section>

        {/* Action Panel for Creating / Wizard */}
        <AnimatePresence mode="wait">
          {showWizard ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileWizard
                onSave={handleCreateProfile}
                onCancel={() => setShowWizard(false)}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Dashboard Core Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: Profiles List (Bento Grid Area - 5 columns) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between bg-slate-950 p-1">
              <div>
                <h2 className="text-base font-bold text-slate-100">قائمة البروفايلات النشطة</h2>
                <p className="text-xs text-slate-500 mt-0.5">اختر البروفايل لمشاهدة محاكاة الـ WebView وتصدير الكود</p>
              </div>

              <button
                onClick={() => setShowWizard(true)}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs shadow-md shadow-emerald-500/10 flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>بروفايل جديد</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 max-h-[580px] overflow-y-auto pr-1">
              {profiles.map(profile => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  onSelect={(p) => setSelectedProfileId(p.id)}
                  onDelete={handleDeleteProfile}
                  onToggleActive={handleToggleActive}
                  isSelected={profile.id === selectedProfileId}
                />
              ))}

              {profiles.length === 0 && (
                <div className="text-center py-12 bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
                  <AlertCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-400 text-sm">لا توجد بروفايلات حالياً. ابدأ بإنشاء بروفايلك الأول.</p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: WebView Simulator / Code Generator Hub (7 columns) */}
          <div className="lg:col-span-7 space-y-4">
            {profiles.length > 0 ? (
              <div className="space-y-4">
                {/* Switcher Header */}
                <div className="flex bg-slate-900/50 border border-slate-850 p-1.5 rounded-2xl justify-between items-center">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setActiveSidePanel('emulator')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        activeSidePanel === 'emulator'
                          ? 'bg-slate-800 text-emerald-400 shadow-md border border-slate-700/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>الـ WebView المعزول</span>
                    </button>
                    <button
                      onClick={() => setActiveSidePanel('code')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        activeSidePanel === 'code'
                          ? 'bg-slate-800 text-emerald-400 shadow-md border border-slate-700/40'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>مستودع الأكواد والسكربتات</span>
                    </button>
                  </div>

                  <span className="text-xs text-slate-500 pl-2">
                    البروفايل المختار: <strong className="text-slate-300">{selectedProfile.name}</strong>
                  </span>
                </div>

                {/* View Panel Switcher */}
                <AnimatePresence mode="wait">
                  {activeSidePanel === 'emulator' ? (
                    <motion.div
                      key="emulator"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <BrowserEmulator 
                        profile={selectedProfile}
                        onRefresh={() => {}}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <CodeExporter profile={selectedProfile} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="bg-slate-900/40 h-[640px] rounded-3xl border border-dashed border-slate-800 flex items-center justify-center">
                <p className="text-slate-500 text-sm">يرجى إضافة بروفايل لعرض لوحة العزل والأكواد.</p>
              </div>
            )}
          </div>

        </section>

        {/* Informative Architectural Section explaining Multi-Profile and ISP Local WiFi protection */}
        <section className="bg-slate-900/40 border border-slate-850 p-6 rounded-3xl space-y-4">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="w-5.5 h-5.5 text-emerald-400" />
            <span>الدليل الهندسي لعزل وتأمين بيئات الـ ISP المحلية</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm leading-relaxed text-slate-400">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <h4>عزل الـ ProfileStore الرسمي</h4>
              </div>
              <p className="text-xs">
                باستخدام `ProfileStore.getInstance(context)` على أجهزة أندرويد لعام 2026، يتم إنشاء بنية تحتية منفصلة تماماً لمخازن الكوكيز، الذاكرة المؤقتة، والـ IndexedDB على مستوى نظام الملفات، مما يضمن الفصل الحقيقي والكامل دون تسريب كوكيز الجلسة بين الملفات.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <h4>توجيه الـ DNS والـ IP Tunneling</h4>
              </div>
              <p className="text-xs">
                في بيئات الواي فاي المحلية (ISP)، تكون بصمة الـ DNS Leak والـ IPv6 هي أكبر ثغرات كشف الهوية. يقوم النظام بفرض استعلامات الـ DNS كلياً داخل نفق الوكيل، ومطابقة قيم الـ WebRTC والـ navigator.connection لتبدو متجانسة محلياً.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-200 font-semibold">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <h4>طبقة Prototype toString Protection</h4>
              </div>
              <p className="text-xs">
                العديد من أنظمة فحص الروبوتات تقوم بفحص سلامة الكائنات عبر استدعاء `.toString()` على الدوال الأساسية. يقوم سكربت الحقن التوافقي بإخفاء أي تعديلات عن طريق مطابقة الـ Prototype وجعل الدالة تُرجع العبارة القياسية `[native code]` بنسبة 100%.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Styled Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 text-center text-xs text-slate-500 mt-auto">
        <p>تصميم وتطوير إطار عزل بيئات التصفح المتعددة لنظام أندرويد لعام 2026. مرخص للاستخدام المهني.</p>
      </footer>

    </div>
  );
}
