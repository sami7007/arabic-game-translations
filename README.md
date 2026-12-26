<div dir="rtl">

# ترجمات سامي

**الموقع:** https://sami7007.github.io/arabic-game-translations/

موقع من ملف واحد (`index.html`) يعرض برامجك ويتيح تحميلها، بلا frameworks ولا build، ومجاني بالكامل.

ملفات exe **لا توضع في المستودع**، بل تُرفع إلى **GitHub Releases** (مجانية، وحدّ الملف الواحد 2GB). روابط التحميل في الموقع بهذه الصيغة:

```
https://github.com/sami7007/arabic-game-translations/releases/latest/download/اسم-الملف.exe
```

كلمة `latest` تعني أن الرابط يشير دائماً إلى **آخر Release**. فإذا نشرت إصداراً جديداً **بنفس اسم الملف**، يتحدّث الرابط وحده دون أي تعديل في الموقع.

| الملف | وظيفته |
|---|---|
| `index.html` | الموقع كاملاً، والإعدادات في أعلاه |
| `README.md` | هذا الشرح |
| `.gitignore` | يمنع رفع ملفات exe إلى المستودع بالخطأ |

---

## 1) إنشاء المستودع ورفع index.html

### من موقع GitHub

1. ادخل [github.com](https://github.com) واضغط **+** أعلى الصفحة ← **New repository**.
2. اكتب اسم المستودع بحروف إنجليزية بلا مسافات، مثل `arabic-game-translations`.
3. اختر **Public**. هذا ضروري لسببين:
   - ملفات الـ Releases في المستودع الخاص لا يستطيع الزوّار تحميلها.
   - GitHub Pages المجانية تحتاج مستودعاً عاماً.
4. اضغط **Create repository**.
5. في صفحة المستودع: **Add file ← Upload files**، واسحب `index.html` و`README.md` و`.gitignore`، ثم **Commit changes**.

> ملفّ `.gitignore` يبدأ بنقطة فقد يكون مخفياً. على الماك اضغط `Cmd + Shift + .` داخل Finder لإظهاره. رفعه اختياري لكنه مفيد.

### أو من الطرفية (gh CLI)

```bash
cd path/to/site
git init -b main
git add index.html README.md .gitignore
git commit -m "Initial site"
gh repo create arabic-game-translations --public --source . --push
```

---

## 2) إنشاء Release ورفع ملفات exe

### قبل الرفع: سمِّ الملفات صحيحاً

- **حروف إنجليزية بلا مسافات** مثل `GameName-Arabic.exe`. قد يغيّر GitHub أسماء الملفات التي فيها مسافات أو حروف عربية أو رموز (المسافة مثلاً تصير نقطة)، فلا يطابق الاسمُ ما في الموقع.
- **الاسم حسّاس لحالة الأحرف**: `Game.exe` غير `game.exe`.
- **لا تضع رقم الإصدار في اسم الملف** (`Tool-v1.2.exe` ✗)، وإلا تغيّر الرابط مع كل إصدار وضاعت فائدة `latest`.

### من موقع GitHub

1. صفحة المستودع ← **Releases** (في العمود الجانبي) ← **Create a new release**.
2. **Choose a tag**: اكتب `v1.0.0` ثم **Create new tag**.
3. العنوان: مثلاً `الإصدار 1.0.0`، ويمكنك كتابة ملاحظات التغييرات في الوصف.
4. اسحب **كل** ملفات exe إلى خانة **Attach binaries**، وانتظر حتى يكتمل رفعها.
5. تأكّد أن **Set as a pre-release** غير مفعّل، وأن **Set as the latest release** مفعّل.
6. اضغط **Publish release**.

### أو من الطرفية

ضع ملفات exe في مجلد (مثلاً `exe/`) ثم:

```bash
gh release create v1.0.0 exe/*.exe --repo sami7007/arabic-game-translations --title "الإصدار 1.0.0" --notes "أول إصدار"
```

### اختبر الرابط

افتح في المتصفح (مع اسم ملفك):

```
https://github.com/sami7007/arabic-game-translations/releases/latest/download/GameName-Arabic.exe
```

يجب أن يبدأ التحميل مباشرة. ولمعرفة أسماء الملفات كما حفظها GitHub بالضبط:

```bash
gh release view --repo sami7007/arabic-game-translations --json assets -q '.assets[].name'
```

---

## 3) تعديل الإعدادات في index.html

افتح `index.html`. كل الإعدادات في أعلى الملف:

```js
const GITHUB_USER = "sami7007";
const GITHUB_REPO = "arabic-game-translations";

const PROGRAMS = [
  {
    name: "تعريب Chivalry 2",
    desc: "ترجمة مباشرة داخل اللعبة...",
    file: "Satr-Language.exe",
    version: "1.3",
    platform: "Steam – PC",
    install:   ["ثبّت اللعبة وشغّلها مرة واحدة.", "أغلق اللعبة بالكامل.", "..."],
    uninstall: ["أغلق اللعبة.", "افتح ملف التعريب.", "..."],
    note: "التعريب غير رسمي...",
  },

  // برنامج ثانٍ بالحقول الأساسية فقط:
  { name: "تعريب لعبة أخرى", desc: "وصف قصير.", file: "OtherGame-Arabic.exe", version: "1.0" },
];
```

| الحقل | معناه |
|---|---|
| `name` | اسم البرنامج كما يظهر على البطاقة |
| `desc` | وصف قصير |
| `file` | اسم ملف exe في الـ Release **حرفاً بحرف** |
| `version` | رقم الإصدار الظاهر على البطاقة (للعرض فقط، لا يؤثّر على الرابط) |
| `platform` | *(اختياري)* المنصّة، تظهر شارةً صغيرة |
| `install` | *(اختياري)* خطوات التركيب، تظهر في قائمة قابلة للفتح |
| `uninstall` | *(اختياري)* خطوات الإلغاء، في القائمة نفسها |
| `note` | *(اختياري)* تنبيه يظهر بلون مميّز فوق زر التحميل |
| `pinHash` | *(اختياري)* يجعل التحميل برقم سري، انظر القسم 6 |

انتبه إلى علامات التنصيص `"` حول كل قيمة، وإلى الفاصلة `,` بعد كل قيمة وبعد كل برنامج. خطأ واحد فيها يُخفي كل البطاقات.

**عنوان الموقع ووصفه**: تحت الإعدادات مباشرة في سطر `<title>`، وفي `<header>` في أول `<body>`.

**التعديل من المتصفّح مباشرة**: افتح `index.html` في صفحة المستودع ← أيقونة القلم ✏️ ← عدّل ← **Commit changes**. الموقع يتحدّث وحده بعد دقيقة تقريباً.

---

## 4) النشر

### الخيار أ: GitHub Pages (الأبسط، كل شيء في GitHub)

1. المستودع ← **Settings** ← **Pages**.
2. **Source**: `Deploy from a branch`. **Branch**: `main` و`/ (root)` ثم **Save**.
3. انتظر دقيقة أو اثنتين، ثم يظهر الرابط أعلى الصفحة:
   `https://sami7007.github.io/arabic-game-translations/`

أو من الطرفية:

```bash
gh api -X POST repos/sami7007/arabic-game-translations/pages -f "source[branch]=main" -f "source[path]=/"
```

### الخيار ب: Vercel

1. ادخل [vercel.com](https://vercel.com) ← **Continue with GitHub**.
2. **Add New… ← Project** ← اختر المستودع ← **Import**.
3. **Framework Preset**: `Other`. اترك Build Command وOutput Directory فارغين.
4. اضغط **Deploy**. ستحصل على رابط مثل `https://arabic-game-translations.vercel.app`.
5. كل تعديل يُدفع إلى `main` يُنشر تلقائياً خلال ثوانٍ.

> خطة Vercel المجانية (Hobby) مخصّصة للاستخدام الشخصي غير التجاري.

يمكنك استعمال الاثنين معاً، فكلاهما يقرأ من المستودع نفسه.

---

## 5) تحديث البرامج لاحقاً

> **القاعدة الأهم:** رابط `latest/download` يبحث في **آخر Release فقط**.
> لذلك يجب أن يحتوي آخر Release على **كل** ملفات exe، لا على الملف المحدَّث وحده،
> وإلا تعطّلت روابط البرامج الأخرى (خطأ 404).

### إصدار جديد لبرنامج موجود

1. أنشئ Release جديداً بوسم جديد مثل `v1.1.0`.
2. ارفع فيه الملف الجديد **بنفس الاسم القديم**، ومعه **بقية ملفات exe** كما هي.
3. (اختياري) غيّر `version` لذلك البرنامج في `index.html` ليرى الزوّار الرقم الجديد. أمّا الرابط فيعمل بلا أي تعديل.

```bash
# مجلد exe/ فيه أحدث نسخة من كل البرامج
gh release create v1.1.0 exe/*.exe --repo sami7007/arabic-game-translations --title "الإصدار 1.1.0" --notes "ما الجديد..."
```

**بديل أسرع**: استبدال الملف داخل آخر Release الموجود بدل إنشاء Release جديد:

```bash
gh release upload v1.0.0 exe/GameName-Arabic.exe --clobber --repo sami7007/arabic-game-translations
```

أو من الموقع: افتح الـ Release ← **Edit** ← احذف الملف القديم ← ارفع الجديد ← **Update release**.

### إضافة برنامج جديد

1. ارفع ملف exe إلى **آخر** Release: **Edit** ← **Attach binaries** ← **Update release**، أو:
   ```bash
   gh release upload v1.0.0 exe/NewGame-Arabic.exe --repo sami7007/arabic-game-translations
   ```
2. أضف سطراً جديداً في مصفوفة `PROGRAMS`.

### حذف برنامج

احذف سطره من `PROGRAMS`. يمكنك ترك ملفه في الـ Release أو حذفه.

### عدد التحميلات

يظهر تحت زر التحميل تلقائياً، ويُجلب من GitHub عند فتح الصفحة. الرقم هو مجموع تحميلات الملف في **كل** الإصدارات، ما دام اسمه ثابتاً.

- حذف Release قديم، أو استبدال ملف داخله (`--clobber`)، يُضيّع عدد تحميلاته. للحفاظ على المجموع أنشئ Release جديداً واترك القديم.
- يسمح GitHub بـ 60 طلباً في الساعة لكل عنوان IP. إن تجاوزها زائر يختفي العدد عنده مؤقتاً، ويبقى التحميل يعمل.

---

## 6) تحميل برقم سري

أضف `pinHash` للبرنامج في `PROGRAMS`، وقيمته بصمة الرقم السري (SHA-256) لا الرقم نفسه. ارفع ملف exe في الـ Release كالمعتاد.

لاستخراج البصمة على الماك:

```bash
printf '%s' 'الرقم-السري' | shasum -a 256
```

وعلى ويندوز (PowerShell):

```powershell
[BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes('الرقم-السري'))).Replace('-','').ToLower()
```

لإلغاء الحماية احذف سطر `pinHash`.

> هذا قفل بسيط على صفحة الموقع فقط. الملف نفسه يبقى متاحاً في صفحة Releases العامة لمن يصل إليها.

---

## 7) تسجيل التحميلات في جدول Google

يسجّل اليوم والوقت بالدقيقة واسم الملف والموقع الدقيق لكل تحميل. ما دام التسجيل مفعّلاً **لا يبدأ التحميل إلا بعد أن يوافق الزائر** على مشاركة موقعه في نافذة المتصفّح، ومن يرفض لا يُسجَّل عنه شيء. الجدول خاص بحسابك.

1. افتح https://sheets.new وسمِّ الجدول.
2. **Extensions ← Apps Script**، احذف الموجود والصق محتوى `download-log.gs` ثم احفظ.
3. **Deploy ← New deployment ← Web app**. اختر **Execute as: Me** و**Who has access: Anyone**، ثم **Deploy** ووافق على الأذونات.
4. انسخ الرابط الذي ينتهي بـ `/exec` وضعه في `LOG_URL` أعلى `index.html`.

- يظهر للزائر تنبيه بالتسجيل فوق زر التحميل ما دام `LOG_URL` مضبوطاً. أبقه، فمن حقّه أن يعرف.
- لا تشارك الجدول مع أحد، ففيه مواقع أشخاص، واحذف القديم منه حين لا تحتاجه.
- لإيقاف التسجيل وشرط الموقع اجعل `LOG_URL` فارغاً `""`.

---

## حلّ المشكلات

| المشكلة | السبب الغالب |
|---|---|
| زر التحميل يعطي 404 | اسم الملف في `PROGRAMS` لا يطابق اسمه في الـ Release حرفاً بحرف، أو الملف ليس في **آخر** Release، أو الـ Release مسوّدة (Draft) أو Pre-release، أو المستودع خاص |
| البطاقات لا تظهر | خطأ صياغة في المصفوفة: فاصلة أو علامة تنصيص ناقصة. اضغط F12 وافتح Console لترى الخطأ |
| التعديل لا يظهر في الموقع | النشر يحتاج دقيقة أو اثنتين. حدّث الصفحة بـ `Ctrl + F5` |
| الزائر وافق على الموقع ولا يبدأ التحميل | خدمة الموقع مقفلة في نظام جهازه أو غير مسموحة للمتصفّح. ويندوز: الإعدادات ← الخصوصية والأمان ← الموقع. الماك: إعدادات النظام ← الخصوصية والأمان ← خدمات الموقع |
| الزائر يرى تحذير SmartScreen | طبيعي للبرامج غير الموقّعة رقمياً، والموقع يشرح له كيف يتجاوزه |

</div>
