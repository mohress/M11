/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BrowserProfile } from '../types';
import { 
  Globe, 
  ShieldAlert, 
  Zap, 
  Trash2, 
  Play, 
  Square,
  Facebook, 
  Linkedin, 
  Twitter, 
  MessageSquare, 
  Chrome, 
  Smartphone, 
  Cpu, 
  Layers,
  Sparkles
} from 'lucide-react';

interface ProfileCardProps {
  profile: BrowserProfile;
  onSelect: (profile: BrowserProfile) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string) => void;
  isSelected: boolean;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  profile,
  onSelect,
  onDelete,
  onToggleActive,
  isSelected,
}) => {
  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'Facebook':
        return <Facebook className="w-5 h-5 text-blue-500" />;
      case 'LinkedIn':
        return <Linkedin className="w-5 h-5 text-sky-600" />;
      case 'Twitter':
        return <Twitter className="w-5 h-5 text-white" />;
      case 'WhatsApp':
        return <MessageSquare className="w-5 h-5 text-emerald-500" />;
      default:
        return <Globe className="w-5 h-5 text-purple-400" />;
    }
  };

  const getPlatformIcon = (platform: string) => {
    if (platform.includes('Android')) {
      return <Smartphone className="w-3.5 h-3.5 mr-1" />;
    }
    return <Chrome className="w-3.5 h-3.5 mr-1" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={() => onSelect(profile)}
      id={`profile-card-${profile.id}`}
      className={`relative p-5 rounded-2xl cursor-pointer border transition-all duration-300 ${
        isSelected
          ? 'bg-slate-800/90 border-emerald-500/80 shadow-lg shadow-emerald-950/20'
          : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-800/50 hover:border-slate-700'
      }`}
    >
      {/* Background ambient glow if active */}
      {profile.isActive && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center">
            {getSocialIcon(profile.socialPlatform)}
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 text-base leading-snug text-right dir-rtl">
              {profile.name}
            </h3>
            <span className="inline-flex items-center text-xs text-slate-400 mt-1">
              {getPlatformIcon(profile.targetPlatform)}
              {profile.targetPlatform}
            </span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(profile.id);
          }}
          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
          title="حذف الملف"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs mb-4">
        <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60">
          <span className="text-slate-500 block mb-1">البروتوكول والوكيل</span>
          <span className="font-mono text-emerald-400 font-medium">
            {profile.proxy.type} &middot; {profile.proxy.host}:{profile.proxy.port}
          </span>
        </div>

        <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60">
          <span className="text-slate-500 block mb-1">عنوان IP الحالي</span>
          <span className="font-mono text-sky-400 font-medium">
            {profile.currentIp}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800/80 pt-3.5 mt-2">
        <div className="flex items-center gap-2">
          {profile.prototype.toStringProtection && (
            <span className="p-1 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-md text-[10px]" title="حماية Prototype فعالة">
              toString
            </span>
          )}
          {profile.proxy.dnsLeakProtection && (
            <span className="p-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-md text-[10px]" title="منع تسريب DNS">
              DNS
            </span>
          )}
          {profile.env.batterySimulation.enabled && (
            <span className="p-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-md text-[10px]" title="محاكاة طاقة البطارية">
              {profile.env.batterySimulation.level}%🔋
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleActive(profile.id);
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 ${
            profile.isActive
              ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold'
          }`}
        >
          {profile.isActive ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>إيقاف</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>تشغيل سريع</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};
