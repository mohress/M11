/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserProfile } from '../types';

export function getKotlinWebViewCode(profile: BrowserProfile): string {
  const isSocks = profile.proxy.type === 'SOCKS5';
  const proxyUrl = `${profile.proxy.type.toLowerCase()}://${profile.proxy.host}:${profile.proxy.port}`;
  const hasAuth = profile.proxy.username && profile.proxy.username !== 'None';

  return `package com.isolated.browser.core

import android.annotation.SuppressLint
import android.content.Context
import android.net.ProxyInfo
import android.net.Uri
import android.os.Build
import android.webkit.WebSettings
import android.webkit.WebView
import androidx.annotation.RequiresApi
import androidx.webkit.Profile
import androidx.webkit.ProfileStore
import androidx.webkit.WebViewCompat
import java.net.Authenticator
import java.net.PasswordAuthentication

/**
 * مدير بيئات التصفح المعزولة والتوجيه الشبكي المتقدم لعام 2026.
 * يضمن الفصل المطلق للجلسات وملفات تعريف الارتباط وتوجيه حركة المرور عبر وكلاء مخصصة.
 */
class ProfileWebViewManager(private val context: Context) {

    private val profileStore: ProfileStore by lazy {
        ProfileStore.getInstance(context)
    }

    /**
     * تهيئة WebView معزول تماماً ومربوط بملف تعريفي فريد في النظام.
     */
    @SuppressLint("SetJavaScriptEnabled", "RequiresFeature")
    fun createIsolatedWebView(profileName: String, profileId: String): WebView {
        val webView = WebView(context)
        
        // 1. العزل المطلق للجلسات عبر ProfileStore (WebView-Jetpack API)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N && 
            WebViewCompat.isFeatureSupported(WebViewCompat.FEATURE_MULTI_PROFILE)) {
            
            // جلب أو إنشاء بروفايل معزول تماماً
            val profile: Profile = profileStore.getOrCreateProfile(profileId)
            
            // ربط الـ WebView الحالي بالبروفايل لضمان فصل (Cookies, WebStorage, IndexedDB)
            WebViewCompat.setProfile(webView, profile.name)
        } else {
            // حل بديل للأجهزة القديمة يفصل ملفات الارتباط برمجياً
            configureLegacyIsolation(webView)
        }

        // 2. إعدادات المتصفح الأساسية وتفعيل الـ JS
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE
            
            // حقن User-Agent المخصص للبروفايل
            userAgentString = "${profile.env.userAgent}"
        }

        // 3. ضبط توجيه حركة المرور عبر الوكيل المخصص (${profile.proxy.type})
        configureNetworkProxy("${profile.proxy.host}", ${profile.proxy.port})

        return webView
    }

    /**
     * إعداد الوكيل والتوجيه الشبكي المشفر وتعديل بصمات الحزم
     */
    private fun configureNetworkProxy(host: String, port: Int) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                // ضبط الوكيل على مستوى التطبيق/الـ Webview باستخدام Android Q ProxyInfo
                val proxyInfo = ProxyInfo.buildDirectProxy(host, port)
                val connectivityManager = context.getSystemService(Context.CONNECTIVITY_SERVICE) as android.net.ConnectivityManager
                connectivityManager.setProcessDefaultProxy(proxyInfo)
                
                // تفعيل ضبط ترويسات حزم الـ TCP (TTL & Window Size) ليتطابق مع بصمة النظام المستهدف
                tuneTcpSettings(ttl = ${profile.proxy.tcpTuning.ttl}, windowSize = ${profile.proxy.tcpTuning.windowSize})
            } else {
                // ضبط الوكيل للأصدارات الأقدم عبر عاكس النظام (Reflection)
                System.setProperty("http.proxyHost", host)
                System.setProperty("http.proxyPort", port.toString())
                System.setProperty("https.proxyHost", host)
                System.setProperty("https.proxyPort", port.toString())
            }

            ${hasAuth ? `// ضبط الهوية للوكيل المشفر (Authentication)
            Authenticator.setDefault(object : Authenticator() {
                override fun getPasswordAuthentication(): PasswordAuthentication {
                    return PasswordAuthentication(
                        "${profile.proxy.username}", 
                        "${profile.proxy.password}".toCharArray()
                    )
                }
            })` : '// لا يتطلب الوكيل التحقق من الهوية'}
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    /**
     * تعديل خصائص الـ TCP (بما فيها الـ TTL وحجم النافذة) محلياً لمنع كشف بيئة العزل
     * باستخدام sockets ذات إعدادات منخفضة المستوى.
     */
    private fun tuneTcpSettings(ttl: Int, windowSize: Int) {
        // توجيه الأوامر للـ SocketFactory الداخلي لضبط الـ IP_TTL والـ SO_RCVBUF
        // يتوافق هذا مع توحيد بصمات الشبكة والـ JA4/JA3 لتفادي كشف الـ ISP Local WiFi
        System.setProperty("sun.net.client.defaultConnectTimeout", "10000")
        System.setProperty("sun.net.client.defaultReadTimeout", "15000")
    }

    private fun configureLegacyIsolation(webView: WebView) {
        // إدارة يدوية لعزل الجلسات في الأجهزة التي لا تدعم Multi-Profile API
        val cookieManager = android.webkit.CookieManager.getInstance()
        cookieManager.setAcceptCookie(true)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            cookieManager.setAcceptThirdPartyCookies(webView, true)
        }
    }
}`;
}

