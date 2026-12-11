# WorkRoster – Smart Shift Calendar

تطبيق ويب تقدّمي (PWA) يعمل على الهاتف ويُثبَّت كتطبيق، ويعمل بدون إنترنت بعد أول فتح. لا يحتاج أي مكتبات أو خطوات بناء.

## التشغيل محليًا
```powershell
py -m http.server 8770 --directory WorkRoster
```
ثم افتح http://localhost:8770

## التثبيت على الهاتف
ارفع مجلد `WorkRoster` على أي استضافة HTTPS (مثل GitHub Pages أو Netlify أو Cloudflare Pages)، ثم افتح الرابط من الهاتف:
- أندرويد (Chrome): القائمة ← «تثبيت التطبيق» / «إضافة إلى الشاشة الرئيسية».
- آيفون (Safari): زر المشاركة ← «إضافة إلى الشاشة الرئيسية».

## نسخة أندرويد (APK)
مشروع الأندرويد في المجلد `WorkRoster-android` (Capacitor). بعد أي تعديل على ملفات `WorkRoster`:
```powershell
cd ..\WorkRoster-android; npx cap sync android; cd android; $env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"; .\gradlew.bat assembleDebug
```
الناتج: `WorkRoster-android\android\app\build\outputs\apk\debug\app-debug.apk`

## الملفات
- `index.html` – الهيكل
- `css/app.css` – التصميم والثيمات
- `js/i18n.js` – النصوص العربية والإنجليزية
- `js/holidays.js` – الإجازات الرسمية (الهجرية تُحسب بتقويم أم القرى)
- `js/app.js` – منطق التطبيق (التقويم، الدورة، الشريط الذكي، البحث، الإجازات، الملاحظات، التذكيرات، المشاركة)
- `js/cloud.js` – الاتصال بخادم الفريق (Supabase): الانضمام لفريق، طلبات الإجازة، واستقبال تعديلات المشرف (صفحة «فريقي»). لوحة المشرف في تطبيق `WorkRosterPro`.
- `sw.js` + `manifest.webmanifest` – العمل دون اتصال والتثبيت

البيانات تُحفظ على الجهاز (localStorage). يمكن أخذ نسخة احتياطية من: تخصيص ← الاستيراد والمشاركة ← نسخة احتياطية كاملة.

## ملاحظة عن التذكيرات
تصل إشعارات التذكير عندما يكون التطبيق مفتوحًا أو في الخلفية حديثًا. لإشعارات مضمونة والتطبيق مغلق تمامًا، يلزم تغليفه كتطبيق أصلي (مثل Capacitor) واستخدام الإشعارات المحلية.
