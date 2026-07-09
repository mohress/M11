/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PlatformType = 'Android Mobile' | 'Desktop Chrome' | 'iOS Mobile';

export type SocialPlatform =
  | 'Facebook'
  | 'LinkedIn'
  | 'Google Ads'
  | 'TikTok'
  | 'Twitter'
  | 'WhatsApp'
  | 'Stripe'
  | 'Custom';

export type ProxyType = 'SOCKS5' | 'HTTPS' | 'Direct';

export interface ProxySettings {
  type: ProxyType;
  host: string;
  port: string;
  username?: string;
  password?: string;
  dnsLeakProtection: boolean;
  dnsOverSocks: boolean;
  tcpTuning: {
    ttl: number; // e.g. 64 for Android/Linux, 128 for Windows
    windowSize: number; // e.g. 65535
    ja3Fingerprint: string;
    ja4Fingerprint: string;
  };
  ipv6RouteMatching: boolean;
}

export interface EnvironmentSettings {
  userAgent: string;
  secChUa: string;
  secChUaMobile: string;
  secChUaPlatform: string;
  gpuRenderer: string;
  gpuVendor: string;
  deviceMemory: number; // GB
  cpuCores: number;
  languages: string[]; // e.g. ['ar-EG', 'ar', 'en-US']
  timezone: string; // e.g. 'Africa/Cairo'
  currency: string; // e.g. 'EGP'
  batterySimulation: {
    enabled: boolean;
    level: number;
    charging: boolean;
  };
  networkType: 'wifi' | 'cellular' | 'ethernet';
}

export interface PrototypeSettings {
  toStringProtection: boolean;
  vibratePruning: boolean; // prune vibrate on desktop
  hardwareSensorFuzzing: boolean; // micro motion fluctuations
  touchFuzzing: boolean; // realistic Touch.force and Touch.radiusX
  fontBoundingBoxSimulation: boolean;
}

export interface BrowserProfile {
  id: string;
  name: string;
  socialPlatform: SocialPlatform;
  targetPlatform: PlatformType;
  proxy: ProxySettings;
  env: EnvironmentSettings;
  prototype: PrototypeSettings;
  isActive: boolean;
  currentIp: string;
  createdAt: string;
  usageCount: number;
}