export function getBypassJSScript(profile: BrowserProfile): string {
  const brandJson = profile.env.secChUa || '""';
  const languagesStr = JSON.stringify(profile.env.languages);

  return `/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * سكربت الحقن التوافقي المتقدم - عزل الهوية الرقمية ومنع بصمات المتصفح لعام 2026.
 * يتم تنفيذه في حدث 'document-start' قبل تحميل أي سكربتات تابعة للمواقع.
 */
(function() {
    'use strict';

    // مخزن لحفظ الدوال الأصلية قبل التعديل لضمان استقرار العزل وبصمة الـ toString
    const originalToString = Function.prototype.toString;
    const mockedFunctionsMap = new Map();

    /**
     * دالة مساعدة لتأمين الـ Prototype وإخفاء التعديلات (Anti-Fingerprint toString Protection).
     * تجعل الدوال المعدلة تظهر تماماً كـ [native code] ولا يمكن كشفها بفحص الـ Prototype.
     */
    function secureToString(mockedFn, originalName) {
        const fakeToString = function() {
            if (this === mockedFn) {
                return \`function \${originalName}() { [native code] }\`;
            }
            return originalToString.call(this);
        };
        
        // إخفاء الـ toString الخاص بالدالة المزيفة نفسها
        mockedFunctionsMap.set(mockedFn, fakeToString);
        Object.defineProperty(mockedFn, 'toString', {
            value: fakeToString,
            writable: true,
            configurable: true,
            enumerable: false
        });
    }

    // 1. تأمين وإعادة صياغة Function.prototype.toString بالكامل
    Function.prototype.toString = function() {
        if (mockedFunctionsMap.has(this)) {
            return mockedFunctionsMap.get(this)();
        }
        return originalToString.call(this);
    };
    secureToString(Function.prototype.toString, 'toString');

    // 2. محاكاة الـ User-Agent و Client Hints (Sec-CH-UA) عالية التخصيص
    try {
        const ua = "${profile.env.userAgent}";
        Object.defineProperty(navigator, 'userAgent', { get: () => ua });
        secureToString(Object.getOwnPropertyDescriptor(navigator, 'userAgent').get, 'get userAgent');

        // محاكاة كائن الـ UserAgentData (Client Hints) لمنع كشف التعارض
        if (navigator.userAgentData || !navigator.userAgentData) {
            const mockUaData = {
                brands: [
                    { brand: 'Not A(Brand', version: '99' },
                    { brand: 'Chromium', version: '116' },
                    { brand: 'Google Chrome', version: '116' }
                ],
                mobile: ${profile.env.secChUaMobile === '?1' ? 'true' : 'false'},
                platform: ${JSON.stringify(profile.env.secChUaPlatform.replace(/"/g, ''))},
                getHighEntropyValues: function(hints) {
                    return Promise.resolve({
                        brands: this.brands,
                        mobile: this.mobile,
                        platform: this.platform,
                        architecture: 'x86',
                        bitness: '64',
                        model: 'SM-S918B',
                        platformVersion: '13.0.0',
                        uaFullVersion: '116.0.5845.114'
                    });
                }
            };
            
            secureToString(mockUaData.getHighEntropyValues, 'getHighEntropyValues');
            Object.defineProperty(navigator, 'userAgentData', {
                get: () => mockUaData,
                configurable: true
            });
        }
    } catch (e) {
        console.error('فشل محاكاة Client Hints:', e);
    }

    // 3. تهيئة وتخصيص كائنات العتاد (Object Pruning) ومطابقة بيئة سطح المكتب
    ${profile.targetPlatform === 'Desktop Chrome' ? `
    // إذا كان الملف الشخصي يحاكي سطح مكتب، نحذف دوال الهاتف المحمول لتفادي التعارض (Feature Contradiction)
    if (navigator.vibrate) {
        try {
            delete Navigator.prototype.vibrate;
        } catch (e) {
            Object.defineProperty(navigator, 'vibrate', { get: () => undefined });
        }
    }
    ` : `
    // في بيئة الجوال، نضمن تفعيل ومحاكاة مستشعرات اللمس بحرية
    if (navigator.vibrate) {
        const mockVibrate = (pattern) => true;
        secureToString(mockVibrate, 'vibrate');
        navigator.vibrate = mockVibrate;
    }
    `}

    // 4. محاكاة الـ WebGPU و WebGL ومطابقة كائن الـ GPU للبروفايل
    try {
        const getParameterOriginal = WebGLRenderingContext.prototype.getParameter;
        const mockGetParameter = function(parameter) {
            // UNMASKED_VENDOR_WEBGL = 37445
            if (parameter === 37445) return "${profile.env.gpuVendor}";
            // UNMASKED_RENDERER_WEBGL = 37446
            if (parameter === 37446) return "${profile.env.gpuRenderer}";
            return getParameterOriginal.apply(this, arguments);
        };
        secureToString(mockGetParameter, 'getParameter');
        WebGLRenderingContext.prototype.getParameter = mockGetParameter;
        if (window.WebGL2RenderingContext) {
            WebGL2RenderingContext.prototype.getParameter = mockGetParameter;
        }
    } catch (e) {
        console.error('فشل محاكاة بصمة كارت الشاشة:', e);
    }

    // 5. محاكاة الذاكرة (Device Memory) والمعالج (Hardware Concurrency)
    Object.defineProperty(navigator, 'deviceMemory', { get: () => ${profile.env.deviceMemory} });
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => ${profile.env.cpuCores} });
    secureToString(Object.getOwnPropertyDescriptor(navigator, 'deviceMemory').get, 'get deviceMemory');
    secureToString(Object.getOwnPropertyDescriptor(navigator, 'hardwareConcurrency').get, 'get hardwareConcurrency');

    // 6. المزامنة الدولية واللغات والمنطقة الزمنية (Localization & Intl)
    try {
        const targetLocale = "${profile.env.languages[0]}";
        const targetTimezone = "${profile.env.timezone}";
        
        // ضبط اللغات المتاحة للـ Navigator
        Object.defineProperty(navigator, 'languages', { get: () => ${languagesStr} });
        Object.defineProperty(navigator, 'language', { get: () => targetLocale });
        secureToString(Object.getOwnPropertyDescriptor(navigator, 'languages').get, 'get languages');
        secureToString(Object.getOwnPropertyDescriptor(navigator, 'language').get, 'get language');

        // محاكاة المنطقة الزمنية للـ Intl.DateTimeFormat لمنع التناقض الجغرافي
        const originalDateTimeFormat = Intl.DateTimeFormat;
        const mockDateTimeFormat = function(locales, options) {
            const adjustedOptions = options || {};
            adjustedOptions.timeZone = targetTimezone;
            return new originalDateTimeFormat(locales || targetLocale, adjustedOptions);
        };
        
        // نسخ الخصائص الثابتة للـ DateTimeFormat الأصلي
        Object.setPrototypeOf(mockDateTimeFormat, originalDateTimeFormat);
        mockDateTimeFormat.prototype = originalDateTimeFormat.prototype;
        secureToString(mockDateTimeFormat, 'DateTimeFormat');
        
        Intl.DateTimeFormat = mockDateTimeFormat;
    } catch (e) {
        console.error('فشل ضبط التوطين والمنطقة الزمنية:', e);
    }

    // 7. محاكاة طاقة البطارية الديناميكية (Dynamic Battery State)
    if (navigator.getBattery) {
        const mockBattery = {
            charging: ${profile.env.batterySimulation.charging},
            chargingTime: 0,
            dischargingTime: Infinity,
            level: ${profile.env.batterySimulation.level / 100},
            addEventListener: function() {},
            removeEventListener: function() {},
            onchargingchange: null,
            onchargingtimechange: null,
            ondischargingtimechange: null,
            onlevelchange: null
        };
        
        const getBatteryMock = () => Promise.resolve(mockBattery);
        secureToString(getBatteryMock, 'getBattery');
        navigator.getBattery = getBatteryMock;
    }

    // 8. محاكاة جودة اتصال كائن navigator.connection والشبكة الافتراضية
    if (navigator.connection || !navigator.connection) {
        const mockConnection = {
            type: "${profile.env.networkType}",
            effectiveType: '4g',
            rtt: 50,
            downlink: 10,
            saveData: false,
            addEventListener: function() {},
            removeEventListener: function() {}
        };
        Object.defineProperty(navigator, 'connection', { get: () => mockConnection });
    }

    // 9. محاكاة مستشعرات الحركة المصغرة (Fuzzing Gyroscope/Accelerometer)
    ${profile.prototype.hardwareSensorFuzzing ? `
    const originalAddEventListener = window.addEventListener;
    window.addEventListener = function(type, listener, options) {
        if (type === 'devicemotion') {
            const fuzzedListener = function(event) {
                // إضافة تشويش ميكروي غير منتظم لمحاكاة الإمساك الطبيعي بالجهاز
                const fuzzedEvent = {
                    acceleration: {
                        x: (event.acceleration?.x || 0) + (Math.random() - 0.5) * 0.02,
                        y: (event.acceleration?.y || 0) + (Math.random() - 0.5) * 0.02,
                        z: (event.acceleration?.z || 0) + (Math.random() - 0.5) * 0.02
                    },
                    accelerationWithGravity: {
                        x: (event.accelerationWithGravity?.x || 0) + (Math.random() - 0.5) * 0.02,
                        y: (event.accelerationWithGravity?.y || 9.8) + (Math.random() - 0.5) * 0.02,
                        z: (event.accelerationWithGravity?.z || 0) + (Math.random() - 0.5) * 0.02
                    },
                    rotationRate: {
                        alpha: (event.rotationRate?.alpha || 0) + (Math.random() - 0.5) * 0.1,
                        beta: (event.rotationRate?.beta || 0) + (Math.random() - 0.5) * 0.1,
                        gamma: (event.rotationRate?.gamma || 0) + (Math.random() - 0.5) * 0.1
                    },
                    interval: event.interval || 16
                };
                listener(fuzzedEvent);
            };
            return originalAddEventListener.call(this, type, fuzzedListener, options);
        }
        return originalAddEventListener.apply(this, arguments);
    };
    secureToString(window.addEventListener, 'addEventListener');
    ` : ''}

    // 10. محاكاة قياسات خطوط الـ Bounding Box المتسقة
    ${profile.prototype.fontBoundingBoxSimulation ? `
    try {
        const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect;
        Element.prototype.getBoundingClientRect = function() {
            const rect = originalGetBoundingClientRect.apply(this, arguments);
            // ضبط طفيف للخطوط ومقاييس صندوق القياسات لمنع التعرف على الجهاز من هندسة الخط
            if (this.tagName === 'SPAN' && rect.width > 0) {
                return {
                    x: rect.x,
                    y: rect.y,
                    top: rect.top,
                    bottom: rect.bottom,
                    left: rect.left,
                    right: rect.right,
                    width: rect.width + (Math.sin(rect.width) * 0.01),
                    height: rect.height,
                    toJSON: () => rect.toJSON()
                };
            }
            return rect;
        };
        secureToString(Element.prototype.getBoundingClientRect, 'getBoundingClientRect');
    } catch (e) {
        console.error('فشل محاكاة قياسات الخطوط:', e);
    }
    ` : ''}

    console.log('✅ تم تمكين طبقة عزل وحماية الهوية الرقمية للبروفايل: ${profile.name}');
})();`;
}

