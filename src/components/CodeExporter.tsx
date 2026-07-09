/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserProfile } from '../types';
import { getKotlinWebViewCode, getBypassJSScript, getJetpackComposeCode } from '../data/kotlinCodeTemplates';
import { Copy, Check, Download, FileCode, Coffee, Star } from 'lucide-react';

interface CodeExporterProps {
  profile: BrowserProfile;
}

export const CodeExporter: React.FC<CodeExporterProps> = ({ profile }) => {
  const [activeTab, setActiveTab] = useState<'kotlin' | 'js' | 'compose'>('kotlin');
  const [copied, setCopied] = useState(false);

  const getCodeContent = () => {
    switch (activeTab) {
      case 'kotlin':
        return getKotlinWebViewCode(profile);
      case 'js':
        return getBypassJSScript(profile);
      case 'compose':
        return getJetpackComposeCode(profile);
      default:
        return '';
    }
  };

  const getFileName = () => {
    switch (activeTab) {
      case 'kotlin':
        return 'ProfileWebViewManager.kt';
      case 'js':
        return 'BypassInjectionScript.js';
      case 'compose':
        return 'BentoDashboard.kt';
      default:
        return 'code.txt';
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getCodeContent());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('فشل نسخ الكود:', err);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([getCodeContent()], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = getFileName();
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[580px] text-right dir-rtl">
      {/* Exporter Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
            <FileCode className="w-4.5 h-4.5 text-emerald-400" />
            <span>تصدير الأكواد والسكربتات البرمجية الجاهزة للإنتاج (2026)</span>
          </h3>
          <p className="text-slate-500 text-[11px] mt-0.5">
            يقوم النظام بتحديث الأكواد ديناميكياً لتتطابق مع معايير الملف الحالي: {profile.name}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700/50 flex items-center gap-1.5 text-xs font-semibold transition-colors"
            title="تحميل الملف البرمجي"
          >
            <Download className="w-3.5 h-3.5" />
            <span>تحميل</span>
          </button>

          <button
            onClick={handleCopy}
            className="p-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-all"
            title="نسخ الكود بالكامل"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ!' : 'نسخ الكود'}</span>
          </button>
        </div>
      </div>

      {/* Code File Tabs */}
      <div className="flex bg-slate-950 p-1.5 border-b border-slate-800/60 gap-1 overflow-x-auto">
        <button
          onClick={() => {
            setActiveTab('kotlin');
            setCopied(false);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
            activeTab === 'kotlin'
              ? 'bg-slate-800 text-emerald-400 border border-slate-700/50'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-purple-500"></span>
          <span>ProfileWebViewManager.kt</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('js');
            setCopied(false);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
            activeTab === 'js'
              ? 'bg-slate-800 text-emerald-400 border border-slate-700/50'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
          <span>BypassInjectionScript.js</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('compose');
            setCopied(false);
          }}
          className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
            activeTab === 'compose'
              ? 'bg-slate-800 text-emerald-400 border border-slate-700/50'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-sky-500"></span>
          <span>BentoDashboard.kt (Compose)</span>
        </button>
      </div>

      {/* Code Text Window */}
      <div className="flex-1 bg-slate-950 p-4 font-mono text-xs overflow-auto text-left dir-ltr relative select-text">
        <pre className="text-slate-300 leading-relaxed whitespace-pre font-mono">
          <code>{getCodeContent()}</code>
        </pre>
      </div>

      {/* Architectural tips footer */}
      <div className="bg-slate-950 p-3 border-t border-slate-800 flex items-center gap-2.5 text-right">
        <Star className="w-4 h-4 text-emerald-400 shrink-0" />
        <p className="text-[10px] text-slate-400 leading-normal">
          {activeTab === 'kotlin' && 'نصيحة معمارية: تأكد من تفعيل ProGuard أو R8 لحماية كود الاتصال بالوكيل وتشفير قاعدة بيانات SQLCipher في الإنتاج.'}
          {activeTab === 'js' && 'نصيحة معمارية: يجب حقن هذا السكربت عبر WebView.evaluateJavascript في حدث document.startDocs لتفادي تسريب بصمة المتصفح قبل تحميل أي محتوى.'}
          {activeTab === 'compose' && 'نصيحة معمارية: تم تصميم عناصر Bento Grid لتتوافق مع معايير Material Design 3، وتدعم الوضع الداكن وتعديل حجم الخطوط تلقائياً.'}
        </p>
      </div>
    </div>
  );
};
