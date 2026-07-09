/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserProfile } from '../types';

export const INITIAL_PROFILES: BrowserProfile[] = [
  {
    id: 'prof-1',
    name: 'حساب تمويل فيسبوك - القاهرة',
    socialPlatform: 'Facebook',
    targetPlatform: 'Android Mobile',
    isActive: false,
    currentIp: '197.34.122.45',
    createdAt: '2026-07-01',
    usageCount: 42,
    proxy: {
      type: 'SOCKS5',
      host: 'socks.cairo-isp.net',
      port: '1080',
      username: 'egypt_premium_user',
      password: '•••••••••••••',
      dnsLeakProtection: true,
      dnsOverSocks: true,
      tcpTuning: {
        ttl: 64, // Standard Linux/Android
        windowSize: 64240,
        ja3Fingerprint: '771,4865-4866-4867-49195-49199,65281-0-23-35,23-24,0',
        ja4Fingerprint: 't13d3112h2_e007_0100_1002'
      },
      ipv6RouteMatching: true,
    },
    env: {
      userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-S918B Build/TP1A.220624.014) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36',
      secChUa: '"Chromium";v="116", "Not)A;Brand";v="24", "Google Chrome";v="116"',
      secChUaMobile: '?1',
      secChUaPlatform: '"Android"',
      gpuRenderer: 'Adreno (TM) 740',
      gpuVendor: 'Qualcomm',
      deviceMemory: 8,
      cpuCores: 8,
      languages: ['ar-EG', 'ar', 'en-US', 'en'],
      timezone: 'Africa/Cairo',
      currency: 'EGP',
      batterySimulation: {
        enabled: true,
        level: 82,
        charging: false,
      },
      networkType: 'wifi',
    },
    prototype: {
      toStringProtection: true,
      vibratePruning: false, // Keep vibration since it's mobile
      hardwareSensorFuzzing: true,
      touchFuzzing: true,
      fontBoundingBoxSimulation: true,
    },
  },
  {
    id: 'prof-2',
    name: 'لينكدإن بريميوم - الرياض',
    socialPlatform: 'LinkedIn',
    targetPlatform: 'Desktop Chrome',
    isActive: false,
    currentIp: '94.244.15.89',
    createdAt: '2026-07-03',
    usageCount: 18,
    proxy: {
      type: 'HTTPS',
      host: 'sa.riyadh-proxy.org',
      port: '443',
      username: 'saudi_business_corp',
      password: '•••••••••••••',
      dnsLeakProtection: true,
      dnsOverSocks: false,
      tcpTuning: {
        ttl: 128, // Standard Windows
        windowSize: 65535,
        ja3Fingerprint: '771,4865-4866-4867-49195-49199,0-23-35,23-24,0',
        ja4Fingerprint: 't13d3112h2_e007_0100_0000'
      },
      ipv6RouteMatching: false,
    },
    env: {
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.0.0 Safari/537.36',
      secChUa: '"Chromium";v="118", "Not=A?Brand";v="99", "Google Chrome";v="118"',
      secChUaMobile: '?0',
      secChUaPlatform: '"Windows"',
      gpuRenderer: 'NVIDIA GeForce RTX 4070 Ti/PCIe/SSE2',
      gpuVendor: 'NVIDIA Corporation',
      deviceMemory: 16,
      cpuCores: 12,
      languages: ['ar-SA', 'ar', 'en-US', 'en'],
      timezone: 'Asia/Riyadh',
      currency: 'SAR',
      batterySimulation: {
        enabled: true,
        level: 100,
        charging: true,
      },
      networkType: 'ethernet',
    },
    prototype: {
      toStringProtection: true,
      vibratePruning: true, // Prune vibrate on desktop!
      hardwareSensorFuzzing: false,
      touchFuzzing: false,
      fontBoundingBoxSimulation: true,
    },
  },
  {
    id: 'prof-3',
    name: 'تويتر المؤثرين - دبي SOCKS5',
    socialPlatform: 'Twitter',
    targetPlatform: 'iOS Mobile',
    isActive: false,
    currentIp: '185.111.43.102',
    createdAt: '2026-07-05',
    usageCount: 89,
    proxy: {
      type: 'SOCKS5',
      host: 'dubai-isp.premium-socks.io',
      port: '1080',
      username: 'emirates_ads_agency',
      password: '•••••••••••••',
      dnsLeakProtection: true,
      dnsOverSocks: true,
      tcpTuning: {
        ttl: 64, // Standard iOS/Darwin
        windowSize: 65535,
        ja3Fingerprint: '771,4865-4866-4867-49196,0-11-10,23-24,0',
        ja4Fingerprint: 'i13d1112h2_e007_0100_1002'
      },
      ipv6RouteMatching: true,
    },
    env: {
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
      secChUa: '', // Safari doesn't send Sec-CH-UA by default
      secChUaMobile: '?1',
      secChUaPlatform: '"iOS"',
      gpuRenderer: 'Apple GPU',
      gpuVendor: 'Apple Inc.',
      deviceMemory: 6,
      cpuCores: 6,
      languages: ['en-AE', 'ar-AE', 'en-US'],
      timezone: 'Asia/Dubai',
      currency: 'AED',
      batterySimulation: {
        enabled: true,
        level: 45,
        charging: false,
      },
      networkType: 'cellular',
    },
    prototype: {
      toStringProtection: true,
      vibratePruning: false,
      hardwareSensorFuzzing: true,
      touchFuzzing: true,
      fontBoundingBoxSimulation: true,
    },
  }
];