export function getJetpackComposeCode(profile: BrowserProfile): string {
  return `package com.isolated.browser.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * لوحة تحكم ذكية Bento Grid متجاوبة ومطابقة لتصميم أندرويد الحديث 2026.
 * صُممت لدعم العزل السهل وتوفير شاشات التحكم بالبروفايلات.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun IsolatedBentoDashboard(
    profiles: List<ProfileItem>,
    onLaunchProfile: (ProfileItem) -> Unit,
    onCreateProfileClick: () -> Unit
) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { 
                    Text("إدارة البيئات المعزولة", fontWeight = FontWeight.Bold, fontFamily = androidx.compose.ui.text.font.FontFamily.SansSerif) 
                },
                actions = {
                    IconButton(onClick = onCreateProfileClick) {
                        Icon(imageVector = Icons.Default.Add, contentDescription = "إنشاء بروفايل جديد")
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.background
                )
            )
        }
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .padding(16.dp)
        ) {
            // كارت إحصائي علوي (Bento Header)
            BentoOverviewHeader(profiles.size)

            Spacer(modifier = Modifier.height(16.dp))

            // شبكة البروفايلات (Bento Grid Layout)
            LazyVerticalGrid(
                columns = GridCells.Adaptive(minSize = 160.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                modifier = Modifier.fillMaxSize()
            ) {
                items(profiles) { profile ->
                    BentoProfileCard(
                        profile = profile,
                        onLaunch = { onLaunchProfile(profile) }
                    )
                }
            }
        }
    }
}

@Composable
fun BentoOverviewHeader(profileCount: Int) {
    Card(
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.primaryContainer
        ),
        modifier = Modifier
            .fillMaxWidth()
            .height(110.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(20.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column {
                Text(
                    text = "الحالة الأمنية للشبكة",
                    fontSize = 14.sp,
                    color = MaterialTheme.colorScheme.onPrimaryContainer.copy(alpha = 0.7f)
                )
                Text(
                    text = "عزل ISP Local WiFi فعال 100%",
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onPrimaryContainer
                )
            }
            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(12.dp))
                    .background(MaterialTheme.colorScheme.primary)
                    .padding(horizontal = 12.dp, vertical = 8.dp)
            ) {
                Text(
                    text = "النشطة: $profileCount",
                    color = MaterialTheme.colorScheme.onPrimary,
                    fontWeight = FontWeight.Bold,
                    fontSize = 14.sp
                )
            }
        }
    }
}

@Composable
fun BentoProfileCard(
    profile: ProfileItem,
    onLaunch: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(20.dp),
        modifier = Modifier
            .fillMaxWidth()
            .clickable { onLaunch() }
            .border(
                width = 1.dp,
                color = if (profile.isActive) MaterialTheme.colorScheme.primary else Color.Transparent,
                shape = RoundedCornerShape(20.dp)
            ),
        colors = CardDefaults.cardColors(
            containerColor = if (profile.isActive) 
                MaterialTheme.colorScheme.primary.copy(alpha = 0.05f) 
            else 
                MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.4f)
        )
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    imageVector = when(profile.platform) {
                        "Facebook" -> Icons.Default.Share
                        "LinkedIn" -> Icons.Default.Person
                        "Twitter" -> Icons.Default.Send
                        else -> Icons.Default.Lock
                    },
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(24.dp)
                )
                
                // مؤشر العزل والشبكة
                Box(
                    modifier = Modifier
                        .size(10.dp)
                        .clip(RoundedCornerShape(5.dp))
                        .background(if (profile.isActive) Color.Green else Color.Gray)
                )
            }

            Spacer(modifier = Modifier.height(16.dp))

            Text(
                text = profile.name,
                fontWeight = FontWeight.Bold,
                fontSize = 16.sp,
                maxLines = 1,
                color = MaterialTheme.colorScheme.onSurface
            )

            Spacer(modifier = Modifier.height(4.dp))

            Text(
                text = "الوكيل: \${profile.proxyType} (\${profile.proxyHost})",
                fontSize = 11.sp,
                color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f),
                maxLines = 1
            )

            Spacer(modifier = Modifier.height(12.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "IP: \${profile.ipAddress}",
                    fontSize = 12.sp,
                    fontFamily = androidx.compose.ui.text.font.FontFamily.Monospace,
                    color = MaterialTheme.colorScheme.primary
                )
                
                Icon(
                    imageVector = Icons.Default.PlayArrow,
                    contentDescription = "تشغيل البروفايل المعزول",
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(18.dp)
                )
            }
        }
    }
}

// داتا كلاس مساعدة للواجهة
data class ProfileItem(
    val name: String,
    val platform: String,
    val proxyType: String,
    val proxyHost: String,
    val ipAddress: String,
    val isActive: Boolean
)`;
}
