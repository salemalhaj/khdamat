// ============================================================
// app.js — الجزء 1 من 8
// ============================================================

var _supabase = supabase.createClient('https://ggaxlmhzdeczhgyjwyct.supabase.co', 'sb_publishable_Dy1TLIvbtiEEJM89KY9JzQ_eip7fCUI');
var currentLang = localStorage.getItem('lang') || 'ar';
var currentUser = null, userProfile = null, platformSettings = {};

var translations = {
    ar: {
        app_name: "منصة خدمات", app_name_short: "خدمات", login_title: "سجل دخولك",
        email: "البريد الإلكتروني", password: "كلمة المرور", login_btn: "دخول",
        create_acc: "أنشئ حساباً جديداً", signup_title: "حساب جديد", full_name: "الاسم الكامل",
        phone: "رقم الهاتف", role_user: "صاحب عمل", role_provider: "مزود خدمة",
        signup_btn: "تسجيل", have_acc: "لديك حساب؟ سجل الدخول", nav_home: "الرئيسية",
        nav_services: "الخدمات", nav_wallet: "المحفظة", nav_orders: "طلباتي",
        nav_my_services: "خدماتي", nav_messages: "الرسائل", nav_admin: "الإدارة",
        nav_store: "المتجر", nav_cart: "السلة", nav_purchases: "مشترياتي",
        welcome: "مرحباً، ", balance_title: "رصيد محفظتك", currency: "د.ل",
        deposit: "شحن", request_service: "طلب خدمة", add_service: "أضف خدمتك",
        admin_panel_btn: "لوحة الإدارة", tab_card: "بطاقة شحن", tab_bank: "تحويل بنكي",
        tab_withdraw: "سحب", tab_transfer: "تحويل", card_code: "أدخل كود البطاقة",
        confirm: "تأكيد", bank: "المصرف", name: "الاسم", account: "الحساب",
        branch: "الفرع", iban: "رقم الحساب الدولي (IBAN)", acc_num: "رقم الحساب",
        send: "إرسال", transfer_note: "حول فوراً عبر رقم هاتف المستخدم.",
        search: "بحث", transfer_now: "تحويل الآن", 
        s_title: "الخدمات",
        new_service: "خدمة جديدة", status: "الحالة", approved: "معتمدة",
        pending: "قيد المراجعة", rejected: "مرفوضة", no_services: "لا يوجد خدمات.",
        no_services_avail: "لا يوجد خدمات متاحة.", request: "طلب",
        add_service_title: "إضافة خدمة", price: "السعر", desc: "الوصف",
        cancel: "إلغاء", orders_title: "طلباتي", no_orders: "لا يوجد طلبات.",
        admin_title: "الإدارة", users: "المستخدمون", total_money: "إجمالي الأموال",
        my_balance: "رصيد محفظتي", withdrawals: "سحب", transfers: "تحويلات",
        cards: "بطاقات", approve: "موافقة", reject: "رفض", view_receipt: "عرض الإيصال",
        generate: "توليد", card_value: "قيمة البطاقة", count: "العدد",
        alert: "تنبيه", error: "خطأ", success: "تم", fill_fields: "ملء جميع الحقول",
        login_failed: "فشل الدخول", invalid_creds: "البريد غير مؤكد أو كلمة المرور خاطئة",
        profile_not_found: "الملف الشخصي غير موجود", creating: "جاري الإنشاء...",
        created_login: "تم إنشاء الحساب! يرجى تفقد بريدك الإلكتروني لتأكيد الحساب، ثم قم بتسجيل الدخول.",
        verifying: "جاري التحقق...", sending: "جاري الإرسال...", uploading: "جاري الرفع...",
        request_sent: "تم إرسال الطلب", upload_failed: "فشل رفع الملف",
        number_not_found: "رقم غير موجود", transferring: "جاري التحويل...",
        transfer_success: "تم التحويل بنجاح", insufficient_balance: "رصيد غير كافٍ",
        top_up: "اشحن محفظتك", confirm_order: "تأكيد",
        deduct_for: "خصم {amount} لطلب {title}؟", yes: "نعم",
        ordering: "جاري الطلب...", order_success: "تم الطلب بنجاح",
        loading: "جاري التحميل...", generating: "جاري التوليد...", generated: "تم التوليد",
        reject_reason: "سبب الرفض", rejected_msg: "تم الرفض", approved_msg: "تمت الموافقة",
        bal_insufficient: "الرصيد غير كافٍ", added_msg: "تمت الإضافة",
        profile: "الملف الشخصي", role: "الدور", role_admin: "مدير",
        role_provider: "مزود", role_user: "مستخدم", close: "إغلاق",
        card_redeemed: "تم شحن البطاقة بنجاح!",
        card_error: "البطاقة غير صالحة أو مستخدمة", date_joined: "تاريخ الانضمام",
        reject_transfer: "رفض التحويل",
        logout_confirm: "هل أنت متأكد من تسجيل الخروج؟", yes_logout: "نعم، سجّل الخروج",
        today: "اليوم", yesterday: "أمس",
        time_ago_seconds: "منذ لحظات", time_ago_minute: "منذ دقيقة",
        time_ago_minutes: "منذ {n} دقائق", time_ago_hour: "منذ ساعة",
        time_ago_hours: "منذ {n} ساعات", time_ago_day: "منذ يوم",
        time_ago_days: "منذ {n} أيام", time_ago_week: "منذ أسبوع",
        time_ago_weeks: "منذ {n} أسابيع", time_ago_month: "منذ شهر",
        time_ago_months: "منذ {n} أشهر",
        chat_expires_in: "متبقي", chat_expired: "انتهت مدة المحادثة",
        extend_chat: "تمديد المحادثة",
        tab_requests: "📋 الطلبات", tab_transactions: "📜 سجل المعاملات",
        pending_offers: "عروض تنتظر ردك",
        send_payment_request: "💸 إرسال طلب دفع", request_payment_title: "إرسال طلب دفع",
        full_payment: "كامل المبلغ", deposit_payment: "عربون (دفعة مقدمة)",
        pay_now: "ادفع الآن", reject_offer: "رفض",
        type_message: "اكتب رسالتك...", record_voice: "تسجيل صوتي",
        attach_image: "صورة", attach_file: "ملف PDF", emoji: "إيموجي",
        recording: "جاري التسجيل... اضغط للإرسال",
        
        // --- الكلمات الجديدة التي حلت مشكلة الصور ---
        amount: "المبلغ",
        bank_name: "اسم المصرف",
        withdraw_note: "ملاحظة: سيتم خصم المبلغ من رصيدك حتى تتم الموافقة على الطلب.",
        transfer_amt: "مبلغ التحويل",
        send_review: "إرسال للمراجعة",
        cancel_request: "إلغاء الطلب"
    },
    en: {
        app_name: "Khdamat", app_name_short: "Khdamat", login_title: "Login",
        email: "Email", password: "Password", login_btn: "Login",
        create_acc: "Create Account", signup_title: "New Account", full_name: "Full Name",
        phone: "Phone", role_user: "Client", role_provider: "Provider",
        signup_btn: "Sign Up", have_acc: "Have an account? Login", nav_home: "Home",
        nav_services: "Services", nav_wallet: "Wallet", nav_orders: "Orders",
        nav_my_services: "My Services", nav_messages: "Messages", nav_admin: "Admin",
        nav_store: "Store", nav_cart: "Cart", nav_purchases: "My Purchases",
        welcome: "Welcome, ", balance_title: "Wallet Balance", currency: "LYD",
        deposit: "Deposit", request_service: "Request Service", add_service: "Add your service",
        admin_panel_btn: "Admin Panel", tab_card: "Recharge Card", tab_bank: "Bank Transfer",
        tab_withdraw: "Withdraw", tab_transfer: "Transfer", card_code: "Enter card code",
        confirm: "Confirm", bank: "Bank", name: "Name", account: "Account",
        branch: "Branch", iban: "IBAN", acc_num: "Account Number", send: "Send",
        transfer_note: "Transfer via phone number.", search: "Search", transfer_now: "Transfer Now",
        services_title: "Services", new_service: "New Service",
        status: "Status", approved: "Approved", pending: "Pending", rejected: "Rejected",
        no_services: "No services found.", no_services_avail: "No services available.",
        request: "Request", add_service_title: "Add Service", price: "Price", desc: "Description",
        cancel: "Cancel", orders_title: "My Orders", no_orders: "No orders found.",
        admin_title: "Admin Panel", users: "Users", total_money: "Total Money",
        my_balance: "My Balance", withdrawals: "Withdrawals", transfers: "Transfers",
        cards: "Cards", approve: "Approve", reject: "Reject", view_receipt: "View Receipt",
        generate: "Generate", card_value: "Card Value", count: "Count",
        alert: "Alert", error: "Error", success: "Done", fill_fields: "Please fill all fields",
        login_failed: "Login Failed", invalid_creds: "Email not confirmed or wrong password",
        profile_not_found: "Profile not found", creating: "Creating...",
        created_login: "Account created! Please check your email to confirm, then login.",
        verifying: "Verifying...", sending: "Sending...", uploading: "Uploading...",
        request_sent: "Request sent", upload_failed: "Upload failed",
        number_not_found: "Number not found", transferring: "Transferring...",
        transfer_success: "Transferred!", insufficient_balance: "Insufficient balance",
        top_up: "Top up your wallet", confirm_order: "Confirm",
        deduct_for: "Deduct {amount} for {title}?", yes: "Yes",
        ordering: "Ordering...", order_success: "Order successful",
        loading: "Loading...", generating: "Generating...", generated: "Generated!",
        reject_reason: "Rejection reason", rejected_msg: "Rejected", approved_msg: "Approved",
        bal_insufficient: "Insufficient balance", added_msg: "Added!",
        profile: "Profile", role: "Role", role_admin: "Admin",
        role_provider: "Provider", role_user: "User", close: "Close",
        card_redeemed: "Card redeemed!",
        card_error: "Invalid or used card", date_joined: "Joined Date",
        reject_transfer: "Reject Transfer",
        logout_confirm: "Are you sure you want to logout?", yes_logout: "Yes, logout",
        today: "Today", yesterday: "Yesterday",
        time_ago_seconds: "Just now", time_ago_minute: "A minute ago",
        time_ago_minutes: "{n} minutes ago", time_ago_hour: "An hour ago",
        time_ago_hours: "{n} hours ago", time_ago_day: "A day ago",
        time_ago_days: "{n} days ago", time_ago_week: "A week ago",
        time_ago_weeks: "{n} weeks ago", time_ago_month: "A month ago",
        time_ago_months: "{n} months ago",
        chat_expires_in: "Remaining", chat_expired: "Chat expired",
        extend_chat: "Extend chat",
        tab_requests: "📋 Requests", tab_transactions: "📜 Transactions",
        pending_offers: "Offers awaiting reply",
        send_payment_request: "💸 Send Payment Request", request_payment_title: "Send Payment Request",
        full_payment: "Full amount", deposit_payment: "Deposit (advance)",
        pay_now: "Pay Now", reject_offer: "Reject",
        type_message: "Type your message...", record_voice: "Voice",
        attach_image: "Image", attach_file: "PDF", emoji: "Emoji",
        recording: "Recording... tap to send",

        // --- الكلمات الجديدة ---
        amount: "Amount",
        bank_name: "Bank Name",
        withdraw_note: "Note: The amount will be deducted from your balance until the request is approved.",
        transfer_amt: "Transfer Amount",
        send_review: "Send for Review",
        cancel_request: "Cancel Request"
    }
};

function t(key) { return (translations[currentLang] && translations[currentLang][key]) || translations.ar[key] || key; }
function tr(key, vars) { var s = t(key); if (vars) Object.keys(vars).forEach(function(k) { s = s.replace('{' + k + '}', vars[k]); }); return s; }


// ============================================================
// app.js — الجزء 2 من 8: الدوال المساعدة
// ============================================================

function escHtml(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function(c) {
        return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
}

function loadingSpinner(small) {
    return '<div class="loading-spinner' + (small ? ' small' : '') + '">' +
               '<div class="logo-frame">' +
                   '<img src="logo.png" alt="Loading" class="logo-spinner">' +
               '</div>' +
           '</div>';
}

function loginSkeleton() {
    return '<div class="skeleton-screen">' +
               '<div class="skeleton-hero">' +
                   '<div class="skeleton-logo-circle"></div>' +
               '</div>' +
               '<div class="skeleton-card">' +
                   '<div class="skeleton-line title"></div>' +
                   '<div class="skeleton-line subtitle"></div>' +
                   '<div class="skeleton-input"></div>' +
                   '<div class="skeleton-input"></div>' +
                   '<div class="skeleton-btn"></div>' +
                   '<div class="skeleton-links">' +
                       '<div class="skeleton-link"></div>' +
                       '<div class="skeleton-link"></div>' +
                   '</div>' +
               '</div>' +
           '</div>';
}

function escJs(s) {
    return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r/g, '\\r').replace(/\n/g, '\\n').replace(/</g, '\\x3c');
}
function escAttr(s) { return escHtml(escJs(s)); }

function handleError(err) {
    console.error('[app]', err);
    if (Swal.isVisible()) Swal.close();
    Swal.fire(t('error'), (err && err.message) ? err.message : t('error'), 'error');
}

function parseBankDetails(str) {
    var parts = String(str || '').split(' | ');
    return {
        full_name: parts[0] || '-',
        bank_name: parts[1] || '-',
        branch: parts[2] || '-',
        account_number: parts[3] || '-',
        iban: parts[4] || '-'
    };
}

// ✅ حساب الوقت النسبي بالفصحى
function getRelativeTime(date) {
    if (!date) return '';
    var d = (date instanceof Date) ? date : new Date(date);
    var diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 60) return t('time_ago_seconds');
    var mins = Math.floor(diff / 60);
    if (mins === 1) return t('time_ago_minute');
    if (mins < 60) return tr('time_ago_minutes', { n: mins });
    var hours = Math.floor(mins / 60);
    if (hours === 1) return t('time_ago_hour');
    if (hours < 24) return tr('time_ago_hours', { n: hours });
    var days = Math.floor(hours / 24);
    if (days === 1) return t('time_ago_day');
    if (days < 7) return tr('time_ago_days', { n: days });
    var weeks = Math.floor(days / 7);
    if (weeks === 1) return t('time_ago_week');
    if (weeks < 4) return tr('time_ago_weeks', { n: weeks });
    var months = Math.floor(days / 30);
    if (months === 1) return t('time_ago_month');
    return tr('time_ago_months', { n: months });
}

// ✅ عدّاد حي يتحدث كل دقيقة
var _liveTimersInterval = null;
function startLiveTimers() {
    if (_liveTimersInterval) clearInterval(_liveTimersInterval);
    _liveTimersInterval = setInterval(function() {
        document.querySelectorAll('[data-rel-time]').forEach(function(el) {
            var ts = el.getAttribute('data-rel-time');
            if (ts) el.innerText = getRelativeTime(new Date(ts));
        });
        document.querySelectorAll('[data-chat-timer]').forEach(function(el) {
            var ts = el.getAttribute('data-chat-timer');
            if (!ts) return;
            var left = new Date(ts).getTime() - Date.now();
            if (left <= 0) {
                el.innerText = '⏰ ' + t('chat_expired');
                el.classList.add('danger');
                return;
            }
            var hours = Math.floor(left / 3600000);
            var days = Math.floor(hours / 24);
            var txt = '';
            if (days > 0) txt = '⏳ ' + t('chat_expires_in') + ' ' + days + ' يوم';
            else if (hours > 0) txt = '⏳ ' + t('chat_expires_in') + ' ' + hours + ' ساعة';
            else {
                var mins = Math.floor(left / 60000);
                txt = '⏳ ' + t('chat_expires_in') + ' ' + mins + ' دقيقة';
            }
            el.innerText = txt;
            if (left < 24 * 3600000) el.classList.add('warning');
            if (left < 3600000) {
                el.classList.remove('warning');
                el.classList.add('danger');
            }
        });
    }, 60000);
}

// ✅ التحقق من قوة كلمة المرور
function validatePassword(pw) {
    if (!pw || pw.length < 8) return 'كلمة المرور يجب أن تكون 8 أحرف على الأقل';
    if (!/[A-Z]/.test(pw)) return 'كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل';
    if (!/[a-z]/.test(pw)) return 'كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل';
    if (!/[0-9]/.test(pw)) return 'كلمة المرور يجب أن تحتوي على رقم واحد على الأقل';
    return null;
}

// ✅ تبديل قسم الاستعادة في التسجيل
function toggleRecoverySection() {
    var fields = document.getElementById('recovery-fields');
    var header = document.querySelector('.recovery-header');
    if (!fields) return;
    if (fields.classList.contains('hidden')) {
        fields.classList.remove('hidden');
        if (header) header.classList.add('open');
    } else {
        fields.classList.add('hidden');
        if (header) header.classList.remove('open');
    }
}

function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
        el.innerText = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
        el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    var ordersNav = document.getElementById('nav-orders');
    if (ordersNav) {
        var span = ordersNav.querySelector('span');
        if (span) span.innerText = (userProfile && userProfile.role === 'provider') ? t('nav_my_services') : t('nav_orders');
    }
}

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('lang', currentLang);
    applyTranslations();
    Swal.fire({ title: 'Language Changed', icon: 'success', timer: 1000, showConfirmButton: false });
}

function toggleTheme() {
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    var icon = next === 'light' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    var b1 = document.getElementById('btn-theme-top');
    var b2 = document.getElementById('btn-theme-main');
    if (b1) b1.innerHTML = icon;
    if (b2) b2.innerHTML = icon;
}


// ============================================================
// app.js — الجزء 3 من 8: بصمة الجهاز + التسجيل
// ============================================================

// ✅ بصمة الجهاز
async function getDeviceFingerprint() {
    try {
        // 1. UUID (متغير بين المتصفح والاختصار — لا نستخدمه للفحص)
        var savedUuid = localStorage.getItem('khdamat_device_uuid');
        if (!savedUuid) {
            savedUuid = 'dev_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
            localStorage.setItem('khdamat_device_uuid', savedUuid);
        }

        // 2. HardwareHash (ثابت في كل البيئات — هو الذي سيُفحص)
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext('2d');
        ctx.textBaseline = "top";
        ctx.font = "14px 'Arial'";
        ctx.fillStyle = "#f60";
        ctx.fillRect(125, 1, 62, 20);
        ctx.fillStyle = "#069";
        ctx.fillText("Khdamat_Security_2026", 2, 15);
        
        var parts = [
            navigator.platform || '',
            navigator.hardwareConcurrency || '',
            navigator.deviceMemory || '',
            navigator.maxTouchPoints || 0,
            screen.colorDepth || '',
            (Intl.DateTimeFormat().resolvedOptions().timeZone) || '',
            canvas.toDataURL()
        ];
        
        var raw = parts.join('|');
        var hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
        var hashArray = Array.from(new Uint8Array(hashBuffer));
        var hardwareHash = hashArray.map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');

        return savedUuid + '::' + hardwareHash;
        
    } catch(e) {
        console.warn('[fingerprint]', e);
        return 'fallback_' + Date.now();
    }
}

async function getIPAddress() {
    try {
        var controller = new AbortController();
        var timeout = setTimeout(function() { controller.abort(); }, 3000);
        var res = await fetch('https://api.ipify.org?format=json', { signal: controller.signal });
        clearTimeout(timeout);
        var data = await res.json();
        return data.ip || null;
    } catch(e) { return null; }
}

function getBrowserInfo() {
    var ua = navigator.userAgent;
    var browser = 'Unknown', os = 'Unknown';
    if (ua.indexOf('Chrome') > -1) browser = 'Chrome';
    else if (ua.indexOf('Firefox') > -1) browser = 'Firefox';
    else if (ua.indexOf('Safari') > -1) browser = 'Safari';
    else if (ua.indexOf('Edge') > -1) browser = 'Edge';
    if (ua.indexOf('Windows') > -1) os = 'Windows';
    else if (ua.indexOf('Mac') > -1) os = 'MacOS';
    else if (ua.indexOf('Linux') > -1) os = 'Linux';
    else if (ua.indexOf('Android') > -1) os = 'Android';
    else if (ua.indexOf('iOS') > -1 || ua.indexOf('iPhone') > -1) os = 'iOS';
    return {
        browser: browser,
        os: os,
        screen: (screen.width || 0) + 'x' + (screen.height || 0),
        language: navigator.language || '',
        timezone: (Intl.DateTimeFormat().resolvedOptions().timeZone) || ''
    };
}

function showSignup(e) {
    if (e) e.preventDefault();
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('signup-screen').classList.remove('hidden');
}
function showLogin(e) {
    if (e) e.preventDefault();
    document.getElementById('signup-screen').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
}

// ✅ التسجيل الكامل (بصمة + مكافأة + استعادة)
async function doSignup() {
    var n = document.getElementById('signup-name').value.trim();
    var e = document.getElementById('signup-email').value.trim();
    var p = document.getElementById('signup-phone').value.trim();
    var pw = document.getElementById('signup-password').value;
    var r = document.getElementById('signup-role').value;

    if (!n || !e || !p || !pw) return Swal.fire(t('alert'), t('fill_fields'), 'warning');
    var pwErr = validatePassword(pw);
    if (pwErr) return Swal.fire(t('alert'), pwErr, 'warning');

    try {
        Swal.fire({ title: 'جاري التحقق من الجهاز...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        
        // ✅ 1. فصل البصمة لاستخدام الجزء الثابت (HardwareHash)
        var fullFingerprint = await getDeviceFingerprint();
        var fingerprintParts = fullFingerprint.split('::');
        var hardwareHash = fingerprintParts.length > 1 ? fingerprintParts[1] : fullFingerprint;
        
        var ipAddress = await getIPAddress();
        var browserInfo = getBrowserInfo();

        try {
            // ✅ 2. الفحص باستخدام الـ hardwareHash فقط
            var checkRes = await _supabase.rpc('check_device_registered', { p_fingerprint: hardwareHash });
            if (!checkRes.error && checkRes.data && checkRes.data.registered) {
                var registeredEmail = checkRes.data.email || 'بريد آخر';
                return Swal.fire({
                    title: '⚠️ جهاز مسجل مسبقاً',
                    html: '<div style="text-align:right; line-height:1.9; font-size:15px;">' +
                        '<p>هذا الجهاز مسجل بالفعل بحساب آخر <b dir="ltr" style="color:var(--accent);">(' + escHtml(registeredEmail) + ')</b>.</p>' +
                        '<p style="background:#fef3c7; padding:10px; border-radius:8px; border-right:3px solid #f59e0b; font-size:13px;">' +
                        '<i class="fa-solid fa-circle-info"></i> مسموح بحساب واحد فقط لكل جهاز.</p>' +
                        '<p style="font-size:12px; color:#666; margin-top:10px;">إذا كان حسابك السابق معطلاً، تواصل مع الإدارة.</p>' +
                        '</div>',
                    icon: 'warning', confirmButtonText: 'حسناً', confirmButtonColor: '#e74c3c'
                });
            }
        } catch(checkErr) { console.warn('[device check]', checkErr); }

        Swal.fire({ title: t('creating'), allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        var res = await _supabase.auth.signUp({ email: e, password: pw, options: { data: { full_name: n, role: r, phone: p } } });
        if (res.error) return Swal.fire(t('error'), res.error.message, 'error');

        if (res.data && res.data.user) {
            try {
                // ✅ 3. الحفظ باستخدام الـ hardwareHash فقط
                await _supabase.rpc('register_device', {
                    p_fingerprint: hardwareHash, p_email: e,
                    p_user_id: res.data.user.id, p_ip: ipAddress, p_browser_info: browserInfo
                });
            } catch(regErr) { console.warn('[device register]', regErr); }

            var recoveryData = {
                user_id: res.data.user.id,
                national_id: (document.getElementById('signup-national-id') || {}).value || null,
                id_card_number: (document.getElementById('signup-id-card') || {}).value || null,
                passport_number: (document.getElementById('signup-passport') || {}).value || null,
                bank_name: (document.getElementById('signup-bank-name') || {}).value || null,
                bank_branch: (document.getElementById('signup-bank-branch') || {}).value || null,
                bank_account: (document.getElementById('signup-bank-account') || {}).value || null,
                iban: (document.getElementById('signup-iban') || {}).value || null,
                phone_registered: p
            };
            var hasRecoveryData = ['national_id','id_card_number','passport_number','bank_name','bank_branch','bank_account','iban']
                .some(function(k) { return recoveryData[k]; });
            if (hasRecoveryData) {
                try { await _supabase.from('account_recovery').insert([recoveryData]); }
                catch(recErr) { console.warn('[recovery save]', recErr); }
            }

            var bonusResult = null;
            try {
                var bonusRes = await _supabase.rpc('grant_welcome_bonus_to_user', { p_user_id: res.data.user.id });
                if (bonusRes && bonusRes.data) bonusResult = bonusRes.data;
            } catch(bonusErr) { console.warn('[welcome bonus]', bonusErr); }

            var bonusHtml = '';
            if (bonusResult && bonusResult.success) {
                bonusHtml = '<div style="background:linear-gradient(135deg,#667eea,#764ba2); color:white; padding:18px; border-radius:14px; margin:15px 0; box-shadow:0 6px 20px rgba(102,126,234,0.3);">' +
                    '<div style="font-size:11px; opacity:0.85;">🎁 مكافأة ترحيبية</div>' +
                    '<div style="font-size:36px; font-weight:bold; margin:5px 0;">+2 <span style="font-size:16px;">د.ل</span></div>' +
                    '<div style="font-size:12px; opacity:0.9;">أُضيفت تلقائياً إلى محفظتك</div></div>';
            } else if (bonusResult && bonusResult.message === 'insufficient_admin_balance') {
                bonusHtml = '<div style="background:#fff3cd; color:#856404; padding:12px; border-radius:10px; margin:15px 0; font-size:13px; border-right:3px solid #f59e0b;">⚠️ مكافأة الترحيب غير متاحة حالياً (رصيد الإدارة غير كافٍ).</div>';
            }

            Swal.fire({
                title: '🎉 أهلاً بك!',
                html: '<div style="text-align:center; line-height:1.9;">' +
                    '<p style="font-size:16px; margin-bottom:15px;">تم إنشاء حسابك بنجاح!</p>' +
                    bonusHtml +
                    '<div style="background:#e8f5e9; padding:10px; border-radius:8px; font-size:13px; color:#2e7d32; border-right:3px solid #27ae60;">' +
                    '<i class="fa-solid fa-envelope-circle-check"></i> يرجى تفقد بريدك الإلكتروني لتأكيد الحساب، ثم سجّل الدخول.</div></div>',
                icon: 'success', confirmButtonText: 'حسناً، فهمت', width: 420
            });
        }

        document.getElementById('signup-screen').classList.add('hidden');
        document.getElementById('login-screen').classList.remove('hidden');
    } catch(err) {
        console.error('[signup]', err);
        handleError(err);
    }
}

// ============================================================
// app.js — الجزء 4 من 8: الدخول + الخروج + الملف الشخصي
// ============================================================

async function doLogin() {
    var email = document.getElementById('login-email').value.trim();
    var password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        return Swal.fire(t('alert'), t('fill_fields'), 'warning');
    }

    // ✅ احفظ شاشة الدخول الأصلية لعرض الهيكل العظمي مؤقتاً
    var _authContainer = document.getElementById('auth-container');
    var _authOriginalHTML = _authContainer.innerHTML;
    _authContainer.innerHTML = loginSkeleton();

    try {
        var authRes = await _supabase.auth.signInWithPassword({ email: email, password: password });
        
        if (authRes.error) {
            if (_authContainer) _authContainer.innerHTML = _authOriginalHTML;
            return Swal.fire(t('login_failed'), t('invalid_creds'), 'error');
        }

        var userId = authRes.data.user.id;

        var profileRes = await _supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
        if (profileRes.error || !profileRes.data) {
            if (_authContainer) _authContainer.innerHTML = _authOriginalHTML;
            return Swal.fire(t('error'), t('profile_not_found'), 'error');
        }
        
        currentUser = authRes.data.user;
        userProfile = profileRes.data;

        try {
            var fullFingerprint = await getDeviceFingerprint();
            var fingerprintParts = fullFingerprint.split('::');
            var hardwareHash = fingerprintParts.length > 1 ? fingerprintParts[1] : fullFingerprint;
            
            var ipAddress = 'unknown';
            if (typeof getIPAddress === 'function') {
                ipAddress = await getIPAddress();
            }
            
            var deviceName = navigator.userAgent;

            var findRes = await _supabase
                .from('login_devices')
                .select('id')
                .eq('user_id', userId)
                .eq('hardware_hash', hardwareHash)
                .maybeSingle();

            if (findRes.data) {
                await _supabase
                    .from('login_devices')
                    .update({
                        is_active: true,
                        last_login_at: new Date().toISOString(),
                        revoked_at: null,
                        revoked_by: null,
                        ip_address: ipAddress
                    })
                    .eq('id', findRes.data.id);
            } else {
                await _supabase
                    .from('login_devices')
                    .insert({
                        user_id: userId,
                        hardware_hash: hardwareHash,
                        device_name: deviceName,
                        ip_address: ipAddress,
                        is_active: true
                    });
            }
        } catch (devErr) {
            console.warn('[login_devices]', devErr);
        }

        Swal.close();
        document.getElementById('auth-container').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
        
        setupUI();
        navTo('home');
        
    } catch (err) {
        if (_authContainer) _authContainer.innerHTML = _authOriginalHTML;
        console.error('[login]', err);
        handleError(err);
    }
}

// استدعِ هذه الدالة عند فتح التطبيق أو كل 30 ثانية
async function checkIfRevoked() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const hardwareHash = await getHardwareHash();

  const { data, error } = await supabase
    .from('login_devices')
    .select('is_active, revoked_at')
    .eq('user_id', user.id)
    .eq('hardware_hash', hardwareHash)
    .maybeSingle();

  if (data && data.is_active === false) {
    // تم طردك!
    await supabase.auth.signOut();
    alert('تم تسجيل خروجك من هذا الجهاز بواسطة المدير.');
    window.location.href = '/login';
  }
}

async function loadUserSessions(userId) {
  const { data, error } = await supabase
    .from('login_devices')
    .select('*')
    .eq('user_id', userId)
    .order('last_login_at', { ascending: false });

  if (error) return;

  const activeCount = data.filter(s => s.is_active).length;
  const maxDevices = 3; // الحد الأقصى المسموح

  if (activeCount > maxDevices) {
    console.warn(`⚠️ المستخدم يستخدم ${activeCount} أجهزة (الحد: ${maxDevices})`);
    // أظهر تنبيهاً أحمر في الواجهة
  }

  return data;
}

function setupUI() {
    document.getElementById('auth-container').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');

    // ✅ إخفاء زر الإدارة افتراضياً (سيظهر فقط للمدير)
    var navAdmin = document.getElementById('nav-admin');
    if (navAdmin) navAdmin.classList.add('hidden');

    // ✅ إذا كان مديراً، نظهر زر الإدارة
    if (userProfile.role === 'admin') {
        if (navAdmin) navAdmin.classList.remove('hidden');
    }

    applyTranslations();
    startLiveTimers();
    if (typeof loadNotifications === 'function') loadNotifications();
    if (typeof updateCartBadge === 'function') updateCartBadge();
    if (userProfile.role === 'admin') startAdminRealtimeListeners();
    
    // ✅ تشغيل التحديث التلقائي للسوق (فك التجميد وإشعارات النزاع)
    startMarketplaceRealtime();

    // ✅ تحديث الرصيد في الهيدر (يظل مخفياً كنجوم)
    setTimeout(async function() {
        var wRes = await _supabase.from('wallets').select('balance, pending_balance').eq('user_id', currentUser.id).maybeSingle();
        if (wRes.data) {
            var display = document.getElementById('header-balance-display');
            if (display) display.innerText = '****'; // يظل مخفياً حتى يضغط على العين
        }
    }, 1000);
}

// ✅ تسجيل خروج مع تأكيد + إصلاح مشكلة البقاء
function doLogout() {
    Swal.fire({
        title: '🚪 تسجيل الخروج',
        text: t('logout_confirm'),
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: t('yes_logout'),
        cancelButtonText: t('cancel'),
        confirmButtonColor: '#e74c3c'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري تسجيل الخروج...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        try {
            if (typeof adminWithdrawChannel !== 'undefined' && adminWithdrawChannel) _supabase.removeChannel(adminWithdrawChannel);
            if (typeof adminTransferChannel !== 'undefined' && adminTransferChannel) _supabase.removeChannel(adminTransferChannel);
            if (typeof adminWithdrawalUpdatesChannel !== 'undefined' && adminWithdrawalUpdatesChannel) _supabase.removeChannel(adminWithdrawalUpdatesChannel);
        } catch(e) { console.warn(e); }

        _supabase.auth.signOut().then(function() {
            try { localStorage.removeItem('sb-ggaxlmhzdeczhgyjwyct-auth-token'); } catch(e) {}
            try { sessionStorage.clear(); } catch(e) {}
            location.reload();
        }).catch(function(err) {
            console.warn('[logout]', err);
            try { localStorage.removeItem('sb-ggaxlmhzdeczhgyjwyct-auth-token'); } catch(e) {}
            location.reload();
        });
    });
}

function showProfile() {
    if (!userProfile) return;
    _supabase.from('wallets').select('balance').eq('user_id', currentUser.id).maybeSingle().then(function(w) {
        var bal = w.data ? Number(w.data.balance).toFixed(2) : '0.00';
        var created = userProfile.created_at ? new Date(userProfile.created_at).toLocaleDateString('ar-EG') : '-';
        var html = '<div style="text-align:right; line-height: 2; font-size:15px;">' +
            '<div style="background:var(--card-bg); padding:15px; border-radius:10px; border:1px solid #ddd;">' +
            '<p><i class="fa-solid fa-user" style="color:var(--primary);"></i> <b>' + t('name') + ':</b> ' + escHtml(userProfile.full_name) + '</p>' +
            '<p><i class="fa-solid fa-envelope" style="color:var(--primary);"></i> <b>' + t('email') + ':</b> <span dir="ltr">' + escHtml(userProfile.email) + '</span></p>' +
            '<p><i class="fa-solid fa-phone" style="color:var(--primary);"></i> <b>' + t('phone') + ':</b> <span dir="ltr">' + escHtml(userProfile.phone || '-') + '</span></p>' +
            '<p><i class="fa-solid fa-id-badge" style="color:var(--primary);"></i> <b>' + t('role') + ':</b> ' + t('role_' + userProfile.role) + '</p>' +
            '<p><i class="fa-solid fa-wallet" style="color:var(--accent);"></i> <b>' + t('balance_title') + ':</b> <b style="color:var(--accent);">' + bal + ' ' + t('currency') + '</b></p>' +
            '<p><i class="fa-regular fa-calendar" style="color:var(--primary);"></i> <b>' + t('date_joined') + ':</b> ' + created + '</p>' +
            '</div>' +
            // ✅ زر تسجيل الخروج
            '<button class="btn btn-danger" onclick="doLogout()" style="margin-top: 15px;"><i class="fa-solid fa-power-off"></i> تسجيل الخروج</button>' +
            '</div>';
        
        Swal.fire({ 
            title: t('profile'), 
            html: html, 
            showConfirmButton: false, // نخفي زر التأكيد الافتراضي لأننا أضفنا زر الخروج
            showCancelButton: true, 
            cancelButtonText: t('close')
        });
    });
}

// ============================================================
// app.js — الجزء 5 من 8: الاستعادة + التنقل
// ============================================================

// ✅ استعادة كلمة المرور
function showForgotPassword() {
    Swal.fire({
        title: '🔐 نسيت كلمة المرور',
        html: '<p style="font-size:13px; margin-bottom:15px; text-align:right;">أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين.</p>' +
              '<input id="forgot-email-input" class="swal2-input" type="email" placeholder="بريدك الإلكتروني">',
        confirmButtonText: 'إرسال رابط الاستعادة',
        cancelButtonText: t('cancel'),
        showCancelButton: true,
        preConfirm: function() {
            var em = document.getElementById('forgot-email-input').value.trim();
            if (!em) { Swal.showValidationMessage('أدخل بريدك الإلكتروني'); return false; }
            if (!/^\S+@\S+\.\S+$/.test(em)) { Swal.showValidationMessage('بريد غير صالح'); return false; }
            return em;
        }
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري الإرسال...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        var redirectUrl = window.location.origin + window.location.pathname + '?reset=1';
        _supabase.auth.resetPasswordForEmail(r.value, { redirectTo: redirectUrl }).then(function(res) {
            if (res.error) return Swal.fire(t('error'), res.error.message, 'error');
            Swal.fire({
                title: '✅ تم الإرسال',
                html: '<p style="text-align:right; line-height:1.9;">راجع بريدك الإلكتروني <b dir="ltr">' + escHtml(r.value) + '</b><br>واضغط على الرابط لإعادة تعيين كلمة المرور.</p>' +
                      '<p style="font-size:12px; color:#666; margin-top:10px;">إذا لم تجد الرسالة، تحقق من مجلد الرسائل غير المرغوبة (Spam).</p>',
                icon: 'success'
            });
        }).catch(handleError);
    });
}

// ✅ شاشة تغيير كلمة المرور الإجبارية (بعد رابط الاستعادة)
function showForcedPasswordChange() {
    Swal.fire({
        title: '🔐 تعيين كلمة مرور جديدة',
        html: '<p style="font-size:13px; margin-bottom:15px; text-align:right;">يجب تعيين كلمة مرور جديدة لإكمال العملية.</p>' +
              '<input id="new-pw-1" class="swal2-input" type="password" placeholder="كلمة المرور الجديدة">' +
              '<input id="new-pw-2" class="swal2-input" type="password" placeholder="تأكيد كلمة المرور">' +
              '<p style="font-size:11px; color:#666; text-align:right; margin-top:10px;">8 أحرف على الأقل، حرف كبير، حرف صغير، رقم</p>',
        confirmButtonText: 'تغيير كلمة المرور',
        allowOutsideClick: false,
        allowEscapeKey: false,
        showCancelButton: true,
        cancelButtonText: 'تسجيل الخروج',
        preConfirm: function() {
            var pw1 = document.getElementById('new-pw-1').value;
            var pw2 = document.getElementById('new-pw-2').value;
            if (pw1 !== pw2) { Swal.showValidationMessage('كلمتا المرور غير متطابقتين'); return false; }
            var err = validatePassword(pw1);
            if (err) { Swal.showValidationMessage(err); return false; }
            return pw1;
        }
    }).then(function(r) {
        if (r.dismiss === Swal.DismissReason.cancel) {
            _supabase.auth.signOut().then(function() { location.reload(); });
            return;
        }
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري التغيير...', didOpen: function() { Swal.showLoading(); } });
        _supabase.auth.updateUser({ password: r.value }).then(function(res) {
            if (res.error) return Swal.fire(t('error'), res.error.message, 'error');
            Swal.fire('✅ تم', 'تم تغيير كلمة المرور بنجاح. يمكنك الآن استخدامها للدخول.', 'success').then(function() {
                _supabase.auth.signOut().then(function() { location.reload(); });
            });
        }).catch(handleError);
    });
}

// ✅ استعادة البريد الإلكتروني (بالحقول الأمنية)
function showForgotEmail() {
    Swal.fire({
        title: '📧 نسيت بريدك الإلكتروني',
        html: '<p style="font-size:13px; margin-bottom:15px; text-align:right;">أدخل البيانات التي سجلتها لاستعادة بريدك.<br><b>رقم الهاتف إجباري</b>، وباقي الحقول املأ ما تتذكره.</p>' +
              '<input id="rec-phone" class="swal2-input" type="tel" placeholder="رقم الهاتف المسجل *">' +
              '<input id="rec-national" class="swal2-input" placeholder="الرقم الوطني">' +
              '<input id="rec-id-card" class="swal2-input" placeholder="رقم بطاقة التعريف">' +
              '<input id="rec-passport" class="swal2-input" placeholder="رقم جواز السفر">' +
              '<input id="rec-bank-name" class="swal2-input" placeholder="اسم المصرف">' +
              '<input id="rec-bank-branch" class="swal2-input" placeholder="الفرع">' +
              '<input id="rec-bank-account" class="swal2-input" placeholder="رقم الحساب المصرفي">' +
              '<input id="rec-iban" class="swal2-input" placeholder="IBAN" dir="ltr">',
        confirmButtonText: 'بحث',
        cancelButtonText: t('cancel'),
        showCancelButton: true,
        width: 500,
        preConfirm: function() {
            var ph = document.getElementById('rec-phone').value.trim();
            if (!ph || ph.length < 5) { Swal.showValidationMessage('رقم الهاتف مطلوب'); return false; }
            return {
                p_phone: ph,
                p_national_id: document.getElementById('rec-national').value.trim() || null,
                p_id_card: document.getElementById('rec-id-card').value.trim() || null,
                p_passport: document.getElementById('rec-passport').value.trim() || null,
                p_bank_name: document.getElementById('rec-bank-name').value.trim() || null,
                p_bank_branch: document.getElementById('rec-bank-branch').value.trim() || null,
                p_bank_account: document.getElementById('rec-bank-account').value.trim() || null,
                p_iban: document.getElementById('rec-iban').value.trim() || null
            };
        }
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري البحث...', didOpen: function() { Swal.showLoading(); } });
        _supabase.rpc('recover_email_by_security', r.value).then(function(res) {
            if (res.error) return Swal.fire(t('error'), res.error.message, 'error');
            var d = res.data;
            if (!d || !d.success) {
                var msg = 'لم يتم العثور على حساب مطابق. تأكد من البيانات أو تواصل مع الإدارة.';
                if (d && d.message === 'too_many_attempts') msg = 'محاولات كثيرة. حاول بعد ساعة.';
                else if (d && d.message === 'multiple_matches') msg = 'يوجد أكثر من حساب مطابق. تواصل مع الإدارة.';
                else if (d && d.message === 'phone_required') msg = 'رقم الهاتف مطلوب.';
                return Swal.fire('❌', msg, 'warning');
            }
            Swal.fire({
                title: '✅ تم العثور على حسابك',
                html: '<p style="font-size:13px; text-align:right; margin-bottom:10px;">بريدك الإلكتروني هو:</p>' +
                      '<div style="background:#e8f5e9; padding:15px; border-radius:10px; border:2px solid #27ae60;">' +
                      '<div dir="ltr" style="font-family:monospace; font-size:15px; font-weight:bold; color:#2e7d32; word-break:break-all;">' + escHtml(d.email) + '</div>' +
                      '</div>' +
                      '<p style="font-size:12px; color:#666; margin-top:15px;">إذا نسيت كلمة المرور أيضاً، اضغط على "نسيت كلمة المرور؟" في شاشة الدخول.</p>',
                icon: 'success',
                confirmButtonText: 'نسخ البريد',
                showCancelButton: true,
                cancelButtonText: 'إغلاق'
            }).then(function(cr) {
                if (cr.isConfirmed && navigator.clipboard) {
                    navigator.clipboard.writeText(d.email).then(function() {
                        Swal.fire({ title: 'تم النسخ', icon: 'success', timer: 1200, showConfirmButton: false });
                    });
                }
            });
        }).catch(handleError);
    });
}

// ================= 6. التنقل =================
// ✅ إعدادات سجل الهاتف المحدثة (الخروج من التبويب فوراً)
history.replaceState({ page: 'home' }, '', '#home');
history.pushState({ page: 'home' }, '', '#home'); // فخ لمنع الإغلاق المفاجئ

var isExiting = false; // متغير لمنع تكرار رسالة الخروج

window.addEventListener('popstate', function(event) {
    if (isExiting) return; // إذا كان المستخدم وافق على الخروج، اترك المتصفح يغلقه
    if (Swal.isVisible()) return; // إذا كانت هناك رسالة مفتوحة، لا تفعل شيئاً

    // معرفة الصفحة الحالية المفتوحة
    var activePageEl = document.querySelector('.page:not(.hidden)');
    var currentPage = activePageEl ? activePageEl.id.replace('page-', '') : 'home';

    if (currentPage !== 'home') {
        // إذا كان في أي تبويب آخر، ارجع للرئيسية مباشرة
        navTo('home');
        history.pushState({ page: 'home' }, '', '#home'); // إعادة تفعيل الفخ
    } else {
        // إذا كان في الرئيسية، اعرض رسالة تأكيد الخروج
        history.pushState({ page: 'home' }, '', '#home'); // إعادة تفعيل الفخ حتى لا يغلق المتصفح أثناء الرسالة

        Swal.fire({
            title: 'الخروج من التطبيق',
            text: 'هل أنت متأكد أنك تريد الخروج؟',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'نعم، خروج',
            cancelButtonText: 'إلغاء',
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6'
        }).then(function(result) {
            if (result.isConfirmed) {
                isExiting = true;
                history.go(-2); // الخروج الفعلي (تجاوز الفخين)
            }
        });
    }
});

function navTo(page) {
    var pages = document.querySelectorAll('.page');
    for (var i = 0; i < pages.length; i++) pages[i].classList.add('hidden');
    var target = document.getElementById('page-' + page);
    if (target) target.classList.remove('hidden');
    
    var navs = document.querySelectorAll('.nav-item');
    for (var j = 0; j < navs.length; j++) navs[j].classList.remove('active');
    var navTarget = document.getElementById('nav-' + page);
    if (navTarget) navTarget.classList.add('active');
    
    if (page === 'home') {
    // ✅ إذا كان الإعلان موجوداً بالفعل — لا تُعِد بناءه — الإعلان يستمر كما هو
    var existingSlider = document.getElementById('adsSlider');
    if (!existingSlider) {
        renderHome();
    }
}

    if (page === 'daily-reward') renderDailyReward();
    if (page === 'wallet') renderWallet();
    if (page === 'recharge') renderRecharge();
    if (page === 'marketplace') renderMarketplace();
    if (page === 'taxi') renderTaxiPage();
    if (page === 'driver') renderDriverPage();
    if (page === 'services') renderServices();
    if (page === 'orders') renderOrders();
    if (page === 'messages') renderMessages();
    if (page === 'escrow') renderEscrow();
    if (page === 'admin') renderAdmin();
    if (page === 'cards') renderCardsPage();
    if (page === 'cart') renderCart();
    if (page === 'my-purchases') renderMyPurchases();
    
    // ✅ إضافة صفحة الدفع عبر QR
    if (page === 'qr-pay') renderQrPayPage();
    if (page === 'qr-refund') renderQrRefundPage();
}

// ============================================================
// app.js — الجزء 6 من 9: الرئيسية + المحفظة
// ============================================================

// ================= 7. الرئيسية والإعلانات =================
/* ============================================================
   سلايدر الإعلانات — انزلاق + نقاط + سحب تفاعلي + إيقاف مؤقت
   ============================================================ */

var adsList = [];
var adDuration = 5000;
var adSpeed = 300;
var adTimer = null;
var currentAdIndex = 0;
var adPaused = false;
var adRemaining = 0;
var adStartTime = 0;

function renderHome() {
    _supabase.from('wallets').select('balance').eq('user_id', currentUser.id).maybeSingle().then(function(wRes) {
        var savedSec = localStorage.getItem('ad_duration_sec'); if (savedSec) adDuration = Number(savedSec) * 1000;
        var savedSpeed = localStorage.getItem('ad_speed_ms'); if (savedSpeed) adSpeed = Number(savedSpeed);
        _supabase.from('ads').select('*').order('created_at', { ascending: false }).then(function(adsRes) {
            adsList = adsRes.data || [];
            var adsHtml = buildAdsSlider();

            // 1. الترحيب
            var c = '<div style="text-align:center; margin-bottom:15px;">';
            c += '<h2 style="color:var(--primary); font-weight:800; font-size:22px;">' + t('welcome') + escHtml(userProfile.full_name) + '</h2>';
            c += '</div>';

            // 2. الإعلانات
            c += adsHtml;

            // 3. شبكة الخدمات
            c += '<div class="card" style="padding:15px;">';
            c += '<h4 style="margin-bottom:15px; color:var(--primary);"><i class="fa-solid fa-list"></i> الخدمات</h4>';
            c += '<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:15px;">';

            // خدمة تعبئة الاشتراكات
            c += '<div onclick="navTo(\'recharge\')" style="cursor:pointer; text-align:center; background:#f0f8ff; padding:15px; border-radius:15px; border:1px solid #bce;">';
            c += '<i class="fa-solid fa-wifi" style="font-size:28px; color:#0056b3;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">تعبئة الاشتراكات</div>';
            c += '</div>';

            // خدمة سوق الرصيد
            c += '<div onclick="navTo(\'marketplace\')" style="cursor:pointer; text-align:center; background:#fff8e1; padding:15px; border-radius:15px; border:1px solid #ffe082;">';
            c += '<i class="fa-solid fa-arrows-rotate" style="font-size:28px; color:#f39200;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">سوق الرصيد</div>';
            c += '</div>';

            // خدمة التاكسي
            c += '<div onclick="navTo(\'taxi\')" style="cursor:pointer; text-align:center; background:#e8f5e9; padding:15px; border-radius:15px; border:1px solid #c8e6c9;">';
            c += '<i class="fa-solid fa-taxi" style="font-size:28px; color:#1e7d22;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">تاكسي</div>';
            c += '</div>';

            // خدمة المتجر
            if (userProfile.role !== 'admin') {
                c += '<div onclick="navTo(\'cards\')" style="cursor:pointer; text-align:center; background:#f3e5f5; padding:15px; border-radius:15px; border:1px solid #e1bee7;">';
                c += '<i class="fa-solid fa-store" style="font-size:28px; color:#9c27b0;"></i>';
                c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">المتجر</div>';
                c += '</div>';
            }

            // خدمة مكافأة يومية
            c += '<div onclick="navTo(\'daily-reward\')" style="cursor:pointer; text-align:center; background:#fff3e0; padding:15px; border-radius:15px; border:1px solid #ffe0b2;">';
            c += '<i class="fa-solid fa-gift" style="font-size:28px; color:#f39c12;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">مكافأة يومية</div>';
            c += '</div>';

            // خدمة طلباتي
            c += '<div onclick="navTo(\'orders\')" style="cursor:pointer; text-align:center; background:#e3f2fd; padding:15px; border-radius:15px; border:1px solid #90caf9;">';
            c += '<i class="fa-solid fa-clipboard-list" style="font-size:28px; color:#1976d2;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">طلباتي</div>';
            c += '</div>';

            // خدمة أماناتي
            c += '<div onclick="navTo(\'escrow\')" style="cursor:pointer; text-align:center; background:#fce4ec; padding:15px; border-radius:15px; border:1px solid #f8bbd0;">';
            c += '<i class="fa-solid fa-lock" style="font-size:28px; color:#c2185b;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">أماناتي</div>';
            c += '</div>';

            // خدمة السائق
            if (userProfile.role === 'provider' || (userProfile && userProfile.is_driver)) {
                c += '<div onclick="navTo(\'driver\')" style="cursor:pointer; text-align:center; background:#f9fbe7; padding:15px; border-radius:15px; border:1px solid #e6ee9c;">';
                c += '<i class="fa-solid fa-car" style="font-size:28px; color:#827717;"></i>';
                c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">السائق</div>';
                c += '</div>';
            }

            // خدمة الإدارة
            if (userProfile.role === 'admin') {
                c += '<div onclick="navTo(\'admin\')" style="cursor:pointer; text-align:center; background:#e0f2f1; padding:15px; border-radius:15px; border:1px solid #b2dfdb;">';
                c += '<i class="fa-solid fa-shield-halved" style="font-size:28px; color:#00695c;"></i>';
                c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">الإدارة</div>';
                c += '</div>';
            }

            // ✅ خدمة الدعم الفني
            c += '<div onclick="openSupportChat()" style="cursor:pointer; text-align:center; background:#e0f7fa; padding:15px; border-radius:15px; border:1px solid #b2ebf2;">';
            c += '<i class="fa-solid fa-headset" style="font-size:28px; color:#00838f;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">الدعم الفني</div>';
            c += '</div>';

            // ✅ خدمة طلب دفع (للتاجر)
            c += '<div onclick="navTo(\'qr-pay\')" style="cursor:pointer; text-align:center; background:#e8eaf6; padding:15px; border-radius:15px; border:1px solid #c5cae9;">';
            c += '<i class="fa-solid fa-qrcode" style="font-size:28px; color:#3f51b5;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">طلب دفع</div>';
            c += '</div>';
            
            // ✅ خدمة الاسترجاع (بجانب خدمة الدفع)
            c += '<div onclick="navTo(\'qr-refund\')" style="cursor:pointer; text-align:center; background:#f3e5f5; padding:15px; border-radius:15px; border:1px solid #e1bee7;">';
            c += '<i class="fa-solid fa-rotate-left" style="font-size:28px; color:#7b1fa2;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">استرجاع</div>';
            c += '</div>';

            // ✅ خدمة الدفع (للزبون)
            c += '<div onclick="openQrScanner()" style="cursor:pointer; text-align:center; background:#fce4ec; padding:15px; border-radius:15px; border:1px solid #f8bbd0;">';
            c += '<i class="fa-solid fa-camera" style="font-size:28px; color:#c2185b;"></i>';
            c += '<div style="font-size:12px; font-weight:bold; margin-top:8px;">دفع</div>';
            c += '</div>';

            c += '</div></div>';

            document.getElementById('page-home').innerHTML = c;

            if (adsList.length > 0) {
                setupAdsSliderControls();
                // ✅ انتظر تحميل الصورة الأولى — ثم انتقل (حتى يكون slideWidth صحيحاً)
                var firstImg = document.querySelector('#adsTrack .ad-slide img');
                if (firstImg) {
                    if (firstImg.complete && firstImg.naturalWidth > 0) {
                        goToAdSlide(currentAdIndex, false, true);
                    } else {
                        firstImg.onload = function() {
                            goToAdSlide(currentAdIndex, false, true);
                        };
                        firstImg.onerror = function() {
                            goToAdSlide(currentAdIndex, false, true);
                        };
                    }
                } else {
                    goToAdSlide(currentAdIndex, false, true);
                }
            }
        });
    });
}

function buildAdsSlider() {
    var adsHtml = '';
    if (adsList.length === 0) return '';

    var slides = '';
    for (var i = 0; i < adsList.length; i++) {
        slides += '<div class="ad-slide" style="flex: 0 0 100% !important; min-width: 100% !important; width: 100% !important; box-sizing: border-box; overflow: hidden;">' +
                      '<img src="' + escHtml(adsList[i].image_url) + '" alt="إعلان" style="width: 100%; height: auto; display: block; object-fit: contain;">' +
                  '</div>';
    }

    var dots = '';
    for (var j = 0; j < adsList.length; j++) {
        dots += '<span' + (j === currentAdIndex ? ' class="active"' : '') +
                ' onclick="goToAdSlide(' + j + ')"></span>';
    }

    adsHtml =
        '<div class="ad-slider" id="adsSlider" style="overflow: hidden !important; width: 100%; position: relative;">' +
            '<div class="ad-track" id="adsTrack" style="display: flex !important; width: 100%; transition: transform 0.3s ease;">' + slides + '</div>' +
        '</div>' +
        '<div class="ad-dots" id="adsDots">' + dots + '</div>';

    return adsHtml;
}

function goToAdSlide(index, skipTimer, noTransition) {
    if (adsList.length === 0) return;
    index = ((index % adsList.length) + adsList.length) % adsList.length;
    currentAdIndex = index;

    var track = document.getElementById('adsTrack');
    var slider = document.getElementById('adsSlider');
    if (track && slider) {
        var slide = track.querySelector('.ad-slide');
        var slideWidth = slide ? slide.offsetWidth : slider.offsetWidth;

        // ✅ احسب المسافة الفعلية بين الصناديق (gap)
        var gap = 0;
        if (track.children.length > 1) {
            gap = track.children[1].offsetLeft - track.children[0].offsetLeft - slideWidth;
        }
        var step = slideWidth + gap;

        // ✅ إذا كانت الصفحة مخفية (slideWidth = 0) — لا تُنفّذ translateX
        //    لكن currentAdIndex يتقدم — والمؤقت يستمر
        if (slideWidth > 0) {
            track.style.transition = noTransition ? 'none' : ('transform ' + adSpeed + 'ms ease');
            track.style.transform = 'translateX(' + (-index * step) + 'px)';
        }
    }

    var dots = document.querySelectorAll('#adsDots span');
    dots.forEach(function(d, k) {
        d.classList.toggle('active', k === index);
    });

    clearTimeout(adTimer);
    if (!skipTimer) {
        adPaused = false;
        adRemaining = adDuration;
        adStartTime = Date.now();
        adTimer = setTimeout(function() {
            goToAdSlide(currentAdIndex + 1);
        }, adDuration);
    }
}

function pauseAdTimer() {
    if (adPaused) return;
    adPaused = true;
    clearTimeout(adTimer);
    adRemaining = Math.max(0, adRemaining - (Date.now() - adStartTime));
    if (adRemaining <= 0) adRemaining = adDuration;
}

function resumeAdTimer() {
    if (!adPaused) return;
    adPaused = false;
    adStartTime = Date.now();
    clearTimeout(adTimer);
    adTimer = setTimeout(function() {
        goToAdSlide(currentAdIndex + 1);
    }, adRemaining);
}

function setupAdsSliderControls() {
    var slider = document.getElementById('adsSlider');
    if (!slider) return;

    // ✅ لا تعيد ضبط المؤقت إذا كان يعمل بالفعل
    if (!adTimer) {
        adPaused = false;
        adRemaining = adDuration;
        adStartTime = Date.now();
        adTimer = setTimeout(function() {
            goToAdSlide(currentAdIndex + 1);
        }, adDuration);
    }

    var track = document.getElementById('adsTrack');
    var touchStartX = 0;
    var touchStartY = 0;
    var isDragging = false;
    var startTranslate = 0;
    var currentTranslate = 0;

    // ✅ دالة مساعدة: عرض ad-slide الفعلي
    function getSlideWidth() {
        var slide = track ? track.querySelector('.ad-slide') : null;
        return slide ? slide.offsetWidth : slider.offsetWidth;
    }

    // ✅ بدء السحب
    slider.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        isDragging = false;
        pauseAdTimer();
        startTranslate = -currentAdIndex * getSlideWidth();
        if (track) track.style.transition = 'none';
    }, { passive: true });

    // ✅ أثناء السحب: حرّك الـ track مع الإصبع
    slider.addEventListener('touchmove', function(e) {
        var dx = e.touches[0].clientX - touchStartX;
        var dy = e.touches[0].clientY - touchStartY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
            isDragging = true;
            currentTranslate = startTranslate + dx;
            if (track) track.style.transform = 'translateX(' + currentTranslate + 'px)';
        }
    }, { passive: true });

    // ✅ عند الإفلات: قرّر الانتقال أو الرجوع
    slider.addEventListener('touchend', function(e) {
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        var threshold = getSlideWidth() * 0.2;
        if (track) track.style.transition = 'transform ' + adSpeed + 'ms ease';
        if (isDragging && Math.abs(dx) > threshold) {
            if (dx > 0) goToAdSlide(currentAdIndex - 1);
            else goToAdSlide(currentAdIndex + 1);
        } else {
            goToAdSlide(currentAdIndex);
            resumeAdTimer();
        }
        isDragging = false;
    });

    // ✅ الماوس (للاختبار على الكمبيوتر)
    slider.addEventListener('mousedown', function(e) {
        touchStartX = e.clientX;
        touchStartY = e.clientY;
        isDragging = false;
        pauseAdTimer();
        startTranslate = -currentAdIndex * getSlideWidth();
        if (track) track.style.transition = 'none';
    });

    slider.addEventListener('mousemove', function(e) {
        if (e.buttons !== 1) return;
        var dx = e.clientX - touchStartX;
        var dy = e.clientY - touchStartY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
            isDragging = true;
            currentTranslate = startTranslate + dx;
            if (track) track.style.transform = 'translateX(' + currentTranslate + 'px)';
        }
    });

    slider.addEventListener('mouseup', function(e) {
        var dx = e.clientX - touchStartX;
        var dy = e.clientY - touchStartY;
        var threshold = getSlideWidth() * 0.2;
        if (track) track.style.transition = 'transform ' + adSpeed + 'ms ease';
        if (isDragging && Math.abs(dx) > threshold) {
            if (dx > 0) goToAdSlide(currentAdIndex - 1);
            else goToAdSlide(currentAdIndex + 1);
        } else {
            goToAdSlide(currentAdIndex);
            resumeAdTimer();
        }
        isDragging = false;
    });

    slider.addEventListener('mouseleave', function() {
        if (isDragging) {
            if (track) track.style.transition = 'transform ' + adSpeed + 'ms ease';
            goToAdSlide(currentAdIndex);
            resumeAdTimer();
            isDragging = false;
        }
    });
}

// ================= 8. المحفظة (مع التبويبات السفلية) =================
function renderWallet() {
    document.getElementById('page-wallet').innerHTML = loadingSpinner();
    _supabase.from('wallets').select('id, balance, pending_balance').eq('user_id', currentUser.id).maybeSingle().then(function(wRes) {
        if (!wRes.data) {
            document.getElementById('page-wallet').innerHTML = '<div class="card"><p style="text-align:center;">' + t('error') + ' — لا توجد محفظة</p></div>';
            return;
        }
        var bal = Number(wRes.data.balance).toFixed(2);
        var pend = Number(wRes.data.pending_balance || 0).toFixed(2);
        var walletId = wRes.data.id;

        Promise.all([
            _supabase.from('transactions').select('*').eq('wallet_id', walletId).order('created_at', { ascending: false }).limit(30),
            _supabase.from('withdrawals').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false }).limit(15),
            _supabase.from('bank_transfers').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false }).limit(15)
        ]).then(function(results) {
            var txRes = results[0];
            var wdRes = results[1];
            var btRes = results[2];

            // ✅ بطاقة الرصيد مع النجوم والعين والحركة
            var balCard = '<div class="card" style="text-align:center; background: linear-gradient(135deg, var(--primary), var(--primary-light)); color: white; margin-bottom:15px;">' +
                '<p style="font-size:14px; opacity:0.9;">' + t('balance_title') + '</p>' +
                '<div id="wallet-balance-display" style="font-size:32px; font-weight:bold; display:flex; justify-content:center; align-items:center; gap:10px;">' +
                    '<span id="wallet-balance-text">****</span>' +
                    '<i class="fa-solid fa-eye" onclick="showWalletBalance()" id="wallet-eye-icon" style="cursor:pointer; font-size:20px;"></i>' +
                '</div>' +
                '<p style="font-size:12px; opacity:0.8; margin-top:5px;">المبلغ المعلق: <span id="wallet-pending-text">****</span></p>' +
            '</div>';

            var tabsHtml = '<div class="card"><div class="tabs">' +
                '<div class="tab active" onclick="switchTab(this, \'w-card\')">' + t('tab_card') + '</div>' +
                '<div class="tab" onclick="switchTab(this, \'w-bank\')">' + t('tab_bank') + '</div>' +
                '<div class="tab" onclick="switchTab(this, \'w-with\')">' + t('tab_withdraw') + '</div>' +
                '<div class="tab" onclick="switchTab(this, \'w-trans\')">' + t('tab_transfer') + '</div>' +
                '</div>' +
                '<div id="w-card"><input type="text" id="card-code" placeholder="' + t('card_code') + '"><button class="btn btn-primary" onclick="redeemCard()">' + t('confirm') + '</button></div>' +
                '<div id="w-bank" class="hidden"><div class="bank-details"><p><span>' + t('bank') + ':</span> ' + escHtml(platformSettings.bank_name || '-') + '</p><p><span>' + t('name') + ':</span> ' + escHtml(platformSettings.account_name || '-') + '</p><p><span>' + t('account') + ':</span> ' + escHtml(platformSettings.account_number || '-') + '</p><p><span>IBAN:</span> ' + escHtml(platformSettings.iban || '-') + '</p></div>' +
                '<input type="number" id="bank-amt" placeholder="' + t('transfer_amt') + '">' +
                '<input type="text" id="bank-name" value="' + escHtml(userProfile.full_name || '') + '" placeholder="' + t('full_name') + '">' +
                '<input type="text" id="bank-name-target" placeholder="' + t('bank_name') + '">' +
                '<input type="text" id="bank-branch" placeholder="' + t('branch') + '">' +
                '<input type="text" id="bank-acc" placeholder="' + t('acc_num') + '">' +
                '<input type="text" id="bank-iban" placeholder="' + t('iban') + '" dir="ltr">' +
                '<input type="file" id="bank-file" accept="image/*,application/pdf" style="background:var(--card-bg);"><button class="btn btn-accent" onclick="submitBankTransfer()">' + t('send_review') + '</button></div>' +
                '<div id="w-with" class="hidden"><p style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">' + t('withdraw_note') + '</p>' +
                '<input type="number" id="with-amt" placeholder="' + t('amount') + '">' +
                '<input type="text" id="with-name" value="' + escHtml(userProfile.full_name || '') + '" placeholder="' + t('full_name') + '">' +
                '<input type="text" id="with-bank" placeholder="' + t('bank_name') + '">' +
                '<input type="text" id="with-branch" placeholder="' + t('branch') + '">' +
                '<input type="text" id="with-acc" placeholder="' + t('acc_num') + '">' +
                '<input type="text" id="with-iban" placeholder="' + t('iban') + '" dir="ltr">' +
                '<button class="btn btn-primary" onclick="requestWithdrawal()">' + t('send') + '</button></div>' +
                '<div id="w-trans" class="hidden"><p style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">' + t('transfer_note') + '</p><input type="text" id="trans-phone" placeholder="' + t('phone') + '"><button class="btn btn-accent" onclick="searchPhone()">' + t('search') + '</button><div id="trans-result" style="font-weight:bold; color:var(--primary); margin-bottom:10px;"></div><input type="number" id="trans-amt" placeholder="' + t('amount') + '"><button class="btn btn-primary" onclick="executeTransfer()">' + t('transfer_now') + '</button></div></div>';

            var bottomTabs = '<div class="wallet-bottom-tabs">' +
                '<div class="wallet-bottom-tab active" onclick="switchWalletBottomTab(\'requests\')">' + t('tab_requests') + '</div>' +
                '<div class="wallet-bottom-tab" onclick="switchWalletBottomTab(\'transactions\')">' + t('tab_transactions') + '</div>' +
                '</div>';

            var requestsSection = renderWalletRequestsSection(wdRes.data, btRes.data);
            var txSection = renderWalletTransactionsSection(txRes.data);

            document.getElementById('page-wallet').innerHTML = balCard + tabsHtml + bottomTabs +
                '<div id="wallet-requests-section">' + requestsSection + '</div>' +
                '<div id="wallet-transactions-section" class="hidden">' + txSection + '</div>';
        });
    });
}

// ✅ دالة إظهار الرصيد في المحفظة مع الحركة
async function showWalletBalance() {
    var display = document.getElementById('wallet-balance-text');
    var pendingDisplay = document.getElementById('wallet-pending-text');
    var eyeIcon = document.getElementById('wallet-eye-icon');
    if (!display) return;

    var wRes = await _supabase.from('wallets').select('balance, pending_balance').eq('user_id', currentUser.id).maybeSingle();
    var bal = wRes.data ? Number(wRes.data.balance).toFixed(2) : '0.00';
    var pend = wRes.data ? Number(wRes.data.pending_balance || 0).toFixed(2) : '0.00';

    // ✅ إضافة كلاس الحركة (من الأعلى للأسفل)
    display.classList.add('balance-reveal-down');
    display.innerText = bal + ' د.ل';
    if (pendingDisplay) pendingDisplay.innerText = pend + ' د.ل';
    if (eyeIcon) eyeIcon.style.display = 'none';

    // ✅ بعد 5 ثوانٍ: حركة عكسية (من الأسفل إلى الأعلى) ثم العودة للنجوم
    setTimeout(function() {
        // ✅ أزل الكلاس أولاً (لإزالة animation)
        display.classList.remove('balance-reveal-down');
        if (pendingDisplay) pendingDisplay.classList.remove('balance-reveal-down');

        // حركة عكسية: انزلاق إلى الأعلى + اختفاء
        display.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        display.style.transform = 'translateY(-15px)';
        display.style.opacity = '0';

        if (pendingDisplay) {
            pendingDisplay.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
            pendingDisplay.style.transform = 'translateY(-15px)';
            pendingDisplay.style.opacity = '0';
        }

        // بعد انتهاء الحركة العكسية: إعادة النجوم
        setTimeout(function() {
            display.style.transition = '';
            display.style.transform = '';
            display.style.opacity = '';
            display.innerText = '****';

            if (pendingDisplay) {
                pendingDisplay.style.transition = '';
                pendingDisplay.style.transform = '';
                pendingDisplay.style.opacity = '';
                pendingDisplay.innerText = '****';
            }

            if (eyeIcon) eyeIcon.style.display = 'inline-block';
        }, 400);
    }, 5000);
}

function switchWalletBottomTab(tab) {
    var tabs = document.querySelectorAll('.wallet-bottom-tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
    if (event && event.target) event.target.classList.add('active');
    var reqSec = document.getElementById('wallet-requests-section');
    var txSec = document.getElementById('wallet-transactions-section');
    if (tab === 'requests') {
        if (reqSec) reqSec.classList.remove('hidden');
        if (txSec) txSec.classList.add('hidden');
    } else {
        if (reqSec) reqSec.classList.add('hidden');
        if (txSec) txSec.classList.remove('hidden');
    }
}

// ============================================================
// app.js — الجزء 7 من 9: عرض طلبات المحفظة + المعاملات + العمليات
// ============================================================

// ✅ عرض طلبات السحب والإيداع (مع التاريخ + الوقت النسبي)
function renderWalletRequestsSection(wdData, btData) {
    var allReqs = [];
    if (wdData) wdData.forEach(function(w) { w.reqType = 'سحب'; allReqs.push(w); });
    if (btData) btData.forEach(function(b) { b.reqType = 'إيداع'; allReqs.push(b); });
    allReqs.sort(function(a, b) { return new Date(b.created_at) - new Date(a.created_at); });

    if (!allReqs.length) {
        return '<div class="card" style="text-align:center; padding:20px;"><p style="color:var(--text-muted); font-size:13px;">لا توجد طلبات سحب أو إيداع.</p></div>';
    }

    var html = '<div class="card"><h4 style="margin-bottom:15px; color:var(--primary);"><i class="fa-solid fa-list-check"></i> طلبات السحب والإيداع</h4>';

    allReqs.forEach(function(req) {
        var isPending = req.status === 'pending';
        var isProcessing = req.status === 'processing';
        var isRejected = req.status === 'rejected';
        var isCancelled = req.status === 'cancelled';
        var isCompleted = req.status === 'completed' || req.status === 'approved';

        var statusText = '';
        var statusColor = '';
        if (isPending) { statusText = '🟠 في انتظار الموافقة'; statusColor = '#f39c12'; }
        else if (isProcessing) { statusText = '🔵 قيد المعالجة'; statusColor = '#3498db'; }
        else if (isRejected) { statusText = '🔴 مرفوض'; statusColor = '#e74c3c'; }
        else if (isCancelled) { statusText = '⚫ ملغي'; statusColor = '#7f8c8d'; }
        else if (isCompleted) { statusText = '🟢 مكتمل'; statusColor = '#27ae60'; }

        var d = parseBankDetails(req.bank_details);
        var createdDate = new Date(req.created_at);
        var absDate = createdDate.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        var absTime = createdDate.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

        html += '<div style="border:1px solid #ddd; border-radius:8px; padding:12px; margin-bottom:10px; border-right:4px solid ' + statusColor + ';">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">' +
                '<span style="background:' + statusColor + '; color:white; padding:3px 10px; border-radius:12px; font-size:11px; font-weight:bold;">' + statusText + ' (' + req.reqType + ')</span>' +
                '<strong style="color:var(--accent);">' + escHtml(req.amount) + ' ' + t('currency') + '</strong>' +
            '</div>' +
            '<div style="font-size:11px; color:var(--text-muted); margin-bottom:8px; padding-bottom:6px; border-bottom:1px dashed #ddd; line-height:1.6;">' +
                '<div><i class="fa-regular fa-calendar"></i> <b>تاريخ الطلب:</b> ' + absDate + ' - ' + absTime + '</div>' +
                '<div style="color:var(--accent); margin-top:3px;"><i class="fa-solid fa-clock-rotate-left"></i> <span data-rel-time="' + req.created_at + '">' + getRelativeTime(createdDate) + '</span></div>' +
            '</div>';

        if (req.reqType === 'سحب') {
            html += '<div style="font-size:12px; line-height:1.7; color:var(--text-muted); margin-bottom:8px;">' +
                '<div>' + t('bank') + ': <b>' + escHtml(d.bank_name) + '</b> | ' + t('branch') + ': <b>' + escHtml(d.branch) + '</b></div>' +
                '<div>' + t('account') + ': <b dir="ltr">' + escHtml(d.account_number) + '</b></div>' +
                '</div>';
        }

        if (isRejected && req.rejection_reason) {
            html += '<div style="background:#fee; border:1px solid #fcc; padding:8px; border-radius:6px; font-size:13px; color:#c0392b; margin-bottom:8px;"><b>سبب الرفض:</b> ' + escHtml(req.rejection_reason) + '</div>';
        }

        if (req.updated_at && req.updated_at !== req.created_at && !isPending) {
            var updDate = new Date(req.updated_at);
            var updAbs = updDate.toLocaleDateString('ar-EG', { weekday: 'long', month: 'long', day: 'numeric' }) + ' - ' + updDate.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
            html += '<div style="font-size:11px; color:var(--text-muted); margin-bottom:8px; background:#f0f8ff; padding:6px 8px; border-radius:6px; border-right:3px solid ' + statusColor + ';">' +
                '<i class="fa-solid fa-clock-rotate-left"></i> <b>آخر تحديث:</b> ' + updAbs +
                ' <span data-rel-time="' + req.updated_at + '" style="color:var(--accent);">(' + getRelativeTime(updDate) + ')</span></div>';
        }

        if (isPending && req.reqType === 'سحب') {
            html += '<button class="btn btn-danger btn-sm" style="margin:0; width:100%;" onclick="cancelWithdrawal(\'' + escJs(req.id) + '\')"><i class="fa-solid fa-xmark"></i> ' + t('cancel_request') + '</button>';
        } else if (isProcessing && req.reqType === 'سحب') {
            html += '<div style="font-size:12px; color:#3498db; font-weight:bold; text-align:center;"><i class="fa-solid fa-lock"></i> لا يمكن الإلغاء بعد بدء المعالجة</div>';
        }

        html += '</div>';
    });

    html += '</div>';
    return html;
}

// ✅ عرض سجل المعاملات (مع الوقت النسبي)
function renderWalletTransactionsSection(txData) {
    var html = '<div class="card"><h4 style="margin-bottom:15px; color:var(--primary);"><i class="fa-solid fa-clock-rotate-left"></i> سجل المعاملات المكتملة</h4>';
    if (txData && txData.length > 0) {
        txData.forEach(function(tx) {
            var isAdd = (tx.type === 'deposit' || tx.type === 'earning');
            var icon = isAdd ? 'fa-arrow-down' : 'fa-arrow-up';
            var color = isAdd ? '#27ae60' : '#e74c3c';
            var sign = isAdd ? '+' : '-';
            var typeAr = tx.type === 'deposit' ? 'إيداع / شحن' : (tx.type === 'withdrawal' ? 'سحب' : (tx.type === 'payment' ? 'دفع / خصم' : 'أرباح'));
            var createdDate = new Date(tx.created_at);
            var absDate = createdDate.toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

            html += '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding:12px 0;">' +
                '<div style="display:flex; align-items:center; gap:12px;">' +
                    '<div style="width:40px; height:40px; border-radius:50%; background:' + color + '15; color:' + color + '; display:flex; align-items:center; justify-content:center; font-size:18px;"><i class="fa-solid ' + icon + '"></i></div>' +
                    '<div>' +
                        '<div style="font-weight:bold; font-size:14px; color:var(--text);">' + typeAr + '</div>' +
                        '<div style="font-size:12px; color:var(--text-muted); margin-top:2px;">' + escHtml(tx.reference || 'معاملة مالية') + '</div>' +
                        '<div style="font-size:10px; color:#999; margin-top:4px;"><i class="fa-regular fa-calendar"></i> ' + escHtml(absDate) + '</div>' +
                        '<div style="font-size:10px; color:var(--accent); margin-top:2px;"><span data-rel-time="' + tx.created_at + '">' + getRelativeTime(createdDate) + '</span></div>' +
                    '</div>' +
                '</div>' +
                '<div style="text-align:left;"><div style="font-weight:bold; color:' + color + '; font-size:16px;">' + sign + escHtml(tx.amount) + ' ' + t('currency') + '</div></div>' +
            '</div>';
        });
    } else {
        html += '<p style="text-align:center; color:var(--text-muted); padding:20px 0;">لا توجد معاملات سابقة.</p>';
    }
    html += '</div>';
    return html;
}

function switchTab(el, id) {
    var tabs = el.parentElement.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
    el.classList.add('active');
    var contents = ['w-card', 'w-bank', 'w-with', 'w-trans'];
    for (var j = 0; j < contents.length; j++) {
        var e = document.getElementById(contents[j]);
        if (e) e.classList.add('hidden');
    }
    var active = document.getElementById(id);
    if (active) active.classList.remove('hidden');
}

function redeemCard() {
    // ✅ التحقق من التجميد
    if (userProfile && userProfile.can_transfer === false) {
        return Swal.fire('🚫 حسابك مجمد', 'لا يمكنك إجراء أي عمليات مالية أثناء وجود نزاع مفتوح. يرجى الانتظار حتى تتدخل الإدارة.', 'error');
    }

    var code = document.getElementById('card-code').value.trim();
    if (!code) return Swal.fire(t('alert'), t('card_code'), 'warning');
    Swal.fire({ title: t('verifying'), didOpen: function() { Swal.showLoading(); } });
    _supabase.rpc('redeem_card', { card_code: code }).then(function(res) {
        if (res.error || !res.data || !res.data.success) {
            return Swal.fire(t('error'), res.error ? res.error.message : t('card_error'), 'error');
        }
        Swal.fire(t('success'), t('card_redeemed'), 'success');
        if (Number(res.data.amount) >= 1000) {
            _supabase.rpc('notify_admins', { p_title: 'Large Deposit', p_message: userProfile.full_name + ' deposited ' + res.data.amount });
        }
        renderWallet();
    }).catch(handleError);
}

function submitBankTransfer() {
    // ✅ التحقق من التجميد
    if (userProfile && userProfile.can_transfer === false) {
        return Swal.fire('🚫 حسابك مجمد', 'لا يمكنك إجراء أي عمليات مالية أثناء وجود نزاع مفتوح. يرجى الانتظار حتى تتدخل الإدارة.', 'error');
    }

    var amount = parseFloat(document.getElementById('bank-amt').value);
    var name = document.getElementById('bank-name').value.trim();
    var bank = document.getElementById('bank-name-target').value.trim();
    var branch = document.getElementById('bank-branch').value.trim();
    var acc = document.getElementById('bank-acc').value.trim();
    var iban = document.getElementById('bank-iban').value.trim();
    var file = document.getElementById('bank-file').files[0];

    if (!amount || !name || !bank || !branch || !acc || !iban || !file) {
        return Swal.fire(t('alert'), t('fill_fields'), 'warning');
    }

    // ✅ الحد الأدنى للإيداع عبر المصرف (5 د.ل) للمستخدمين والمزودين فقط (وليس المدير)
    if (userProfile.role !== 'admin' && amount < 5) {
        return Swal.fire('تنبيه', 'الحد الأدنى للإيداع عبر المصرف هو 5 د.ل', 'warning');
    }

    Swal.fire({ title: t('uploading'), didOpen: function() { Swal.showLoading(); } });
    var fileName = Date.now() + '_' + currentUser.id + '.' + file.name.split('.').pop();
    _supabase.storage.from('receipts').upload(fileName, file).then(function(upRes) {
        if (upRes.error) { Swal.fire(t('error'), t('upload_failed'), 'error'); return; }
        var publicUrl = _supabase.storage.from('receipts').getPublicUrl(fileName).data.publicUrl;
        var details = name + ' | ' + bank + ' | ' + branch + ' | ' + acc + ' | ' + iban;
        _supabase.from('bank_transfers').insert([{
            user_id: currentUser.id,
            amount: amount,
            receipt_url: publicUrl,
            bank_details: details,
            status: 'pending'
        }]).then(function(res) {
            if (res.error) return handleError(res.error);
            _supabase.rpc('notify_admins', { p_title: 'Deposit Request', p_message: userProfile.full_name + ' sent ' + amount });
            Swal.fire(t('success'), t('request_sent'), 'success');
            renderWallet();
        });
    });
}

function requestWithdrawal() {
    // ✅ التحقق من التجميد
    if (userProfile && userProfile.can_transfer === false) {
        return Swal.fire('🚫 حسابك مجمد', 'لا يمكنك إجراء أي عمليات مالية أثناء وجود نزاع مفتوح. يرجى الانتظار حتى تتدخل الإدارة.', 'error');
    }

    var amt = parseFloat(document.getElementById('with-amt').value);
    var name = document.getElementById('with-name').value.trim();
    var bank = document.getElementById('with-bank').value.trim();
    var branch = document.getElementById('with-branch').value.trim();
    var acc = document.getElementById('with-acc').value.trim();
    var iban = document.getElementById('with-iban').value.trim();

    if (!amt || !name || !bank || !branch || !acc || !iban) return Swal.fire(t('alert'), t('fill_fields'), 'warning');
    if (amt <= 0) return Swal.fire(t('alert'), 'المبلغ غير صحيح', 'warning');

    // ✅ الحد الأدنى للسحب (5 د.ل) للمستخدمين والمزودين فقط (وليس المدير)
    if (userProfile.role !== 'admin' && amt < 5) {
        return Swal.fire('تنبيه', 'الحد الأدنى للسحب هو 5 د.ل', 'warning');
    }

    Swal.fire({ title: t('sending'), didOpen: function() { Swal.showLoading(); } });
    
    _supabase.from('wallets').select('id, balance, bonus_balance').eq('user_id', currentUser.id).maybeSingle().then(function(wr) {
        if (!wr.data) return Swal.fire('خطأ', 'محفظتك غير موجودة', 'error');
        
        var bal = Number(wr.data.balance);
        var bonus = Number(wr.data.bonus_balance || 0);
        var available = bal - bonus; // ✅ الرصيد العادي فقط (بدون المكافأة)

        // ✅ التحقق: هل المبلغ المطلوب ≤ الرصيد العادي؟
        if (amt > available) {
            if (userProfile.role !== 'admin') {
                return Swal.fire('تنبيه', 'المكافأة غير قابلة للسحب. يمكنك سحب ' + available.toFixed(2) + ' د.ل فقط من الرصيد العادي.', 'warning');
            }
        }

        if (bal < amt) return Swal.fire(t('insufficient_balance'), 'رصيدك غير كافٍ', 'warning');
        
        _supabase.from('wallets').update({ balance: bal - amt }).eq('id', wr.data.id).then(function(upd) {
            if (upd.error) return handleError(upd.error);
            
            var details = name + ' | ' + bank + ' | ' + branch + ' | ' + acc + ' | ' + iban;
            
            _supabase.from('withdrawals').insert([{ user_id: currentUser.id, amount: amt, bank_details: details, status: 'pending' }]).then(function(ins) {
                if (ins.error) {
                    _supabase.from('wallets').update({ balance: bal }).eq('id', wr.data.id);
                    return handleError(ins.error);
                }
                
                _supabase.from('transactions').insert([{ wallet_id: wr.data.id, type: 'withdrawal', amount: amt, reference: 'طلب سحب (مجمّد)' }]);
                _supabase.rpc('notify_admins', { p_title: 'Withdrawal Request', p_message: name + ' requests ' + amt });
                
                Swal.fire(t('success'), 'تم إرسال طلب السحب وتجميد ' + amt + ' ' + t('currency'), 'success');
                renderWallet();
            });
        });
    }).catch(handleError);
}

function cancelWithdrawal(id) {
    _supabase.from('withdrawals').select('status, amount, user_id').eq('id', id).maybeSingle().then(function(r) {
        if (!r.data) return Swal.fire('خطأ', 'الطلب غير موجود', 'error');
        if (r.data.user_id !== currentUser.id) return Swal.fire('خطأ', 'هذا ليس طلبك', 'error');
        if (r.data.status !== 'pending') return Swal.fire('تنبيه', 'لا يمكن الإلغاء. الحالة: ' + r.data.status, 'warning');
        Swal.fire({
            title: 'إلغاء الطلب؟',
            html: 'سيتم إرجاع <b>' + r.data.amount + ' ' + t('currency') + '</b> إلى محفظتك.',
            icon: 'warning', showCancelButton: true, confirmButtonText: 'نعم، إلغاء', cancelButtonText: 'تراجع'
        }).then(function(conf) {
            if (!conf.isConfirmed) return;
            Swal.fire({ title: 'جاري التنفيذ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
            _supabase.from('withdrawals').update({ status: 'cancelled' }).eq('id', id).eq('status', 'pending').select().then(function(upd) {
                if (upd.error) return handleError(upd.error);
                if (!upd.data || !upd.data.length) return Swal.fire('تنبيه', 'تعذّر الإلغاء.', 'warning').then(function() { renderWallet(); });
                _supabase.from('wallets').select('id, balance').eq('user_id', currentUser.id).maybeSingle().then(function(wr) {
                    if (!wr.data) return handleError(new Error('محفظة غير موجودة'));
                    _supabase.from('wallets').update({ balance: Number(wr.data.balance) + Number(r.data.amount) }).eq('id', wr.data.id).then(function() {
                        _supabase.from('transactions').insert([{ wallet_id: wr.data.id, type: 'deposit', amount: r.data.amount, reference: 'إلغاء طلب سحب' }]);
                        Swal.fire('تم', 'تم إلغاء الطلب وإرجاع المبلغ.', 'success');
                        renderWallet();
                    });
                });
            });
        });
    }).catch(handleError);
}

function searchPhone() {
    var p = document.getElementById('trans-phone').value.trim();
    _supabase.from('profiles').select('full_name').eq('phone', p).maybeSingle().then(function(res) {
        document.getElementById('trans-result').innerText = res.data ? t('name') + ': ' + res.data.full_name : t('number_not_found');
    });
}

function executeTransfer() {
    // ✅ 1. التحقق من التجميد (يتم التجميد عند فتح نزاع)
    if (userProfile && userProfile.can_transfer === false) {
        return Swal.fire('🚫 حسابك مجمد', 'لا يمكنك إجراء تحويلات مالية أثناء وجود نزاع مفتوح. يرجى الانتظار حتى تتدخل الإدارة.', 'error');
    }

    var p = document.getElementById('trans-phone').value.trim();
    var a = parseFloat(document.getElementById('trans-amt').value);
    
    if (!p || !a) return Swal.fire(t('alert'), t('fill_fields'), 'warning');

    // ✅ 2. التحقق من الحد الأدنى للتحويل (5 د.ل) للمستخدمين والمزودين
    if (userProfile.role !== 'admin' && a < 5) {
        return Swal.fire('تنبيه', 'الحد الأدنى للتحويل هو 5 د.ل', 'warning');
    }
    
    Swal.fire({ title: t('transferring'), didOpen: function() { Swal.showLoading(); } });
    
    _supabase.rpc('transfer_money', { p_receiver_phone: p, p_amount: a }).then(function(res) {
        if (res.error || !res.data || !res.data.success) {
            var msg = res.error ? res.error.message : (res.data && res.data.message ? res.data.message : t('error'));
            if (res.data && res.data.message === 'cannot_transfer_to_self') msg = '⚠️ لا يمكن التحويل لنفسك';
            return Swal.fire(t('error'), msg, 'error');
        }
        Swal.fire(t('success'), t('transfer_success'), 'success');
        renderWallet();
    }).catch(handleError);
}

// ============================================================
// app.js — الجزء 8 من 10: الخدمات + المحادثة + الطلبات
// ============================================================

function renderServices() {
    var c = '';
    if (userProfile.role === 'provider') {
        c += '<button class="btn btn-accent" onclick="showAddService()"><i class="fa-solid fa-plus"></i> ' + t('new_service') + '</button>';
        _supabase.from('services').select('*').eq('provider_id', currentUser.id).then(function(res) {
            if (res.data && res.data.length > 0) {
                for (var i = 0; i < res.data.length; i++) {
                    var s = res.data[i];
                    var statusColor = s.status === 'approved' ? '#27ae60' : (s.status === 'pending' ? '#f39c12' : '#e74c3c');
                    var statusText = s.status === 'approved' ? '✅ ' + t('approved') : (s.status === 'pending' ? '⏳ ' + t('pending') : '❌ ' + t('rejected'));
                    
                    c += '<div class="card" style="padding:15px; margin-bottom:10px; border-right:4px solid ' + statusColor + ';">' +
                        (s.image_url ? '<img src="' + escHtml(s.image_url) + '" style="width:100%; height:120px; object-fit:cover; border-radius:8px; margin-bottom:10px;">' : '') +
                        '<strong>' + escHtml(s.title) + '</strong> - ' + escHtml(s.price) + ' ' + t('currency') +
                        '<p style="font-size:12px; color:var(--text-muted);">' + t('status') + ': ' + statusText + '</p>' +
                        '<button class="btn btn-danger btn-sm" onclick="deleteService(\'' + escJs(s.id) + '\')" style="margin-top:8px; font-size:11px; padding:5px 10px;">' +
                            '<i class="fa-solid fa-trash"></i> حذف' +
                        '</button>' +
                    '</div>';
                }
            } else {
                c += '<div class="card"><p style="text-align:center;">' + t('no_services') + '</p></div>';
            }
            document.getElementById('page-services').innerHTML = c;
        });
    } else {
        _supabase.from('services').select('*, profiles(full_name)').eq('status', 'approved').then(function(res) {
            if (res.data && res.data.length > 0) {
                for (var i = 0; i < res.data.length; i++) {
                    var s = res.data[i];
                    var providerName = (s.profiles && s.profiles.full_name) ? escAttr(s.profiles.full_name) : 'المزود';
                    c += '<div class="card" style="padding:15px; margin-bottom:10px;">' + (s.image_url ? '<img src="' + escHtml(s.image_url) + '" style="width:100%; height:150px; object-fit:cover; border-radius:8px; margin-bottom:10px;">' : '') + '<h4 style="color:var(--primary); margin-bottom:5px;">' + escHtml(s.title) + '</h4><p style="font-size:12px; color:var(--text-muted); margin-bottom:10px;">' + escHtml(s.description || '') + '</p><div style="display:flex; justify-content:space-between; align-items:center;"><strong style="color:var(--accent);">' + escHtml(s.price) + ' ' + t('currency') + '</strong><div style="display:flex; gap:5px;"><button class="btn btn-accent btn-sm" style="margin:0;" onclick="initiateChat(\'' + escJs(s.provider_id) + '\', \'' + providerName + '\')"><i class="fa-solid fa-comment"></i></button><button class="btn btn-primary btn-sm" style="margin:0;" onclick="orderService(\'' + escJs(s.id) + '\')">' + t('request') + '</button></div></div></div>';
                }
            } else {
                c += '<div class="card"><p style="text-align:center;">' + t('no_services_avail') + '</p></div>';
            }
            document.getElementById('page-services').innerHTML = c;
        });
    }
}

// ==========================================
// 1. دالة عرض صفحة التعبئة (أيقونات الشركات)
// ==========================================
async function renderRecharge() {
    var wRes = await _supabase.from('wallets').select('balance, pending_balance').eq('user_id', currentUser.id).single();
    var available = wRes.data ? Number(wRes.data.balance).toFixed(2) : '0.00';
    var pending = wRes.data ? Number(wRes.data.pending_balance || 0).toFixed(2) : '0.00';

    // جلب الشركات مع صورها
    var compRes = await _supabase.from('recharge_companies').select('*');
    var companies = compRes.data || [];

    var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-wifi"></i> تعبئة الاشتراكات</h2>';
    
    // ✅ كارت الرصيد مع النجوم والعين والحركة
    c += '<div class="card" style="text-align:center; background:linear-gradient(135deg, var(--primary), var(--primary-light)); color:white;">';
    c += '<p style="font-size:13px; margin:0;">الرصيد المتاح: <b id="recharge-available-text">****</b> <i class="fa-solid fa-eye" onclick="showRechargeBalance()" id="recharge-eye-icon" style="cursor:pointer; margin-right:5px;"></i></p>';
    c += '<p style="font-size:12px; opacity:0.8; margin:5px 0 0 0;">المبلغ المعلق: <b id="recharge-pending-text">****</b></p>';
    c += '</div>';

    // قسم عرض الشركات (الأيقونات)
    c += '<div class="card" id="companies-selection-view">';
    c += '<h4 style="margin-bottom:15px;">اختر الشركة:</h4>';
    c += '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(100px, 1fr)); gap:15px;">';
    
    if (companies.length > 0) {
        companies.forEach(function(comp) {
            var imgUrl = comp.logo_url ? comp.logo_url : 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'; 
            c += '<div onclick="openCompanyForm(\'' + comp.name + '\')" style="cursor:pointer; text-align:center; background:#f8f9fa; padding:15px; border-radius:10px; border:1px solid #ddd; transition:0.3s; box-shadow:0 2px 4px rgba(0,0,0,0.05);">';
            // ✅ استخدام Skeleton Loader لشعار الشركة مع توسيط
            c += renderImageWithSkeleton(imgUrl, '', 'width:60px; height:60px; object-fit:contain; margin:0 auto 10px auto; display:block; border-radius:10px;');
            c += '<div style="font-weight:bold; font-size:14px;">' + comp.name + '</div>';
            c += '</div>';
        });
    } else {
        c += '<p style="grid-column: 1 / -1; text-align:center; color:#999;">لا توجد شركات متاحة حالياً.</p>';
    }
    c += '</div></div>';

    // حاوية فورم التعبئة (مخفية في البداية)
    c += '<div id="company-form-container" class="hidden"></div>';

    // سجل الطلبات
    c += '<div class="card" id="history-card"><h4 style="margin-bottom:15px; color:var(--primary);">سجل طلباتي</h4><div id="recharge-history">جاري التحميل...</div></div>';
    
    document.getElementById('page-recharge').innerHTML = c;

    loadRechargeHistory();
}

// ✅ دالة إظهار الرصيد في التعبئة مع الحركة
async function showRechargeBalance() {
    var availableDisplay = document.getElementById('recharge-available-text');
    var pendingDisplay = document.getElementById('recharge-pending-text');
    var eyeIcon = document.getElementById('recharge-eye-icon');
    if (!availableDisplay) return;

    var wRes = await _supabase.from('wallets').select('balance, pending_balance').eq('user_id', currentUser.id).single();
    var available = wRes.data ? Number(wRes.data.balance).toFixed(2) : '0.00';
    var pending = wRes.data ? Number(wRes.data.pending_balance || 0).toFixed(2) : '0.00';

    // ✅ إضافة كلاس الحركة (من الأعلى للأسفل)
    availableDisplay.classList.add('balance-reveal-down');
    availableDisplay.innerText = available + ' د.ل';
    if (pendingDisplay) pendingDisplay.innerText = pending + ' د.ل';
    if (eyeIcon) eyeIcon.style.display = 'none';

    // ✅ بعد 5 ثوانٍ: حركة عكسية (من الأسفل إلى الأعلى) ثم العودة للنجوم
    setTimeout(function() {
        // ✅ أزل الكلاس أولاً (لإزالة animation)
        availableDisplay.classList.remove('balance-reveal-down');
        if (pendingDisplay) pendingDisplay.classList.remove('balance-reveal-down');

        // حركة عكسية: انزلاق إلى الأعلى + اختفاء
        availableDisplay.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        availableDisplay.style.transform = 'translateY(-15px)';
        availableDisplay.style.opacity = '0';

        if (pendingDisplay) {
            pendingDisplay.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
            pendingDisplay.style.transform = 'translateY(-15px)';
            pendingDisplay.style.opacity = '0';
        }

        // بعد انتهاء الحركة العكسية: إعادة النجوم
        setTimeout(function() {
            availableDisplay.style.transition = '';
            availableDisplay.style.transform = '';
            availableDisplay.style.opacity = '';
            availableDisplay.innerText = '****';

            if (pendingDisplay) {
                pendingDisplay.style.transition = '';
                pendingDisplay.style.transform = '';
                pendingDisplay.style.opacity = '';
                pendingDisplay.innerText = '****';
            }

            if (eyeIcon) eyeIcon.style.display = 'inline-block';
        }, 400);
    }, 5000);
}

// ==========================================
// 2. دالة فتح فورم الشركة عند الضغط على الأيقونة
// ==========================================
function openCompanyForm(companyName) {
    // 1. إخفاء القائمة الرئيسية
    var companiesView = document.getElementById('companies-selection-view');
    if (companiesView) companiesView.classList.add('hidden');
    
    var historyCard = document.getElementById('history-card');
    if (historyCard) historyCard.classList.add('hidden');

    // 2. إظهار الفورم
    var container = document.getElementById('company-form-container');
    if (container) {
        container.classList.remove('hidden');
        container.style.display = 'block';
    }

    // 3. بناء الخانات
    var f = '<div class="card">';
    // زر العودة (أخضر كما طلبت سابقاً)
    f += '<button type="button" class="btn btn-primary btn-sm" onclick="renderRecharge()" style="margin-bottom:15px; padding:10px; font-size:14px; width:100%;"><i class="fa-solid fa-arrow-right"></i> عودة للشركات</button>';
    f += '<h3 style="color:var(--primary); margin-bottom:15px;">تعبئة اشتراك ' + companyName + '</h3>';
    
    f += '<label style="font-weight:bold; display:block; margin-bottom:5px;">طريقة التعبئة:</label>';
    f += '<select id="recharge-method" onchange="toggleRechargeMethodFields()" style="margin-bottom:15px;">';
    f += '<option value="phone">تعبئة برقم الهاتف</option>';
    f += '<option value="login">تعبئة ببيانات العقد (Username & Password)</option>';
    f += '</select>';

    f += '<div id="recharge-phone-section">';
    f += '<input type="text" id="recharge-phone" placeholder="رقم الهاتف المسجل بالعقد" style="margin-bottom:10px;">';
    f += '<input type="text" id="recharge-subscriber-name" placeholder="اسم المشترك (اختياري)" style="margin-bottom:10px;">';
    f += '</div>';

    f += '<div id="recharge-login-section" class="hidden">';
    f += '<div style="background:rgba(231,76,60,0.1); border-right:4px solid #e74c3c; padding:10px; border-radius:5px; margin-bottom:10px; font-size:12px; color:#c0392b;">';
    f += '<i class="fa-solid fa-shield-halved"></i> <b>تنبيه:</b> هذه بيانات حساسة، يرجى التأكد منها قبل الإرسال.';
    f += '</div>';
    f += '<input type="text" id="recharge-username" placeholder="اسم المستخدم (Username)" style="margin-bottom:10px;">';
    f += '<input type="password" id="recharge-password" placeholder="كلمة المرور (Password)" style="margin-bottom:10px;">';
    f += '</div>';

    f += '<label style="font-weight:bold; display:block; margin-bottom:5px;">الباقة (د.ل):</label>';
    f += '<input type="number" id="recharge-package" placeholder="مثلاً: 45 أو 80" oninput="calculateRechargeTotal()" style="margin-bottom:5px;">';
    
    // ✅ أزرار الباقات (باللون البرتقالي btn-accent)
    f += '<div style="display:flex; gap:5px; margin-bottom:15px; flex-wrap:wrap;">';
    f += '<button type="button" class="btn btn-accent btn-sm" style="padding:5px 10px; font-size:12px;" onclick="setPackage(45)">45 د.ل</button>';
    f += '<button type="button" class="btn btn-accent btn-sm" style="padding:5px 10px; font-size:12px;" onclick="setPackage(80)">80 د.ل</button>';
    f += '<button type="button" class="btn btn-accent btn-sm" style="padding:5px 10px; font-size:12px;" onclick="setPackage(150)">150 د.ل</button>';
    f += '</div>';

    f += '<label style="font-weight:bold; display:block; margin-bottom:5px;">مدة الاشتراك (بالشهر):</label>';
    f += '<input type="number" id="recharge-duration" placeholder="مثلاً: 1 أو 12" oninput="calculateRechargeTotal()" style="margin-bottom:5px;">';
    
    // ✅ أزرار المدة (باللون البرتقالي btn-accent)
    f += '<div style="display:flex; gap:5px; margin-bottom:15px; flex-wrap:wrap;">';
    f += '<button type="button" class="btn btn-accent btn-sm" style="padding:5px 10px; font-size:12px;" onclick="setDuration(1)">شهر</button>';
    f += '<button type="button" class="btn btn-accent btn-sm" style="padding:5px 10px; font-size:12px;" onclick="setDuration(3)">3 أشهر</button>';
    f += '<button type="button" class="btn btn-accent btn-sm" style="padding:5px 10px; font-size:12px;" onclick="setDuration(12)">سنة</button>';
    f += '</div>';

    f += '<div style="background:var(--bg); padding:15px; border-radius:10px; margin-bottom:15px; text-align:center;">';
    f += '<span style="font-size:14px; font-weight:bold;">الإجمالي: </span>';
    f += '<span id="recharge-total-display" style="font-size:24px; font-weight:bold; color:var(--accent);">0.00</span>';
    f += '<span style="font-size:14px; font-weight:bold;"> د.ل</span>';
    f += '</div>';

    f += '<button type="button" class="btn btn-primary" onclick="submitRechargeRequest(\'' + companyName + '\')">حجز المبلغ وإرسال الطلب</button>';
    f += '</div>';

    if (container) container.innerHTML = f;
}

// ==========================================
// 3. دالة العودة لقائمة الشركات
// ==========================================
function backToCompanies() {
    // 1. إخفاء الفورم وإضافة الكلاس المخفي
    var container = document.getElementById('company-form-container');
    if (container) {
        container.classList.add('hidden');
        container.style.display = 'none';
    }

    // 2. إظهار القائمة وإزالة الكلاس المخفي
    var companiesView = document.getElementById('companies-selection-view');
    if (companiesView) {
        companiesView.classList.remove('hidden');
        companiesView.style.display = 'block';
    }

    // 3. إظهار السجل وإزالة الكلاس المخفي
    var historyCard = document.getElementById('history-card');
    if (historyCard) {
        historyCard.classList.remove('hidden');
        historyCard.style.display = 'block';
    }
}

// ==========================================
// 4. الدوال المساعدة (حساب الإجمالي وتبديل الحقول)
// ==========================================
function toggleRechargeMethodFields() {
    var method = document.getElementById('recharge-method').value;
    var phoneSec = document.getElementById('recharge-phone-section');
    var loginSec = document.getElementById('recharge-login-section');
    
    if (method === 'phone') {
        if (phoneSec) { phoneSec.classList.remove('hidden'); phoneSec.style.display = 'block'; }
        if (loginSec) { loginSec.classList.add('hidden'); loginSec.style.display = 'none'; }
    } else {
        if (phoneSec) { phoneSec.classList.add('hidden'); phoneSec.style.display = 'none'; }
        if (loginSec) { loginSec.classList.remove('hidden'); loginSec.style.display = 'block'; }
    }
}

function setPackage(amount) { 
    document.getElementById('recharge-package').value = amount; 
    calculateRechargeTotal(); 
}

function setDuration(months) { 
    document.getElementById('recharge-duration').value = months; 
    calculateRechargeTotal(); 
}

function calculateRechargeTotal() {
    var packageAmount = parseFloat(document.getElementById('recharge-package').value) || 0;
    var duration = parseInt(document.getElementById('recharge-duration').value) || 0;
    var total = packageAmount * duration;
    document.getElementById('recharge-total-display').innerText = total.toFixed(2);
}

// ==========================================
// 5. دالة الإرسال
// ==========================================
async function submitRechargeRequest(companyName) {
    // ✅ التحقق من التجميد
    if (userProfile && userProfile.can_transfer === false) {
        return Swal.fire('🚫 حسابك مجمد', 'لا يمكنك إجراء أي عمليات مالية أثناء وجود نزاع مفتوح. يرجى الانتظار حتى تتدخل الإدارة.', 'error');
    }

    var method = document.getElementById('recharge-method').value;
    var phone = document.getElementById('recharge-phone').value.trim();
    var subscriberName = document.getElementById('recharge-subscriber-name').value.trim();
    var username = document.getElementById('recharge-username').value.trim();
    var password = document.getElementById('recharge-password').value;
    var packageAmount = parseFloat(document.getElementById('recharge-package').value);
    var duration = parseInt(document.getElementById('recharge-duration').value);
    var totalAmount = packageAmount * duration;

    if (!packageAmount || !duration || totalAmount <= 0) return Swal.fire('تنبيه', 'أدخل الباقة والمدة بشكل صحيح', 'warning');
    if (method === 'phone' && !phone) return Swal.fire('تنبيه', 'أدخل رقم الهاتف', 'warning');
    if (method === 'login' && (!username || !password)) return Swal.fire('تنبيه', 'أدخل اسم المستخدم وكلمة المرور', 'warning');

    var confirmRes = await Swal.fire({
        title: 'تأكيد العملية',
        html: 'هل أنت متأكد؟<br><br>سيتم خصم قيمة <b style="color:var(--accent); font-size:22px;">' + totalAmount.toFixed(2) + ' د.ل</b><br>من رصيد محفظتك.<br><br><small style="color:#e74c3c; font-weight:bold;">لا يمكنك التراجع بعد الموافقة.</small>',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، خصم',
        cancelButtonText: 'تراجع'
    });
    if (!confirmRes.isConfirmed) return;

    Swal.fire({ title: 'جاري حجز المبلغ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    try {
        var rpcRes = await _supabase.rpc('create_recharge_request', {
            p_company: companyName,
            p_method: method,
            p_phone: method === 'phone' ? phone : null,
            p_subscriber_name: subscriberName,
            p_username: method === 'login' ? username : null,
            p_password: method === 'login' ? password : null,
            p_package_amount: packageAmount,
            p_duration_months: duration,
            p_total_amount: totalAmount
        });

        if (rpcRes.error) throw new Error(rpcRes.error.message);

        Swal.fire('تم', 'تم حجز المبلغ وإرسال الطلب. بانتظار موافقة الإدارة.', 'success');
        renderRecharge();
    } catch(e) {
        Swal.fire('خطأ', e.message, 'error');
    }
}

// ==========================================
// 1. دالة سجل الطلبات للمستخدم
// ==========================================
async function loadRechargeHistory() {
    var res = await _supabase.from('recharge_requests').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false });
    var historyDiv = document.getElementById('recharge-history');
    if (!historyDiv) return;
    
    if (res.data && res.data.length > 0) {
        var h = '';
        res.data.forEach(function(r) {
            var statusMap = {
                'pending': { text: '⏳ قيد الانتظار (يمكنك الإلغاء)', color: '#f39c12' },
                'processing': { text: '⚙️ قيد المعالجة', color: '#3498db' },
                'completed': { text: '✅ تمت التعبئة', color: '#27ae60' },
                'rejected': { text: '❌ مرفوض', color: '#e74c3c' },
                'cancelled': { text: '🚫 ملغي', color: '#95a5a6' }
            };
            var st = statusMap[r.status] || { text: r.status, color: '#999' };
            h += '<div style="border-bottom:1px solid #eee; padding:10px 0;">';
            h += '<strong>' + r.company_name + '</strong> - ' + r.total_amount + ' د.ل';
            h += '<div style="font-size:12px; color:' + st.color + '; margin-top:5px; font-weight:bold;">' + st.text + '</div>';
            if (r.status === 'pending') {
                h += '<button class="btn btn-danger btn-sm" style="margin-top:5px;" onclick="cancelRechargeRequest(\'' + r.id + '\')">إلغاء واستعادة المبلغ</button>';
            }
            h += '</div>';
        });
        historyDiv.innerHTML = h;
    } else {
        historyDiv.innerHTML = '<p style="text-align:center; color:#999;">لا توجد طلبات سابقة.</p>';
    }
}

// دالة الإلغاء للمستخدم
async function cancelRechargeRequest(id) {
    var confirm = await Swal.fire({
        title: 'تأكيد الإلغاء',
        text: 'سيتم إلغاء الطلب وإعادة المبلغ إلى رصيدك المتاح. هل أنت متأكد؟',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، إلغاء',
        cancelButtonText: 'تراجع'
    });
    if (!confirm.isConfirmed) return;

    var res = await _supabase.rpc('cancel_recharge_request', { p_request_id: id });
    
    if (!res.error) {
        Swal.fire('تم', 'تم إلغاء الطلب وإرجاع المبلغ.', 'success');
        renderRecharge();
    } else {
        Swal.fire('خطأ', res.error.message, 'error');
    }
}

// ==========================================
// 2. دالة رسم لوحة الإدارة (التبويب)
// ==========================================
function loadAdminRechargePanel() {
    var container = document.getElementById('a-recharge-admin');
    if (!container) return;

    var html = '';
    
    // القسم الأول: طلبات التعبئة
    html += '<div class="card" style="margin-bottom:20px;">';
    html += '<h4 style="margin-bottom:15px; color:var(--primary);">📥 طلبات التعبئة الواردة</h4>';
    html += '<div id="admin-recharge-requests">جاري تحميل الطلبات...</div>';
    html += '</div>';

    // القسم الثاني: إعدادات الشركات
    html += '<div class="card">';
    html += '<h4 style="margin-bottom:15px; color:var(--accent);">⚙️ إعدادات شركات التعبئة</h4>';
    
    // فورم إضافة شركة جديدة
    html += '<div style="display:flex; flex-direction:column; gap:10px; margin-bottom:20px; background:#f8f9fa; padding:15px; border-radius:10px; border:1px solid #ddd;">';
    html += '<label style="font-weight:bold;">إضافة شركة جديدة:</label>';
    html += '<input type="text" id="new-company-name" placeholder="اسم الشركة (مثلاً: LNET أو أورنج)" style="margin-bottom:5px;">';
    html += '<input type="url" id="new-company-logo" placeholder="رابط صورة الشعار (Logo URL) - اختياري" style="margin-bottom:5px;" dir="ltr">';
    html += '<button class="btn btn-primary" onclick="addNewCompany()" style="width:100%;">إضافة الشركة</button>';
    html += '</div>';

    // قائمة الشركات الحالية
    html += '<h5 style="margin-bottom:10px; font-weight:bold;">الشركات المتاحة حالياً:</h5>';
    html += '<div id="admin-companies-list">جاري تحميل الشركات...</div>';
    html += '</div>';

    container.innerHTML = html;

    // استدعاء الدوال لجلب البيانات
    loadAdminRechargeRequests();
    loadAdminCompanies();
}

// ==========================================
// 3. دوال إدارة طلبات التعبئة (النسخة النظيفة الوحيدة)
// ==========================================
async function loadAdminRechargeRequests() {
    var container = document.getElementById('admin-recharge-requests');
    if (!container) return; 
    
    container.innerHTML = '<div style="text-align:center; padding:10px;"><i class="fa-solid fa-spinner fa-spin"></i> جاري التحميل...</div>';

    try {
        // 1. جلب الطلبات فقط (بدون بيانات المستخدم)
        var res = await _supabase.from('recharge_requests')
            .select('*')
            .in('status', ['pending', 'processing'])
            .order('created_at', { ascending: false });

        if (res.error) throw new Error(res.error.message);

        var requests = res.data || [];
        
        if (requests.length === 0) {
            container.innerHTML = '<p style="text-align:center; color:#999; padding:20px;">لا توجد طلبات جديدة حالياً.</p>';
            return;
        }

        // 2. جلب بيانات المستخدمين لهذه الطلبات
        var userIds = requests.map(r => r.user_id);
        var profilesRes = await _supabase.from('profiles').select('id, full_name, phone').in('id', userIds);
        
        var profiles = {};
        if (profilesRes.data) {
            profilesRes.data.forEach(p => { profiles[p.id] = p; });
        }

        // 3. بناء واجهة العرض
        var html = '';
        requests.forEach(function(r) {
            var bg = r.status === 'processing' ? '#e3f2fd' : '#fff';
            var profile = profiles[r.user_id];
            var clientName = profile ? profile.full_name : 'غير معروف';
            var clientPhone = profile ? profile.phone : 'غير متوفر';

            html += '<div style="border:1px solid #ddd; border-radius:10px; padding:15px; margin-bottom:10px; background:' + bg + ';">';
            html += '<strong>العميل: ' + clientName + '</strong> (' + clientPhone + ')<br>';
            html += '<span>الشركة: <b>' + r.company_name + '</b></span><br>';
            
            if (r.method === 'phone') {
                html += '<span>طريقة التعبئة: <b>رقم الهاتف</b></span><br>';
                html += '<span>الهاتف: <b>' + r.target_phone + '</b></span><br>';
                if(r.subscriber_name) html += '<span>اسم المشترك: ' + r.subscriber_name + '</span><br>';
            } else {
                html += '<span>طريقة التعبئة: <b>بيانات العقد</b></span><br>';
                html += '<div style="background:#fff3cd; padding:10px; border-radius:5px; margin:5px 0;">';
                html += '<span>المستخدم: <b>' + r.target_username + '</b></span><br>';
                html += '<span>كلمة المرور: <b>' + r.target_password + '</b></span></div>';
            }
            
            html += '<div style="margin:5px 0; font-size:14px;">الباقة: <b>' + r.package_amount + ' د.ل</b> | المدة: <b>' + r.duration_months + ' شهر</b></div>';
            html += '<div style="font-size:18px; font-weight:bold; color:var(--accent);">الإجمالي: ' + r.total_amount + ' د.ل</div>';

            html += '<div style="margin-top:10px; display:flex; gap:5px; flex-wrap:wrap;">';
            if (r.status === 'pending') {
                html += '<button class="btn btn-primary btn-sm" onclick="processRechargeRequest(\'' + r.id + '\')">موافقة</button>';
            } else if (r.status === 'processing') {
                html += '<button class="btn btn-accent btn-sm" onclick="completeRechargeRequest(\'' + r.id + '\')">تمت التعبئة</button>';
            }
            html += '<button class="btn btn-danger btn-sm" onclick="rejectRechargeRequest(\'' + r.id + '\')">رفض</button>';
            html += '</div></div>';
        });
        
        container.innerHTML = html;

    } catch (err) {
        container.innerHTML = '<p style="color:red; text-align:center;">حدث خطأ: ' + err.message + '</p>';
    }
}

async function processRechargeRequest(id) {
    var res = await _supabase.rpc('process_recharge_request', { p_request_id: id });
    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
    Swal.fire('تم', 'تمت الموافقة، الطلب الآن قيد المعالجة.', 'success');
    loadAdminRechargeRequests();
}

async function completeRechargeRequest(id) {
    Swal.fire({ title: 'جاري تحويل المبلغ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
    var res = await _supabase.rpc('complete_recharge_request', { p_request_id: id, p_admin_id: currentUser.id });
    if (res.error) {
        Swal.fire('خطأ', res.error.message, 'error');
    } else {
        Swal.fire('تم', 'تمت التعبئة بنجاح، وانتقل المبلغ إلى محفظتك.', 'success');
        loadAdminRechargeRequests();
    }
}

async function rejectRechargeRequest(id) {
    var confirm = await Swal.fire({
        title: 'تأكيد الرفض',
        text: 'سيتم إلغاء الطلب وإرجاع المبلغ المعلق إلى محفظة العميل. هل أنت متأكد؟',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، ارفض',
        cancelButtonText: 'تراجع'
    });
    if (!confirm.isConfirmed) return;
    var res = await _supabase.rpc('reject_recharge_request', { p_request_id: id });
    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
    Swal.fire('تم', 'تم رفض الطلب وإرجاع المبلغ للعميل.', 'success');
    loadAdminRechargeRequests();
}

// ==========================================
// 4. دوال إدارة الشركات (إضافة، عرض، حذف)
// ==========================================
function loadAdminCompanies() {
    var container = document.getElementById('admin-companies-list');
    if (!container) return;
    
    container.innerHTML = '<div style="text-align:center; padding:10px;"><i class="fa-solid fa-spinner fa-spin"></i></div>';

    _supabase.from('recharge_companies').select('*').order('created_at', { ascending: true }).then(function(res) {
        var html = '';
        if (res.data && res.data.length > 0) {
            res.data.forEach(function(comp) {
                var imgUrl = comp.logo_url ? comp.logo_url : 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
                html += '<div style="display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #eee; padding:10px 0;">';
                html += '<div style="display:flex; align-items:center; gap:10px;">';
                // ✅ استخدام Skeleton Loader لشعار الشركة
                html += renderImageWithSkeleton(imgUrl, '', 'width:40px; height:40px; object-fit:contain; border-radius:5px;');
                html += '<strong>' + comp.name + '</strong>';
                html += '</div>';
                
                html += '<div style="display:flex; gap:5px;">';
                // زر التعديل
                html += '<button type="button" class="btn btn-primary btn-sm" style="padding:2px 8px; font-size:12px;" onclick="editCompany(\'' + comp.id + '\', \'' + comp.name + '\', \'' + (comp.logo_url || '') + '\')">تعديل</button>';
                // زر الحذف
                html += '<button type="button" class="btn btn-danger btn-sm" style="padding:2px 8px; font-size:12px;" onclick="deleteCompany(\'' + comp.id + '\')">حذف</button>';
                html += '</div>';
                
                html += '</div>';
            });
        } else {
            html += '<p style="text-align:center; color:#999;">لا توجد شركات مضافة.</p>';
        }
        container.innerHTML = html;
    });
}

async function addNewCompany() {
    var nameInput = document.getElementById('new-company-name');
    var logoInput = document.getElementById('new-company-logo');
    var name = nameInput.value.trim();
    var logo = logoInput.value.trim();
    
    if (!name) return Swal.fire('تنبيه', 'أدخل اسم الشركة أولاً', 'warning');

    Swal.fire({ title: 'جاري الإضافة...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    try {
        var res = await _supabase.from('recharge_companies').insert([{ name: name, logo_url: logo || null }]);
        
        if (res.error) {
            if (res.error.code === '23505') {
                Swal.fire('تنبيه', 'هذه الشركة موجودة بالفعل', 'warning');
            } else {
                Swal.fire('خطأ', res.error.message, 'error');
            }
        } else {
            Swal.fire('تم', 'تمت إضافة الشركة بنجاح', 'success');
            nameInput.value = '';
            logoInput.value = '';
            loadAdminCompanies();
        }
    } catch (err) {
        Swal.fire('خطأ غير متوقع', err.message, 'error');
    }
}

async function deleteCompany(id) {
    var confirm = await Swal.fire({
        title: 'تأكيد الحذف',
        text: 'سيتم حذف هذه الشركة من قائمة التعبئة نهائياً.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، احذف',
        cancelButtonText: 'تراجع'
    });
    if (!confirm.isConfirmed) return;

    Swal.fire({ title: 'جاري الحذف...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    try {
        var res = await _supabase.from('recharge_companies').delete().eq('id', id).select();
        
        if (res.error) throw new Error(res.error.message);
        if (!res.data || res.data.length === 0) throw new Error('لم يتم الحذف. السجل غير موجود أو لا تملك صلاحية الحذف.');

        Swal.fire('تم', 'تم حذف الشركة بنجاح', 'success');

        // ✅ تحديث قائمة الشركات في تبويب تعبئة الاشتراكات
        if (document.getElementById('admin-companies-list')) {
            loadAdminCompanies();
        } else if (typeof loadAdminRechargePanel === 'function') {
            loadAdminRechargePanel();
        }

    } catch (err) {
        Swal.fire('فشل الحذف', err.message, 'error');
    }
}

async function editCompany(id, currentName, currentLogo) {
    var { value: formValues } = await Swal.fire({
        title: 'تعديل الشركة',
        html:
            '<input id="swal-edit-name" class="swal2-input" placeholder="اسم الشركة" value="' + currentName + '">' +
            '<input id="swal-edit-logo" class="swal2-input" placeholder="رابط الشعار (اختياري)" value="' + currentLogo + '" dir="ltr">',
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'حفظ التعديلات',
        cancelButtonText: 'تراجع',
        preConfirm: () => {
            return [
                document.getElementById('swal-edit-name').value.trim(),
                document.getElementById('swal-edit-logo').value.trim()
            ]
        }
    });

    if (formValues) {
        var newName = formValues[0];
        var newLogo = formValues[1];

        if (!newName) return Swal.fire('تنبيه', 'اسم الشركة مطلوب', 'warning');

        Swal.fire({ title: 'جاري الحفظ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

        var res = await _supabase.from('recharge_companies').update({ 
            name: newName, 
            logo_url: newLogo || null 
        }).eq('id', id);

        if (res.error) {
            Swal.fire('خطأ', res.error.message, 'error');
        } else {
            Swal.fire('تم', 'تم تعديل بيانات الشركة بنجاح', 'success');
            loadAdminCompanies();
        }
    }
}

function showAddService() {
    Swal.fire({ title: t('add_service_title'), html: '<input id="s-t" class="swal2-input" placeholder="' + t('name') + '"><input id="s-p" class="swal2-input" type="number" placeholder="' + t('price') + '"><textarea id="s-d" class="swal2-textarea" placeholder="' + t('desc') + '"></textarea><input id="s-img" type="file" class="swal2-file" accept="image/*" style="margin-top:10px;">', confirmButtonText: t('send'), showCancelButton: true, cancelButtonText: t('cancel') }).then(function(r) {
        if (r.isConfirmed) {
            var title = document.getElementById('s-t').value;
            var price = document.getElementById('s-p').value;
            var desc = document.getElementById('s-d').value;
            var file = document.getElementById('s-img').files[0];
            if (!title || !price) return Swal.fire(t('alert'), t('fill_fields'), 'warning');
            Swal.fire({ title: t('uploading'), didOpen: function() { Swal.showLoading(); } });
            var processService = function(imageUrl) {
                _supabase.from('services').insert([{ provider_id: currentUser.id, title: title, description: desc, price: parseFloat(price), status: 'pending', image_url: imageUrl }]).then(function(res) {
                    if (res.error) { Swal.fire('خطأ', res.error.message, 'error'); return; }
                    _supabase.rpc('notify_admins', { p_title: 'New Service', p_message: userProfile.full_name + ' added "' + title + '"' });
                    Swal.fire(t('success'), t('request_sent'), 'success');
                    renderServices();
                });
            };
            if (file) {
                var fileName = Date.now() + '_' + currentUser.id + '.' + file.name.split('.').pop();
                _supabase.storage.from('services').upload(fileName, file).then(function(upRes) {
                    if (upRes.error) { Swal.fire('خطأ', upRes.error.message, 'error'); }
                    else { var publicUrl = _supabase.storage.from('services').getPublicUrl(fileName).data.publicUrl; processService(publicUrl); }
                });
            } else { processService(''); }
        }
    });
}

function deleteService(serviceId) {
    Swal.fire({
        title: 'حذف خدمتك؟',
        text: 'هل أنت متأكد من حذف هذه الخدمة نهائياً؟ (لا يمكن التراجع)',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، احذف',
        cancelButtonText: 'إلغاء',
        confirmButtonColor: '#e74c3c'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        
        Swal.fire({ title: 'جاري الحذف...', didOpen: function() { Swal.showLoading(); } });
        
        _supabase.from('services').select('provider_id').eq('id', serviceId).maybeSingle().then(function(checkRes) {
            if (checkRes.error || !checkRes.data) {
                return Swal.fire('خطأ', 'لم يتم العثور على الخدمة.', 'error');
            }
            if (checkRes.data.provider_id !== currentUser.id) {
                return Swal.fire('خطأ', 'لا يمكنك حذف خدمة لا تخصك.', 'error');
            }
            
            _supabase.from('services').delete().eq('id', serviceId).then(function(res) {
                if (res.error) {
                    return Swal.fire('خطأ', res.error.message, 'error');
                }
                Swal.fire('تم', 'تم حذف الخدمة بنجاح.', 'success').then(function() {
                    if (typeof renderServices === 'function') renderServices();
                    if (typeof navTo === 'function') navTo('services');
                });
            });
        }).catch(handleError);
    });
}

// ✅ طلب الخدمة - محمي بشروط المحادثة
function orderService(id) {
    _supabase.from('services').select('*, profiles(full_name)').eq('id', id).maybeSingle().then(function(sRes) {
        if (!sRes.data) return;
        var s = sRes.data;
        var providerId = s.provider_id;
        var providerName = s.profiles ? s.profiles.full_name : 'المزود';

        _supabase.from('chat_permissions').select('*').eq('client_id', currentUser.id).eq('provider_id', providerId).maybeSingle().then(function(chatRes) {
            if (!chatRes.data || !chatRes.data.expires_at || new Date(chatRes.data.expires_at) < new Date()) {
                return Swal.fire({
                    title: '⚠️ يجب محادثة المزود أولاً',
                    text: 'لفهم الخدمة وتحديد السعر المناسب، يجب فتح محادثة مع المزود.',
                    icon: 'warning', showCancelButton: true,
                    confirmButtonText: '💬 فتح المحادثة', cancelButtonText: 'إلغاء'
                }).then(function(r) {
                    if (r.isConfirmed) initiateChat(providerId, providerName);
                });
            }
            _supabase.from('messages').select('sender_id').or('and(sender_id.eq.' + currentUser.id + ',receiver_id.eq.' + providerId + '),and(sender_id.eq.' + providerId + ',receiver_id.eq.' + currentUser.id + ')').then(function(msgRes) {
                var clientMsgs = 0, providerMsgs = 0;
                (msgRes.data || []).forEach(function(m) {
                    if (m.sender_id === currentUser.id) clientMsgs++;
                    else if (m.sender_id === providerId) providerMsgs++;
                });
                if (clientMsgs === 0 || providerMsgs === 0) {
                    return Swal.fire('⚠️ لم يكتمل التفاهم بعد', 'يجب أن ترسل رسالة وأن يرد المزود قبل الطلب.', 'warning');
                }
                Swal.fire({
                    title: '✅ يمكنك الطلب',
                    html: '<p style="text-align:right; line-height:1.9;">اتفق مع المزود على التفاصيل.<br><br>سيرسل لك المزود <b>عرض سعر</b> عبر المحادثة لتأكيد الدفع.</p>',
                    icon: 'info',
                    showCancelButton: true,
                    confirmButtonText: '💬 فتح المحادثة',
                    cancelButtonText: 'إغلاق'
                }).then(function(r) {
                    if (r.isConfirmed) openChat(providerId, providerName, chatRes.data);
                });
            });
        });
    });
}

// ✅ بدء المحادثة - مع التحقق من الصلاحية والانتهاء
function initiateChat(providerId, providerName) {
    _supabase.from('chat_permissions').select('*').eq('client_id', currentUser.id).eq('provider_id', providerId).maybeSingle().then(function(res) {
        var now = new Date();
        var price = (platformSettings.chat_price !== undefined && platformSettings.chat_price !== null) ? Number(platformSettings.chat_price) : 10;
        var days = (platformSettings.chat_duration_days !== undefined && platformSettings.chat_duration_days !== null) ? Number(platformSettings.chat_duration_days) : 10;

        if (res.data && res.data.expires_at && new Date(res.data.expires_at) > now) {
            openChat(providerId, providerName, res.data);
        } else if (res.data && res.data.expires_at && new Date(res.data.expires_at) <= now) {
            Swal.fire({
                title: '⏰ انتهت مدة المحادثة',
                text: 'لتمديد المحادثة مع ' + providerName + '، يجب دفع ' + price + ' د.ل لمدة ' + days + ' أيام إضافية.',
                icon: 'info', showCancelButton: true,
                confirmButtonText: 'تمديد ' + days + ' أيام (' + price + ' د.ل)',
                cancelButtonText: 'إلغاء'
            }).then(function(r) {
                if (r.isConfirmed) payAndExtendChat(providerId, providerName, price);
            });
        } else {
            Swal.fire({
                title: 'فتح محادثة',
                text: 'لبدء محادثة مع ' + providerName + '، يجب دفع ' + price + ' د.ل لمدة ' + days + ' أيام.',
                icon: 'info', showCancelButton: true,
                confirmButtonText: 'دفع وفتح المحادثة (' + price + ' د.ل)',
                cancelButtonText: 'إلغاء'
            }).then(function(r) {
                if (r.isConfirmed) payAndExtendChat(providerId, providerName, price);
            });
        }
    });
}

function payAndExtendChat(providerId, providerName, price) {
    var days = (platformSettings.chat_duration_days !== undefined && platformSettings.chat_duration_days !== null) ? Number(platformSettings.chat_duration_days) : 10;
    Swal.fire({ title: 'جاري الدفع...', didOpen: function() { Swal.showLoading(); } });
    _supabase.rpc('extend_chat_permission', { p_provider_id: providerId, p_amount: price }).then(function(res) {
        if (res.error || !res.data || !res.data.success) {
            Swal.fire('خطأ', res.error ? res.error.message : (res.data ? res.data.message : 'فشل الدفع'), 'error');
        } else {
            Swal.fire({ title: '✅ تم', text: 'تم فتح المحادثة لمدة ' + days + ' أيام', icon: 'success', timer: 1500, showConfirmButton: false });
            setTimeout(function() {
                _supabase.from('chat_permissions').select('*').eq('client_id', currentUser.id).eq('provider_id', providerId).maybeSingle().then(function(r) {
                    if (r.data) openChat(providerId, providerName, r.data);
                });
            }, 1500);
        }
    });
}

async function renderMessages() {
    document.getElementById('page-messages').innerHTML = '<div class="card"><p>جاري تحميل المحادثات...</p></div>';

    var c = '<h2 style="color:var(--primary); margin-bottom:15px;">محادثاتي</h2>';

    // ==========================================
    // 1. محادثات الخدمات (التي كانت موجودة)
    // ==========================================
    var query;
    if (userProfile.role === 'provider') {
        query = _supabase.from('chat_permissions').select('*, profiles!chat_permissions_client_id_fkey(id, full_name, role)').eq('provider_id', currentUser.id);
    } else {
        query = _supabase.from('chat_permissions').select('*, profiles!chat_permissions_provider_id_fkey(id, full_name, role)').eq('client_id', currentUser.id);
    }
    
    var chatRes = await query;
    
    c += '<h4 style="color:var(--primary); margin-bottom:10px;"><i class="fa-solid fa-comments"></i> محادثات الخدمات</h4>';
    if (chatRes.data && chatRes.data.length > 0) {
        chatRes.data.forEach(function(item) {
            var otherUser = item.profiles;
            if (!otherUser) return;
            var isExpired = item.expires_at && new Date(item.expires_at) < new Date();
            var expiryText = isExpired ? 'منتهية' : (item.expires_at ? new Date(item.expires_at).toLocaleDateString('ar-EG') : '');
            c += '<div class="card" style="padding:15px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">';
            c += '<div><strong>' + escHtml(otherUser.full_name) + '</strong><br><small style="color:var(--text-muted);">' + (otherUser.role === 'provider' ? 'مزود خدمة' : 'مستخدم') + '</small>';
            if (expiryText) c += '<br><small style="color:' + (isExpired ? '#e74c3c' : '#27ae60') + '; font-weight:bold;">' + expiryText + '</small>';
            c += '</div>';
            c += '<button class="btn btn-primary btn-sm" onclick="openChat(\'' + escJs(otherUser.id) + '\', \'' + escAttr(otherUser.full_name) + '\', null)"><i class="fa-solid fa-comment"></i> محادثة</button>';
            c += '</div>';
        });
    } else {
        c += '<div class="card"><p style="text-align:center; color:#999;">لا توجد محادثات خدمات نشطة.</p></div>';
    }

    // ==========================================
    // 2. رسائل الدعم الفني
    // ==========================================
    c += '<h4 style="color:var(--accent); margin-bottom:10px; margin-top:20px;"><i class="fa-solid fa-headset"></i> الدعم الفني</h4>';
    var supportRes = await _supabase.from('support_messages').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false }).limit(1);
    if (supportRes.data && supportRes.data.length > 0) {
        var lastSupport = supportRes.data[0];
        c += '<div class="card" style="padding:15px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; border-right:4px solid var(--accent);">';
        c += '<div><strong>الدعم الفني</strong><br><small style="color:var(--text-muted);">آخر رسالة: ' + escHtml(lastSupport.message.substring(0, 30)) + '...</small></div>';
        c += '<button class="btn btn-accent btn-sm" onclick="openSupportChat()"><i class="fa-solid fa-comment"></i> فتح</button>';
        c += '</div>';
    } else {
        c += '<div class="card"><p style="text-align:center; color:#999;">لا توجد رسائل دعم فني.</p></div>';
    }

    // ==========================================
    // 3. رسائل النزاع (سوق الرصيد)
    // ==========================================
    c += '<h4 style="color:#e74c3c; margin-bottom:10px; margin-top:20px;"><i class="fa-solid fa-gavel"></i> نزاعات سوق الرصيد</h4>';
    var disputeRes = await _supabase.from('marketplace_ads').select('*').eq('status', 'disputed').or('user_id.eq.' + currentUser.id + ',buyer_id.eq.' + currentUser.id);
    if (disputeRes.data && disputeRes.data.length > 0) {
        disputeRes.data.forEach(function(ad) {
            c += '<div class="card" style="padding:15px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; border-right:4px solid #e74c3c;">';
            c += '<div><strong>' + escHtml(ad.service_name) + '</strong><br><small style="color:#e74c3c; font-weight:bold;">نزاع مفتوح</small></div>';
            c += '<button class="btn btn-danger btn-sm" onclick="renderDisputeRoom(\'' + ad.id + '\', false)"><i class="fa-solid fa-gavel"></i> دخول</button>';
            c += '</div>';
        });
    } else {
        c += '<div class="card"><p style="text-align:center; color:#999;">لا توجد نزاعات نشطة.</p></div>';
    }

    document.getElementById('page-messages').innerHTML = c;
}

function renderOrders() {
    var c = '';
    // ✅ عرض العروض المعلقة (للعميل)
    if (userProfile.role !== 'provider' && userProfile.role !== 'admin') {
        _supabase.from('payment_requests').select('*, profiles!payment_requests_provider_id_fkey(full_name)').eq('client_id', currentUser.id).eq('status', 'pending').order('created_at', { ascending: false }).then(function(pr) {
            if (pr.data && pr.data.length > 0) {
                var offersHtml = '<div class="pending-offers"><div class="pending-offers-title">💸 ' + t('pending_offers') + ' (' + pr.data.length + ')</div>';
                pr.data.forEach(function(o) {
                    var providerName = o.profiles ? o.profiles.full_name : 'المزود';
                    var timeLeft = Math.max(0, Math.floor((new Date(o.expires_at) - Date.now()) / 3600000));
                    offersHtml += '<div class="offer-card"><div style="font-size:12px; color:#92400e;">' + escHtml(providerName) + '</div><div class="offer-amount">' + o.amount + ' ' + t('currency') + '</div>' + (o.note ? '<div style="font-size:12px; color:#78350f;">' + escHtml(o.note) + '</div>' : '') + '<div class="offer-time-left">⏳ ينتهي خلال ' + timeLeft + ' ساعة</div></div>';
                });
                offersHtml += '</div>';
                c += offersHtml;
            }
            renderOrdersList(c);
        });
    } else {
        renderOrdersList(c);
    }
}

function renderOrdersList(prefixHtml) {
    var c = prefixHtml || '';
    if (userProfile.role === 'provider') {
        _supabase.from('services').select('id').eq('provider_id', currentUser.id).then(function(ms) {
            var ids = [];
            if (ms.data) for (var i = 0; i < ms.data.length; i++) ids.push(ms.data[i].id);
            if (!ids.length) {
                document.getElementById('page-orders').innerHTML = c + '<div class="card"><p style="text-align:center;">' + t('no_orders') + '</p></div>';
                return;
            }
            _supabase.from('orders').select('*, services(title)').in('service_id', ids).then(function(os) {
                if (os.data) for (var j = 0; j < os.data.length; j++) {
                    var o = os.data[j];
                    c += '<div class="card" style="padding:15px; margin-bottom:10px;"><strong>' + escHtml(o.services ? o.services.title : '') + '</strong><p style="color:var(--accent); font-weight:bold;">' + escHtml(o.total_amount) + ' ' + t('currency') + '</p></div>';
                }
                document.getElementById('page-orders').innerHTML = c || '<div class="card"><p style="text-align:center;">' + t('no_orders') + '</p></div>';
            });
        });
    } else {
        _supabase.from('orders').select('*, services(title)').eq('client_id', currentUser.id).order('created_at', { ascending: false }).then(function(os) {
            if (os.data) for (var k = 0; k < os.data.length; k++) {
                var o = os.data[k];
                c += '<div class="card" style="padding:15px; margin-bottom:10px;"><strong>' + escHtml(o.services ? o.services.title : '') + '</strong><p style="color:var(--accent); font-weight:bold;">' + escHtml(o.total_amount) + ' ' + t('currency') + '</p></div>';
            }
            document.getElementById('page-orders').innerHTML = c || '<div class="card"><p style="text-align:center;">' + t('no_orders') + '</p></div>';
        });
    }
}


// ============================================================
// app.js — الجزء 9أ من 11: المحادثة (الهيكل الأساسي)
// ============================================================

var currentChatUserId = null;
var currentChatUserName = null;
var currentChatPermission = null;
var chatInterval = null;
var replyToMessage = null;
var chatPaymentChannel = null;
var chatPaymentChannel = null;

function openChat(userId, userName, permission) {
    currentChatUserId = userId;
    currentChatUserName = userName;
    currentChatPermission = permission;

    // ✅ إعادة تعيين علامة الرسم عند تغيير المحادثة
    var chatBox = document.getElementById('chat-messages');
    if (chatBox) delete chatBox.dataset.rendered;

    if (!permission) {
        _supabase.from('chat_permissions').select('*')
            .or('and(client_id.eq.' + currentUser.id + ',provider_id.eq.' + userId + '),and(client_id.eq.' + userId + ',provider_id.eq.' + currentUser.id + ')')
            .maybeSingle().then(function(r) {
                currentChatPermission = r.data;
                renderChatInterface();
            });
    } else {
        renderChatInterface();
    }

    // ✅ الاستماع لتحديثات الدفع لكي تتغير الحالة فوراً للمزود بدون تحديث الصفحة
    if (chatPaymentChannel) _supabase.removeChannel(chatPaymentChannel);
    chatPaymentChannel = _supabase.channel('chat-payments-' + Date.now())
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'payment_requests' }, function(payload) {
            var reqId = payload.new.id;
            if (!window._prCache) window._prCache = {};
            window._prCache[reqId] = { status: payload.new.status, method: payload.new.payment_method };
            
            var isProv = (payload.new.provider_id === currentUser.id);
            updateBubbleUI(reqId, payload.new.status, payload.new.payment_method, isProv);
        })
        .subscribe();
}

function renderChatInterface() {
    var isExpired = currentChatPermission && currentChatPermission.expires_at && new Date(currentChatPermission.expires_at) < new Date();
    var expiresAt = currentChatPermission ? currentChatPermission.expires_at : null;
    var isProvider = userProfile && userProfile.role === 'provider';

    var chatHtml = '<div class="chat-fullscreen" id="chat-fullscreen">' +
        '<div class="chat-header">' +
            '<button class="chat-back" onclick="closeChat()"><i class="fa-solid fa-arrow-right"></i></button>' +
            (isProvider && !isExpired ? '<button id="chat-payment-btn" class="chat-back" onclick="openSendPaymentRequestModal()" style="background:rgba(243,146,0,0.55);" title="إرسال عرض سعر"><i class="fa-solid fa-money-bill-wave"></i></button>' : '') +
            '<div class="chat-info">' +
                '<div class="chat-name">' + escHtml(currentChatUserName) + '</div>' +
                '<div class="chat-status" id="chat-status">' + (isExpired ? '⏰ ' + t('chat_expired') : '🟢 نشطة') + '</div>' +
            '</div>' +
            (expiresAt && !isExpired ? '<div class="chat-timer" id="chat-timer-top" data-chat-timer="' + expiresAt + '">⏳</div>' : '') +
        '</div>' +
        (isExpired ? '<div class="chat-expired-banner">⏰ ' + t('chat_expired') + ' <button onclick="extendChatFromChat()" style="background:white; color:#e67e22; border:none; padding:6px 15px; border-radius:20px; font-weight:bold; margin-right:10px; cursor:pointer;">🔄 ' + t('extend_chat') + '</button></div>' : '') +
        '<div class="chat-messages" id="chat-messages"><p style="text-align:center; color:#999; font-size:12px;">' + t('loading') + '</p></div>' +
        '<div class="chat-typing" id="chat-typing"></div>' +
        (isExpired ? '' :
        '<div class="chat-input-bar" id="chat-input-bar">' +
            '<button class="chat-input-btn" onclick="toggleEmojiPicker()" style="background:var(--accent);"><i class="fa-solid fa-face-smile"></i></button>' +
            '<input type="file" id="chat-image-input" accept="image/*" style="display:none;" onchange="handleImageUpload(this)">' +
            '<button class="chat-input-btn" onclick="document.getElementById(\'chat-image-input\').click()" style="background:#3498db;"><i class="fa-solid fa-image"></i></button>' +
            '<input type="text" id="chat-input" placeholder="' + t('type_message') + '" onkeypress="if(event.key===\'Enter\')sendChatMessage()">' +
            '<button class="chat-input-btn" id="chat-record-btn" onclick="toggleVoiceRecording()" style="background:#e74c3c;"><i class="fa-solid fa-microphone"></i></button>' +
            '<button class="chat-input-btn" onclick="sendChatMessage()"><i class="fa-solid fa-paper-plane"></i></button>' +
        '</div>') +
        '<div id="emoji-picker-container" style="position:relative; display:none;"><div class="chat-emoji-picker" id="emoji-picker"></div></div>' +
        '<div id="chat-recording-indicator" class="chat-recording-indicator hidden"><i class="fa-solid fa-circle"></i> ' + t('recording') + ' <span id="rec-time">00:00</span></div>' +
        '<input type="file" id="chat-pdf-input" accept="application/pdf" style="display:none;" onchange="handlePDFUpload(this)">' +
    '</div>';

    var existing = document.getElementById('chat-fullscreen');
    if (existing) existing.remove();

    var div = document.createElement('div');
    div.innerHTML = chatHtml;
    document.body.appendChild(div.firstChild);

    loadChatMessages();
    if (chatInterval) clearInterval(chatInterval);
    chatInterval = setInterval(loadChatMessages, 3000);
    startLiveTimers();

    setTimeout(function() {
        var timer = document.getElementById('chat-timer-top');
        if (timer && expiresAt) {
            var left = new Date(expiresAt).getTime() - Date.now();
            if (left > 0) {
                var days = Math.floor(left / 86400000);
                var hours = Math.floor((left % 86400000) / 3600000);
                if (days > 0) timer.innerText = '⏳ ' + days + 'ي';
                else timer.innerText = '⏳ ' + hours + 'س';
                if (left < 86400000) timer.classList.add('warning');
                if (left < 3600000) timer.classList.add('danger');
            }
        }
    }, 500);
}

function closeChat() {
    if (chatInterval) { clearInterval(chatInterval); chatInterval = null; }
    if (chatPaymentChannel) { _supabase.removeChannel(chatPaymentChannel); chatPaymentChannel = null; }
    
    var el = document.getElementById('chat-fullscreen');
    if (el) el.remove();
    currentChatUserId = null;
    currentChatUserName = null;
    currentChatPermission = null;
    replyToMessage = null;
    var pageMessages = document.getElementById('page-messages');
    if (pageMessages && !pageMessages.classList.contains('hidden')) renderMessages();
}

function loadChatMessages() {
    if (!currentChatUserId) return;
    _supabase.from('messages').select('*')
        .or('and(sender_id.eq.' + currentUser.id + ',receiver_id.eq.' + currentChatUserId + '),and(sender_id.eq.' + currentChatUserId + ',receiver_id.eq.' + currentUser.id + ')')
        .order('created_at', { ascending: true })
        .then(function(res) {
            var box = document.getElementById('chat-messages');
            if (!box) return;
            var messages = (res.data || []).filter(function(m) { return !m.is_deleted; });

            // ✅ نجمع معرفات طلبات الدفع
            var reqIds = [];
            messages.forEach(function(m) {
                if (m.message_type === 'payment_request') {
                    try {
                        var data = JSON.parse(m.message);
                        if (data.request_id) reqIds.push(data.request_id);
                    } catch(e) {}
                }
            });

            // ✅ نجلب الحالة الحقيقية قبل الرسم
            if (reqIds.length > 0) {
                _supabase.from('payment_requests').select('id, status, payment_method').in('id', reqIds).then(function(prRes) {
                    var prMap = {};
                    if (prRes.data) prRes.data.forEach(function(pr) { prMap[pr.id] = pr; });
                    messages.forEach(function(m) {
                        if (m.message_type === 'payment_request') {
                            try {
                                var data = JSON.parse(m.message);
                                if (data.request_id && prMap[data.request_id]) {
                                    m.live_status = prMap[data.request_id].status;
                                    m.live_method = prMap[data.request_id].payment_method;
                                }
                            } catch(e) {}
                        }
                    });
                    renderChatMessagesHTML(messages, box);
                }).catch(function() {
                    renderChatMessagesHTML(messages, box);
                });
            } else {
                renderChatMessagesHTML(messages, box);
            }
        });
}

function renderChatMessagesHTML(messages, box) {
    var html = '';
    var lastDate = null;
    
    // ✅ نسجّل حالة التمرير قبل إعادة البناء
    var wasNearBottom = (box.scrollHeight - box.scrollTop - box.clientHeight) < 150;
    var prevScrollTop = box.scrollTop;
    var isFirstRender = !box.dataset.rendered;
    
    var unreadIds = messages.filter(function(m) { return m.sender_id === currentChatUserId && !m.read_at; }).map(function(m) { return m.id; });
    if (unreadIds.length > 0) {
        _supabase.from('messages').update({ read_at: new Date().toISOString() }).in('id', unreadIds).then(function() {});
    }

    messages.forEach(function(m) {
        var msgDate = new Date(m.created_at).toLocaleDateString('ar-EG');
        if (msgDate !== lastDate) {
            html += '<div style="text-align:center; margin:15px 0;"><span class="chat-date-divider">' + msgDate + '</span></div>';
            lastDate = msgDate;
        }
        html += renderChatBubble(m, messages);
    });

    box.innerHTML = html || '<p style="text-align:center; color:#999; font-size:12px;">لا توجد رسائل سابقة.</p>';
    
    // ✅ التمرير الذكي
    if (isFirstRender) {
        box.scrollTop = box.scrollHeight;   // أول فتح — للأسفل
        box.dataset.rendered = '1';
    } else if (wasNearBottom) {
        box.scrollTop = box.scrollHeight;   // رسالة جديدة + أنت في الأسفل → الحَق
    } else {
        box.scrollTop = prevScrollTop;      // تقرأ رسائل قديمة → ابقَ مكانك
    }
}

function renderChatBubble(m, allMessages) {
    var isMe = m.sender_id === currentUser.id;
    var reply = null;
    if (m.reply_to_id) {
        reply = allMessages.find(function(x) { return x.id === m.reply_to_id; });
    }
    var time = new Date(m.created_at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    var readMarks = '';
    if (isMe) {
        readMarks = m.read_at
            ? '<span class="read-marks blue">✓✓</span>'
            : '<span class="read-marks gray">✓✓</span>';
    }

    var content = '';
    
    if (m.message_type === 'image' && m.media_url) {
        content = '<img src="' + escHtml(m.media_url) + '" class="chat-image" onclick="window.open(this.src)" alt="">' + (m.message ? '<div style="margin-top:6px;">' + escHtml(m.message) + '</div>' : '');
    } else if (m.message_type === 'audio' && m.media_url) {
        content = '<audio controls class="chat-audio" src="' + escHtml(m.media_url) + '"></audio>';
    } else if (m.message_type === 'file' && m.media_url) {
        content = '<a href="' + escHtml(m.media_url) + '" target="_blank" style="color:inherit; text-decoration:none; display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-file-pdf" style="font-size:24px;"></i><span style="text-decoration:underline;">' + escHtml(m.message || 'ملف PDF') + '</span></a>';
    } else if (m.message_type === 'payment_request') {
        content = renderPaymentRequestBubble(m);
    
    // --- الإضافة الجديدة: عرض إثبات الدفع (الصورة) ---
    } else if (m.message && m.message.includes('[RECEIPT]')) {
        var parts = m.message.split('[RECEIPT]');
        var text = parts[0].trim();
        var url = parts[1].trim();
        content = '<div>' + escHtml(text) + '</div>' +
                  '<img src="' + url + '" class="chat-image" onclick="window.open(this.src)" alt="إثبات تحويل" style="margin-top:8px;">';
    // ------------------------------------------------
    
    } else {
        content = escHtml(m.message || '');
        if (m.is_edited) content += ' <small style="opacity:0.6; font-size:10px;">(معدّلة)</small>';
    }

    var replyHtml = '';
    if (reply) {
        var replyText = reply.message || ('[' + (reply.message_type || 'message') + ']');
        replyHtml = '<div class="chat-reply-preview"><b>' + (reply.sender_id === currentUser.id ? 'أنت' : escHtml(currentChatUserName)) + ':</b> ' + escHtml(replyText.substring(0, 50)) + '</div>';
    }

    var actionsHtml = isMe
        ? '<div class="chat-bubble-actions"><button onclick="deleteChatMessage(\'' + escJs(m.id) + '\')" title="حذف"><i class="fa-solid fa-trash"></i></button>' + (m.message_type === 'text' || !m.message_type ? '<button onclick="editChatMessage(\'' + escJs(m.id) + '\', \'' + escJs(m.message || '') + '\')" title="تعديل"><i class="fa-solid fa-pen"></i></button>' : '') + '</div>'
        : '';

    return '<div class="chat-bubble-row ' + (isMe ? 'mine' : 'theirs') + '">' +
        actionsHtml +
        '<div class="chat-bubble">' +
            replyHtml +
            content +
            '<div class="chat-bubble-time">' + time + ' ' + readMarks + '</div>' +
        '</div>' +
        (!isMe ? '<div class="chat-bubble-actions"><button onclick="replyToChatMessage(\'' + escJs(m.id) + '\', \'' + escJs((m.message || '').substring(0, 40)) + '\')" title="رد"><i class="fa-solid fa-reply"></i></button></div>' : '') +
    '</div>';
}

function sendChatMessage() {
    var input = document.getElementById('chat-input');
    if (!input) return;
    var msg = input.value.trim();
    if (!msg || !currentChatUserId) return;
    if (currentChatPermission && currentChatPermission.expires_at && new Date(currentChatPermission.expires_at) < new Date()) {
        return Swal.fire('⏰', t('chat_expired'), 'warning');
    }
    input.value = '';
    var payload = {
        sender_id: currentUser.id,
        receiver_id: currentChatUserId,
        message: msg,
        message_type: 'text'
    };
    if (replyToMessage) {
        payload.reply_to_id = replyToMessage.id;
        replyToMessage = null;
        var bar = document.getElementById('chat-reply-bar');
        if (bar) bar.remove();
    }
    _supabase.from('messages').insert([payload]).then(function(res) {
        if (res.error) {
            Swal.fire({ toast: true, position: 'top-end', icon: 'error', title: 'فشل الإرسال: ' + res.error.message, showConfirmButton: false, timer: 3000 });
        } else {
            loadChatMessages();
        }
    }).catch(handleError);
}

function replyToChatMessage(msgId, text) {
    replyToMessage = { id: msgId };
    var existing = document.getElementById('chat-reply-bar');
    if (existing) existing.remove();
    var bar = document.createElement('div');
    bar.id = 'chat-reply-bar';
    bar.style.cssText = 'background:var(--card-bg); border-top:2px solid var(--primary); padding:8px 12px; font-size:12px; display:flex; justify-content:space-between; align-items:center;';
    bar.innerHTML = '<div style="border-right:3px solid var(--primary); padding-right:8px;"><b>رد على:</b> ' + escHtml(text) + '</div><button onclick="cancelReply()" style="background:none; border:none; color:#e74c3c; font-size:16px; cursor:pointer;"><i class="fa-solid fa-times"></i></button>';
    var inputBar = document.getElementById('chat-input-bar');
    if (inputBar) inputBar.parentNode.insertBefore(bar, inputBar);
    var input = document.getElementById('chat-input');
    if (input) input.focus();
}

function cancelReply() {
    replyToMessage = null;
    var bar = document.getElementById('chat-reply-bar');
    if (bar) bar.remove();
}

function deleteChatMessage(msgId) {
    Swal.fire({
        title: 'حذف الرسالة؟',
        text: 'سيتم حذفها عند الطرفين.',
        icon: 'warning', showCancelButton: true,
        confirmButtonText: 'نعم، احذف', cancelButtonText: t('cancel')
    }).then(function(r) {
        if (!r.isConfirmed) return;
        _supabase.from('messages').update({ is_deleted: true }).eq('id', msgId).then(function() {
            loadChatMessages();
        }).catch(handleError);
    });
}

function editChatMessage(msgId, currentText) {
    Swal.fire({
        title: 'تعديل الرسالة',
        input: 'text',
        inputValue: currentText,
        showCancelButton: true,
        confirmButtonText: 'حفظ',
        cancelButtonText: t('cancel')
    }).then(function(r) {
        if (!r.isConfirmed || !r.value) return;
        _supabase.from('messages').update({ message: r.value, is_edited: true }).eq('id', msgId).then(function() {
            loadChatMessages();
        }).catch(handleError);
    });
}


// ============================================================
// app.js — الجزء 9ب من 11: وسائط المحادثة
// ============================================================

// ✅ منتقي الإيموجي
var chatEmojis = ['😀','😁','😂','🤣','😊','😍','😘','😎','🤔','😅','😢','😭','😡','👍','👎','🙏','👏','💪','❤️','💔','🔥','⭐','✅','❌','🎉','🎁','💰','💸','📱','📞','📧','📷','🎤','🎵','⏰','⏳','🔔','??','📍','🚀'];
function toggleEmojiPicker() {
    var container = document.getElementById('emoji-picker-container');
    var picker = document.getElementById('emoji-picker');
    if (!container || !picker) return;
    if (container.style.display === 'none') {
        if (!picker.innerHTML) {
            chatEmojis.forEach(function(e) {
                picker.innerHTML += '<span onclick="insertEmoji(\'' + e + '\')">' + e + '</span>';
            });
        }
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
    }
}
function insertEmoji(e) {
    var input = document.getElementById('chat-input');
    if (input) { input.value += e; input.focus(); }
    var container = document.getElementById('emoji-picker-container');
    if (container) container.style.display = 'none';
}

// ✅ رفع الصور
function handleImageUpload(input) {
    var file = input.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
        return Swal.fire('تنبيه', 'حجم الصورة يجب أن يكون أقل من 5 ميجا', 'warning');
    }
    if (!file.type.startsWith('image/')) {
        return Swal.fire('تنبيه', 'الملف ليس صورة', 'warning');
    }
    if (currentChatPermission && currentChatPermission.expires_at && new Date(currentChatPermission.expires_at) < new Date()) {
        return Swal.fire('⏰', t('chat_expired'), 'warning');
    }
    Swal.fire({ title: t('uploading'), didOpen: function() { Swal.showLoading(); } });
    var fileName = 'chat_' + currentUser.id + '_' + Date.now() + '.' + file.name.split('.').pop();
    _supabase.storage.from('chat-media').upload(fileName, file).then(function(upRes) {
        if (upRes.error) { return Swal.fire('خطأ', upRes.error.message, 'error'); }
        var url = _supabase.storage.from('chat-media').getPublicUrl(fileName).data.publicUrl;
        _supabase.from('messages').insert([{
            sender_id: currentUser.id,
            receiver_id: currentChatUserId,
            message: '',
            message_type: 'image',
            media_url: url,
            media_size: file.size,
            media_mime: file.type
        }]).then(function() {
            Swal.close();
            input.value = '';
            loadChatMessages();
        });
    }).catch(handleError);
}

// ✅ رفع PDF
function handlePDFUpload(input) {
    var file = input.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
        return Swal.fire('تنبيه', 'حجم الملف يجب أن يكون أقل من 5 ميجا', 'warning');
    }
    if (file.type !== 'application/pdf') {
        return Swal.fire('تنبيه', 'الملف يجب أن يكون PDF', 'warning');
    }
    if (currentChatPermission && currentChatPermission.expires_at && new Date(currentChatPermission.expires_at) < new Date()) {
        return Swal.fire('⏰', t('chat_expired'), 'warning');
    }
    Swal.fire({ title: t('uploading'), didOpen: function() { Swal.showLoading(); } });
    var fileName = 'chat_' + currentUser.id + '_' + Date.now() + '.pdf';
    _supabase.storage.from('chat-media').upload(fileName, file).then(function(upRes) {
        if (upRes.error) { return Swal.fire('خطأ', upRes.error.message, 'error'); }
        var url = _supabase.storage.from('chat-media').getPublicUrl(fileName).data.publicUrl;
        _supabase.from('messages').insert([{
            sender_id: currentUser.id,
            receiver_id: currentChatUserId,
            message: file.name,
            message_type: 'file',
            media_url: url,
            media_size: file.size,
            media_mime: file.type
        }]).then(function() {
            Swal.close();
            input.value = '';
            loadChatMessages();
        });
    }).catch(handleError);
}

// ✅ تسجيل الصوت
var mediaRecorder = null;
var audioChunks = [];
var recordingStartTime = null;
var recordingTimerInterval = null;
var isRecording = false;

function toggleVoiceRecording() {
    if (!isRecording) { startVoiceRecording(); }
    else { stopVoiceRecording(); }
}

function startVoiceRecording() {
    if (currentChatPermission && currentChatPermission.expires_at && new Date(currentChatPermission.expires_at) < new Date()) {
        return Swal.fire('⏰', t('chat_expired'), 'warning');
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return Swal.fire('خطأ', 'المتصفح لا يدعم تسجيل الصوت', 'error');
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function(stream) {
        audioChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = function(e) { if (e.data.size > 0) audioChunks.push(e.data); };
        mediaRecorder.onstop = function() {
            stream.getTracks().forEach(function(t) { t.stop(); });
            var blob = new Blob(audioChunks, { type: 'audio/webm' });
            if (blob.size > 2 * 1024 * 1024) {
                Swal.fire('تنبيه', 'حجم التسجيل يجب أن يكون أقل من 2 ميجا', 'warning');
                resetRecordingUI();
                return;
            }
            uploadAudioBlob(blob);
        };
        mediaRecorder.start();
        isRecording = true;
        recordingStartTime = Date.now();
        var btn = document.getElementById('chat-record-btn');
        if (btn) btn.classList.add('recording');
        var ind = document.getElementById('chat-recording-indicator');
        if (ind) ind.classList.remove('hidden');
        recordingTimerInterval = setInterval(function() {
            var sec = Math.floor((Date.now() - recordingStartTime) / 1000);
            var el = document.getElementById('rec-time');
            if (el) el.innerText = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
            if (sec >= 120) { stopVoiceRecording(); }
        }, 1000);
    }).catch(function(err) {
        Swal.fire('خطأ', 'تعذر الوصول إلى الميكروفون: ' + err.message, 'error');
    });
}

function stopVoiceRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
    }
    isRecording = false;
    if (recordingTimerInterval) { clearInterval(recordingTimerInterval); recordingTimerInterval = null; }
    resetRecordingUI();
}

function resetRecordingUI() {
    var btn = document.getElementById('chat-record-btn');
    if (btn) btn.classList.remove('recording');
    var ind = document.getElementById('chat-recording-indicator');
    if (ind) ind.classList.add('hidden');
    var el = document.getElementById('rec-time');
    if (el) el.innerText = '00:00';
}

function uploadAudioBlob(blob) {
    Swal.fire({ title: t('uploading'), didOpen: function() { Swal.showLoading(); } });
    var fileName = 'chat_' + currentUser.id + '_' + Date.now() + '.webm';
    _supabase.storage.from('chat-media').upload(fileName, blob, { contentType: 'audio/webm' }).then(function(upRes) {
        if (upRes.error) { return Swal.fire('خطأ', upRes.error.message, 'error'); }
        var url = _supabase.storage.from('chat-media').getPublicUrl(fileName).data.publicUrl;
        _supabase.from('messages').insert([{
            sender_id: currentUser.id,
            receiver_id: currentChatUserId,
            message: '',
            message_type: 'audio',
            media_url: url,
            media_size: blob.size,
            media_mime: 'audio/webm'
        }]).then(function() {
            Swal.close();
            loadChatMessages();
        });
    }).catch(handleError);
}

// ✅ تمديد المحادثة من داخل الشات
function extendChatFromChat() {
    if (!currentChatUserId) return;
    var price = (platformSettings.chat_price !== undefined && platformSettings.chat_price !== null) ? Number(platformSettings.chat_price) : 10;
    
    // قراءة المدة من إعدادات المنصة، وإذا لم توجد نضع 10 كافتراضي
    var days = (platformSettings.chat_duration_days !== undefined && platformSettings.chat_duration_days !== null) ? Number(platformSettings.chat_duration_days) : 10;

    Swal.fire({
        title: '🔄 تمديد المحادثة',
        text: 'تمديد لمدة ' + days + ' أيام مقابل ' + price + ' د.ل',
        icon: 'question', showCancelButton: true,
        confirmButtonText: 'تمديد ' + days + ' أيام (' + price + ' د.ل)', 
        cancelButtonText: t('cancel')
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري الدفع...', didOpen: function() { Swal.showLoading(); } });
        _supabase.rpc('extend_chat_permission', { p_provider_id: currentChatUserId, p_amount: price }).then(function(res) {
            if (res.error || !res.data || !res.data.success) {
                return Swal.fire('خطأ', res.error ? res.error.message : (res.data ? res.data.message : 'فشل'), 'error');
            }
            Swal.fire('✅ تم', 'تم تمديد المحادثة ' + days + ' أيام', 'success');
            closeChat();
            setTimeout(function() { initiateChat(currentChatUserId, currentChatUserName); }, 500);
        });
    });
}

// ✅ عرض السعر داخل المحادثة
function renderPaymentRequestBubble(m) {
    var data = {};
    try { data = JSON.parse(m.message || '{}'); } catch(e) { data = {}; }
    
    var amount = data.amount || 0;
    var type = data.type || 'full';
    var note = data.note || '';
    var requestId = data.request_id || '';

    var isProvider = (m.sender_id === currentUser.id);
    
    var liveStatus = m.live_status || data.status || 'pending';
    var liveMethod = m.live_method || data.payment_method || '';
    
    // ✅ completed لها الأولوية القصوى
    if (data.released === true || data.released_at || liveStatus === 'released') {
        liveStatus = 'completed';
    }
    
    return '<div class="payment-request-bubble" data-request-id="' + escHtml(requestId) + '">' +
        '<div class="pr-title">💸 ' + t('request_payment_title') + '</div>' +
        '<div class="pr-amount">' + amount + ' ' + t('currency') + '</div>' +
        '<div class="pr-type">' + (type === 'deposit' ? t('deposit_payment') : t('full_payment')) + '</div>' +
        (note ? '<div class="pr-note">' + escHtml(note) + '</div>' : '') +
        '<div class="pr-status-container" style="margin-top:8px;">' + getBadgeHtml(liveStatus, liveMethod, isProvider) + '</div>' +
        '<div class="pr-actions-container">' + getActionsHtml(liveStatus, liveMethod, isProvider, requestId) + '</div>' +
        '</div>';
}

// ✅ دوال مساعدة لبناء الحالة والأزرار (لا تحتاج لتعديلها)
function getBadgeHtml(status, method, isProvider) {
    if (status === 'released') status = 'completed';
    
    if (status === 'pending') {
        return '<span class="pr-status-badge" style="background:#f39c12; padding:4px 10px; border-radius:10px; font-size:11px;">⏳ ينتظر الدفع</span>';
    }
    if (status === 'paid') {
        if (method === 'phone_transfer') {
            // تحويل هاتفي: توثيق فقط — يظهر للطرفين
            return '<span class="pr-status-badge" style="background:#27ae60; padding:4px 10px; border-radius:10px; font-size:11px;">✅ تم الدفع</span>';
        }
        // محفظة: يختلف العرض حسب الطرف
        if (isProvider) {
            return '<span class="pr-status-badge" style="background:#f39c12; padding:4px 10px; border-radius:10px; font-size:11px;">🔒 محجوز لدى الإدارة</span>';
        }
        return '<span class="pr-status-badge" style="background:#f39c12; padding:4px 10px; border-radius:10px; font-size:11px;">⏳ ينتظر الدفع</span>';
    }
    if (status === 'completed') {
        return '<span class="pr-status-badge" style="background:#27ae60; padding:4px 10px; border-radius:10px; font-size:11px;">✅ تم تحرير المبلغ للمزود</span>';
    }
    if (status === 'rejected') {
        return '<span class="pr-status-badge" style="background:#e74c3c; padding:4px 10px; border-radius:10px; font-size:11px;">❌ مرفوض</span>';
    }
    return '';
}

function getActionsHtml(status, method, isProvider, requestId) {
    if (isProvider) return '';
    if (status === 'pending') {
        return '<div class="pr-actions">' +
            '<button class="accept" onclick="payPaymentRequest(\'' + escJs(requestId) + '\')">💳 ' + t('pay_now') + '</button>' +
            '<button class="reject" onclick="rejectPaymentRequest(\'' + escJs(requestId) + '\')">' + t('reject_offer') + '</button>' +
            '</div>';
    } else if (status === 'paid' && method !== 'phone_transfer') {
        return '<div class="pr-actions" style="margin-top:10px;">' +
            '<button class="accept" style="background:#27ae60;" onclick="releaseFunds(\'' + escJs(requestId) + '\')">🔓 موافق، حرر المبلغ للمزود</button>' +
            '</div>';
    }
    return '';
}

function updateBubbleUI(requestId, status, method, isProvider) {
    if (status === 'released') status = 'completed';
    var bubble = document.querySelector('.payment-request-bubble[data-request-id="' + requestId + '"]');
    if (!bubble) return;
    var statusContainer = bubble.querySelector('.pr-status-container');
    if (statusContainer) statusContainer.innerHTML = getBadgeHtml(status, method, isProvider);
    var actionsContainer = bubble.querySelector('.pr-actions-container');
    if (actionsContainer) actionsContainer.innerHTML = getActionsHtml(status, method, isProvider, requestId);
}

// ✅ دفع عرض السعر
function payPaymentRequest(requestId) {
    if (!requestId) return;
    Swal.fire({
        title: '💳 اختر طريقة الدفع',
        html: '<p style="margin-bottom:15px; font-size:13px;">كيف تريد الدفع؟</p>',
        showCancelButton: true,
        confirmButtonText: 'من المحفظة',
        cancelButtonText: 'تحويل بالهاتف',
        showDenyButton: true,
        denyButtonText: 'إلغاء',
        denyButtonColor: '#95a5a6'
    }).then(function(r) {
        if (r.isConfirmed) { payFromWallet(requestId); }
        else if (r.dismiss === Swal.DismissReason.cancel) { payViaPhone(requestId); }
    });
}

function payFromWallet(requestId) {
    Swal.fire({ title: 'جاري الدفع...', didOpen: function() { Swal.showLoading(); } });
    _supabase.rpc('accept_payment_request', { p_request_id: requestId }).then(function(res) {
        if (res.error || !res.data || !res.data.success) {
            var msg = res.error ? res.error.message : (res.data ? res.data.message : 'فشل');
            if (res.data && res.data.message === 'insufficient_balance') msg = 'الرصيد غير كافٍ. اشحن محفظتك أولاً.';
            return Swal.fire('خطأ', msg, 'error');
        }
        
        // ✅ 1. تحديث فوري للفقاعة
        if (!window._prCache) window._prCache = {};
        window._prCache[requestId] = { status: 'paid', method: 'wallet' };
        if (typeof updateBubbleUI === 'function') {
            updateBubbleUI(requestId, 'paid', 'wallet', false);
        }
        
        // ✅ 2. جلب المبلغ + المزود لإرسال رسالة الإثبات
        _supabase.from('payment_requests').select('amount, provider_id').eq('id', requestId).maybeSingle().then(function(pr) {
            var amount = (pr.data && pr.data.amount) ? pr.data.amount : 0;
            var providerId = (pr.data && pr.data.provider_id) ? pr.data.provider_id : currentChatUserId;
            
            var textMsg = "💳 تم دفع مبلغ " + amount + " " + t('currency') + " من المحفظة.\n" +
                          "المبلغ محجوز لدى الإدارة حتى تأكيد إتمام الخدمة.";
            
            _supabase.from('messages').insert([{
                sender_id: currentUser.id,
                receiver_id: providerId,
                message: textMsg,
                message_type: 'text'
            }]).then(function() {
                Swal.fire('✅ تم الدفع', 'تم الدفع بنجاح', 'success');
                if (typeof loadChatMessages === 'function') loadChatMessages();
            });
        });
    }).catch(handleError);
}

function payViaPhone(requestId) {
    _supabase.from('payment_requests').select('*').eq('id', requestId).maybeSingle().then(function(r) {
        if (!r.data) return Swal.fire('خطأ', 'الطلب غير موجود', 'error');
        
        var providerId = r.data.provider_id;
        var amount = r.data.amount;

        _supabase.from('profiles').select('full_name, phone').eq('id', providerId).maybeSingle().then(function(pRes) {
            if (!pRes.data) return Swal.fire('خطأ', 'تعذر جلب بيانات المزود', 'error');
            
            var providerName = pRes.data.full_name;
            var providerPhone = pRes.data.phone;

            Swal.fire({
                title: '💸 تحويل بالهاتف',
                html: '<div style="text-align:right; line-height:1.9; font-size:14px;">' +
                    '<p>حوّل المبلغ إلى:</p>' +
                    '<div style="background:#e8f5e9; padding:12px; border-radius:10px; margin:10px 0;">' +
                    '<div><b>👤 الاسم:</b> ' + escHtml(providerName) + '</div>' +
                    '<div><b>📱 الهاتف:</b> <span dir="ltr" style="font-family:monospace; font-weight:bold;">' + escHtml(providerPhone) + '</span></div>' +
                    '<div><b>💰 المبلغ:</b> ' + amount + ' ' + t('currency') + '</div>' +
                    '</div>' +
                    '<p>بعد التحويل، ارفع صورة إشعار التحويل:</p>' +
                    '<input type="file" id="phone-receipt" accept="image/*" class="swal2-file" style="font-size:13px;">' +
                    '</div>',
                confirmButtonText: '✅ تم التحويل',
                cancelButtonText: t('cancel'),
                showCancelButton: true,
                preConfirm: function() {
                    var file = document.getElementById('phone-receipt').files[0];
                    if (!file) { Swal.showValidationMessage('ارفع صورة إشعار التحويل'); return false; }
                    return file;
                }
            }).then(function(res) {
                if (!res.isConfirmed) return;
                var file = res.value;
                Swal.fire({ title: t('uploading'), didOpen: function() { Swal.showLoading(); } });
                var fileName = 'receipt_' + currentUser.id + '_' + Date.now() + '.' + file.name.split('.').pop();
                
                _supabase.storage.from('payment-receipts').upload(fileName, file).then(function(up) {
                    if (up.error) return Swal.fire('خطأ', up.error.message, 'error');
                    var url = _supabase.storage.from('payment-receipts').getPublicUrl(fileName).data.publicUrl;
                    
                    _supabase.from('payment_requests').update({ 
                        status: 'paid', 
                        payment_method: 'phone_transfer', 
                        receipt_url: url 
                    }).eq('id', requestId).then(function(res2) {
                        if (res2.error) return Swal.fire('خطأ', res2.error.message, 'error');
                        
                        // ✅ 1. حفظ الحالة في الذاكرة المؤقتة لتثبيتها
                        if (!window._prCache) window._prCache = {};
                        window._prCache[requestId] = { status: 'paid', method: 'phone_transfer' };
                        
                        // ✅ 2. تحديث الفقاعة فوراً بدون وميض
                        updateBubbleUI(requestId, 'paid', 'phone_transfer', false);

                        var chatMsg = 'إثبات تحويل مبلغ ' + amount + ' د.ل (الدفع عبر الهاتف):\n[RECEIPT]' + url;
                        _supabase.from('messages').insert([{ 
                            sender_id: currentUser.id, 
                            receiver_id: providerId, 
                            message: chatMsg 
                        }]).then(function() {
                            Swal.fire('✅ تم', 'تم توثيق الدفع بنجاح.', 'success');
                            
                            if (typeof loadPaymentRequests === 'function') loadPaymentRequests();
                            if (typeof renderOrders === 'function') renderOrders();
                            if (typeof loadChatMessages === 'function') loadChatMessages(); 
                        });
                    });
                }).catch(handleError);
            });
        });
    }).catch(handleError);
}

function rejectPaymentRequest(requestId) {
    Swal.fire({
        title: t('reject_offer'),
        input: 'text',
        inputPlaceholder: 'سبب الرفض (اختياري)',
        showCancelButton: true,
        confirmButtonText: 'رفض',
        cancelButtonText: t('cancel'),
        confirmButtonColor: '#e74c3c'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري...', didOpen: function() { Swal.showLoading(); } });
        _supabase.rpc('reject_payment_request', { p_request_id: requestId, p_reason: r.value || null }).then(function(res) {
            if (res.error || !res.data || !res.data.success) {
                return Swal.fire('خطأ', res.error ? res.error.message : 'فشل', 'error');
            }
            Swal.fire('تم', 'تم رفض العرض', 'success');
            loadChatMessages();
        });
    });
}

// ✅ إرسال عرض سعر (من المزود)
function openSendPaymentRequestModal() {
    if (!currentChatUserId) return;
    Swal.fire({
        title: '💸 ' + t('request_payment_title'),
        html: '<input id="pr-amount" class="swal2-input" type="number" placeholder="المبلغ (د.ل)">' +
              '<select id="pr-type" class="swal2-input">' +
                '<option value="full">' + t('full_payment') + '</option>' +
                '<option value="deposit">' + t('deposit_payment') + '</option>' +
              '</select>' +
              '<textarea id="pr-note" class="swal2-textarea" placeholder="ملاحظة (اختياري)"></textarea>',
        confirmButtonText: 'إرسال',
        cancelButtonText: t('cancel'),
        showCancelButton: true,
        preConfirm: function() {
            var amt = parseFloat(document.getElementById('pr-amount').value);
            if (!amt || amt <= 0) { Swal.showValidationMessage('أدخل مبلغاً صحيحاً'); return false; }
            return {
                amount: amt,
                type: document.getElementById('pr-type').value,
                note: document.getElementById('pr-note').value.trim() || null
            };
        }
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري الإرسال...', didOpen: function() { Swal.showLoading(); } });
        _supabase.rpc('create_payment_request', {
            p_client_id: currentChatUserId,
            p_amount: r.value.amount,
            p_payment_type: r.value.type,
            p_note: r.value.note,
            p_service_id: null
        }).then(function(res) {
            if (res.error || !res.data || !res.data.success) {
                return Swal.fire('خطأ', res.error ? res.error.message : 'فشل', 'error');
            }
            var requestId = res.data.request_id;
            var payload = JSON.stringify({
                amount: r.value.amount,
                type: r.value.type,
                note: r.value.note,
                request_id: requestId,
                status: 'pending'
            });
            _supabase.from('messages').insert([{
                sender_id: currentUser.id,
                receiver_id: currentChatUserId,
                message: payload,
                message_type: 'payment_request'
            }]).then(function() {
                Swal.close();
                loadChatMessages();
            });
        }).catch(handleError);
    });
}


// ============================================================
// app.js — الجزء 10أ من 12: لوحة الإدارة + الأجهزة + العروض
// ============================================================

function renderAdmin() {
    document.getElementById('page-admin').innerHTML = '<div class="card"><p>' + t('loading') + '</p></div>';
    _supabase.from('profiles').select('*', { count: 'exact', head: true }).then(function(ucRes) {
        _supabase.from('wallets').select('balance').then(function(wsRes) {
            var total = 0;
            if (wsRes.data) for (var i = 0; i < wsRes.data.length; i++) total += Number(wsRes.data[i].balance);
            
            _supabase.from('payment_requests').select('amount').eq('status', 'paid').or('is_released.eq.false,is_released.is.null').then(function(escRes) {
                var escrowTotal = 0;
                if (escRes.data) for (var k = 0; k < escRes.data.length; k++) escrowTotal += Number(escRes.data[k].amount);

                _supabase.from('wallets').select('balance').eq('user_id', currentUser.id).maybeSingle().then(function(myWRes) {
                    var myBal = myWRes.data ? Number(myWRes.data.balance).toFixed(2) : '0.00';
                    _supabase.from('services').select('*').eq('status', 'pending').then(function(psRes) {
                        _supabase.from('withdrawals').select('*').in('status', ['pending', 'processing']).then(function(pwRes) {
                            _supabase.from('bank_transfers').select('*').eq('status', 'pending').then(function(ptRes) {
                                _supabase.from('payment_requests').select('*').eq('status', 'pending').then(function(prRes) {
                                    var prCount = prRes.data ? prRes.data.length : 0;
                                    
                                    var c = '<h2 style="color:var(--accent); margin-bottom:15px;"><i class="fa-solid fa-shield-halved"></i> ' + t('admin_title') + '</h2>';
                                    
                                    // المربعات الإحصائية
                                    c += '<div class="grid-2" style="margin-bottom:15px;">';
                                    c += '<div class="stat-box"><h3>' + (ucRes.count || 0) + '</h3><p>' + t('users') + '</p></div>';
                                    c += '<div class="stat-box"><h3>' + total.toFixed(0) + '</h3><p>' + t('total_money') + '</p></div>';
                                    c += '<div class="stat-box" style="background:linear-gradient(135deg,#27ae60,#2ecc71); color:white;"><h3>' + myBal + '</h3><p>محفظتي الشخصية (' + t('currency') + ')</p></div>';
                                    c += '<div class="stat-box" style="background:linear-gradient(135deg,#f39c12,#e67e22); color:white;"><h3>' + escrowTotal.toFixed(2) + '</h3><p>المبالغ المحجوزة (أمانات)</p></div>';
                                    c += '</div>';
                                    
                                    c += '<div class="tabs" style="overflow-x:auto;">';
                                    c += '<div class="tab active" onclick="adminTab(this, \'a-serv\')">' + t('nav_services') + ' (' + (psRes.data ? psRes.data.length : 0) + ')</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-with\')">' + t('withdrawals') + ' (' + (pwRes.data ? pwRes.data.length : 0) + ')</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-trans\')">' + t('transfers') + ' (' + (ptRes.data ? ptRes.data.length : 0) + ')</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-recharge-admin\'); setTimeout(loadAdminRechargePanel, 50);">تعبئة الاشتراكات</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-drivers\');">🚗 السائقون</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-support\');">الدعم الفني</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-qr-payments\');">مدفوعات QR</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-disputes\');">⚠️ النزاعات</div>'; // ✅ تبويب النزاعات
                                    c += '<div class="tab" onclick="adminTab(this, \'a-offers\')">💸 عروض (' + prCount + ')</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-escrow\')">🔒 المبالغ المحجوزة</div>'; 
                                    c += '<div class="tab" onclick="adminTab(this, \'a-devices\')">📱 الأجهزة</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-sessions\')">🖥️ الجلسات</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-cards\')">' + t('cards') + '</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-users\')">مستخدمون</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-ads\')">الإعلانات</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-settings\')">الإعدادات</div>';
                                    c += '<div class="tab" onclick="adminTab(this, \'a-store\')">المتجر</div>';
                                    c += '</div><div id="a-serv">';
                                    
                                    if (psRes.data) for (var j = 0; j < psRes.data.length; j++) {
                                        var s = psRes.data[j];
                                        c += '<div class="card" style="padding:15px; margin-bottom:10px;"><strong>' + escHtml(s.title) + '</strong> - ' + escHtml(s.price) + ' ' + t('currency') + '<div style="display:flex; gap:8px; margin-top:10px;"><button class="btn btn-primary btn-sm" onclick="approveService(\'' + escJs(s.id) + '\')">' + t('approve') + '</button><button class="btn btn-danger btn-sm" onclick="rejectService(\'' + escJs(s.id) + '\')">' + t('reject') + '</button></div></div>';
                                    }
                                    if (!psRes.data || !psRes.data.length) c += '<p style="text-align:center;">' + t('no_services') + '</p>';
                                    c += '</div>';
                                    
                                    c += '<div id="a-with" class="hidden"></div>';
                                    c += '<div id="a-trans" class="hidden">';
                                    if (ptRes.data) for (var m = 0; m < ptRes.data.length; m++) {
                                        var tx = ptRes.data[m];
                                        var d = parseBankDetails(tx.bank_details);
                                        c += '<div class="card" style="padding:15px; margin-bottom:10px; border-right:4px solid var(--primary);"><div style="display:flex; justify-content:space-between; margin-bottom:8px;"><strong>' + t('amount') + ': ' + escHtml(tx.amount) + ' ' + t('currency') + '</strong></div><div style="font-size:13px; line-height:1.9; background:#eef5ff; padding:12px; border-radius:8px; margin-bottom:8px; border:1px solid #bce;"><div><i class="fa-solid fa-user"></i> ' + escHtml(d.full_name) + '</div><div><i class="fa-solid fa-building-columns"></i> ' + escHtml(d.bank_name) + '</div><div><i class="fa-solid fa-hashtag"></i> <span dir="ltr">' + escHtml(d.account_number) + '</span></div></div><a href="' + escHtml(tx.receipt_url || '#') + '" target="_blank" style="color:var(--accent); font-size:13px; display:block; margin:5px 0;"><i class="fa-solid fa-image"></i> ' + t('view_receipt') + '</a><div style="display:flex; gap:8px; margin-top:10px;"><button class="btn btn-primary btn-sm" style="flex:1;" onclick="approveTransfer(\'' + escJs(tx.id) + '\', \'' + escJs(tx.user_id) + '\', ' + Number(tx.amount) + ')">' + t('approve') + '</button><button class="btn btn-danger btn-sm" style="flex:1;" onclick="rejectTransfer(\'' + escJs(tx.id) + '\')">' + t('reject_transfer') + '</button></div></div>';
                                    }
                                    if (!ptRes.data || !ptRes.data.length) c += '<p style="text-align:center;">' + t('no_orders') + '</p>';
                                    c += '</div>';
                                    
                                    c += '<div id="a-offers" class="hidden"></div>';
                                    c += '<div id="a-recharge-admin" class="admin-tab-content hidden"></div>';
                                    c += '<div id="a-drivers" class="hidden"><div id="admin-drivers-list">جاري التحميل...</div></div>';
                                    c += '<div id="a-support" class="hidden"><div id="admin-support-list">جاري التحميل...</div></div>';
                                    c += '<div id="a-qr-payments" class="hidden"><div id="admin-qr-payments-list">جاري التحميل...</div></div>';
                                    
                                    // ✅ حاوية النزاعات
                                    c += '<div id="a-disputes" class="hidden"><div id="admin-disputes-list">جاري التحميل...</div></div>';
                                    
                                    c += '<div id="a-escrow" class="hidden"></div>'; 
                                    c += '<div id="a-devices" class="hidden"></div>';
                                    c += '<div id="a-sessions" class="hidden"></div>';
                                    c += '<div id="a-cards" class="hidden"><div class="card" style="padding:15px; margin-bottom:15px;"><h4 style="margin-bottom:10px;">توليد بطاقات جديدة</h4><input type="number" id="gen-amt" placeholder="' + t('card_value') + '"><input type="number" id="gen-cnt" placeholder="' + t('count') + '" value="1"><button class="btn btn-accent" onclick="generateCards()">' + t('generate') + '</button><div id="cards-out" style="margin-top:10px; font-family:monospace; font-size:12px; color:green;"></div></div><div class="card" style="padding:15px;"><h4 style="margin-bottom:10px;">سجل البطاقات</h4><div id="cards-list" style="font-size:13px;">جاري التحميل...</div></div></div>';
                                    c += '<div id="a-users" class="hidden"></div>';
                                    c += '<div id="a-ads" class="hidden"></div>';
                                    c += '<div id="a-settings" class="hidden"></div>';
                                    c += '<div id="a-store" class="hidden"></div>';
                                    
                                    document.getElementById('page-admin').innerHTML = c;
                                });
                            });
                        });
                    });
                });
            });
        });
    });
}

function adminTab(el, id) {
    var tabs = el.parentElement.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
    el.classList.add('active');
    
    // ✅ أضفنا 'a-disputes' إلى قائمة التبويبات ليتم إخفاؤها
    var contents = ['a-serv', 'a-with', 'a-trans', 'a-offers', 'a-escrow', 'a-devices', 'a-cards', 'a-users', 'a-ads', 'a-settings', 'a-store', 'a-sessions', 'a-recharge-admin', 'a-drivers', 'a-support', 'a-qr-payments', 'a-disputes'];
    for (var j = 0; j < contents.length; j++) {
        var e = document.getElementById(contents[j]);
        if (e) e.classList.add('hidden');
    }
    var active = document.getElementById(id);
    if (active) active.classList.remove('hidden');
    
    if (id === 'a-with') loadAdminWithdrawals();
    if (id === 'a-offers') loadAdminPendingOffers();
    if (id === 'a-escrow') loadAdminEscrow();
    if (id === 'a-devices') loadAdminDevices();
    if (id === 'a-cards') loadAdminCardsList();
    if (id === 'a-users') loadUsersList();
    if (id === 'a-ads') loadAdminAds();
    if (id === 'a-settings') loadAdminSettings();
    if (id === 'a-store') loadAdminStore();
    if (id === 'a-sessions') loadSessions();
    if (id === 'a-recharge-admin') loadAdminRechargePanel();
    if (id === 'a-drivers') loadAdminDrivers();
    if (id === 'a-support') loadAdminSupportChats();
    if (id === 'a-qr-payments') loadAdminQrPayments();
    
    // ✅ استدعاء دالة النزاعات عند فتح التبويب
    if (id === 'a-disputes') loadAdminDisputes();
}

function loadAdminEscrow() {
    var box = document.getElementById('a-escrow');
    if (!box) return;
    box.innerHTML = '<p>' + t('loading') + '</p>';
    
    _supabase.from('payment_requests').select('*')
        .eq('status', 'paid')
        .or('is_released.eq.false,is_released.is.null')
        .order('created_at', { ascending: false })
        .then(function(res) {
            if (res.error) { box.innerHTML = '<p style="color:red;">' + escHtml(res.error.message) + '</p>'; return; }
            if (!res.data || !res.data.length) { box.innerHTML = '<div class="card"><p style="text-align:center;">لا توجد مبالغ محجوزة حالياً.</p></div>'; return; }
            
            var userIds = [];
            res.data.forEach(function(pr) {
                if (pr.client_id) userIds.push(pr.client_id);
                if (pr.provider_id) userIds.push(pr.provider_id);
            });
            
            _supabase.from('profiles').select('id, full_name').in('id', userIds).then(function(pRes) {
                var names = {};
                if (pRes.data) pRes.data.forEach(function(p) { names[p.id] = p.full_name; });
                
                var html = '<div class="card" style="padding:15px;"><h4 style="margin-bottom:15px;">🔒 المبالغ المحجوزة (' + res.data.length + ')</h4><div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; font-size:12px; text-align:right;">';
                html += '<tr style="background:#eee; border-bottom:2px solid #ccc;"><th style="padding:8px;">التاريخ</th><th style="padding:8px;">المبلغ</th><th style="padding:8px;">العميل (الدافع)</th><th style="padding:8px;">المزود (المستفيد)</th><th style="padding:8px;">الحالة</th></tr>';
                
                res.data.forEach(function(pr) {
                    var created = new Date(pr.created_at).toLocaleDateString('ar-EG');
                    html += '<tr style="border-bottom:1px solid #ddd;">';
                    html += '<td style="padding:8px;">' + created + '</td>';
                    html += '<td style="padding:8px; font-weight:bold; color:var(--primary);">' + pr.amount + ' د.ل</td>';
                    html += '<td style="padding:8px;">' + escHtml(names[pr.client_id] || 'غير معروف') + '</td>';
                    html += '<td style="padding:8px;">' + escHtml(names[pr.provider_id] || 'غير معروف') + '</td>';
                    html += '<td style="padding:8px; color:#f39c12; font-weight:bold;">🔒 محجوز</td>';
                    html += '</tr>';
                });
                
                html += '</table></div></div>';
                box.innerHTML = html;
            });
        }).catch(handleError);
}

function approveService(id) {
    _supabase.from('services').update({ status: 'approved' }).eq('id', id).then(function() {
        Swal.fire(t('success'), t('approved_msg'), 'success'); renderAdmin();
    });
}

function rejectService(id) {
    Swal.fire({ title: t('reject_reason'), input: 'text', showCancelButton: true, confirmButtonText: t('reject'), cancelButtonText: t('cancel') }).then(function(r) {
        if (r.value) {
            _supabase.from('services').update({ status: 'rejected', rejection_reason: r.value }).eq('id', id).then(function() {
                Swal.fire(t('success'), t('rejected_msg'), 'success'); renderAdmin();
            });
        }
    });
}

// ✅ تبويب الأجهزة المسجلة (جديد)
function loadAdminDevices() {
    var box = document.getElementById('a-devices');
    if (!box) return;
    box.innerHTML = '<p>' + t('loading') + '</p>';
    
    // جلب الأجهزة
    _supabase.from('registered_devices').select('*').order('created_at', { ascending: false }).then(function(res) {
        if (res.error) { 
            box.innerHTML = '<p style="color:red;">حدث خطأ: ' + escHtml(res.error.message) + '</p>'; 
            return; 
        }
        
        if (!res.data || res.data.length === 0) { 
            box.innerHTML = '<div class="card"><p style="text-align:center;">لا توجد أجهزة مسجلة حتى الآن.</p></div>'; 
            return; 
        }
        
        var userIds = res.data.map(function(d) { return d.user_id; }).filter(function(id) { return id; });
        
        // جلب بيانات المستخدمين
        _supabase.from('profiles').select('id, full_name, email, phone, role').in('id', userIds).then(function(pRes) {
            var profilesMap = {};
            if (pRes.data) pRes.data.forEach(function(p) { profilesMap[p.id] = p; });
            
            var html = '<div class="card" style="padding:15px;"><h4 style="margin-bottom:15px;">📱 الأجهزة المسجلة (' + res.data.length + ')</h4><div style="overflow-x:auto;"><table class="devices-table"><thead><tr><th>المستخدم</th><th>البريد</th><th>التاريخ</th><th>IP</th><th>البصمة</th><th>إجراء</th></tr></thead><tbody>';
            
            res.data.forEach(function(dev) {
                var p = profilesMap[dev.user_id] || { full_name: 'غير معروف', role: 'مستخدم', email: dev.email }; 
                var created = new Date(dev.created_at).toLocaleDateString('ar-EG');
                var relTime = getRelativeTime(dev.created_at);
                var fp = dev.device_fingerprint || '';
                
                // ✅ تمييز الحسابات القديمة
                var isLegacy = fp.startsWith('legacy_');
                var badge = isLegacy ? '<span style="background:#f39c12; color:white; font-size:10px; padding:2px 6px; border-radius:4px; margin-left:5px;">حساب قديم</span>' : '';
                
                var fpShort = fp.length > 16 ? fp.substring(0, 16) + '...' : fp;
                var browserInfo = dev.browser_info || {};
                var browserTxt = browserInfo.browser ? (browserInfo.browser + ' / ' + (browserInfo.os || '')) : '-';
                
                html += '<tr>';
                html += '<td><b>' + escHtml(p.full_name || 'غير معروف') + '</b><br><small style="color:#888;">' + (p.role === 'provider' ? 'مزود' : p.role === 'admin' ? 'مدير' : 'مستخدم') + '</small></td>';
                html += '<td><span dir="ltr" style="font-size:10px;">' + escHtml(dev.email || p.email || '-') + '</span></td>';
                html += '<td><div style="font-size:11px;">' + created + '</div><div style="font-size:10px; color:#27ae60;">' + relTime + '</div></td>';
                html += '<td><span dir="ltr" style="font-family:monospace; font-size:10px;">' + escHtml(dev.ip_address || '-') + '</span></td>';
                html += '<td><div class="fp-code" title="' + escHtml(fp) + '">' + escHtml(fpShort) + badge + '</div><div style="font-size:10px; color:#666;">' + escHtml(browserTxt) + '</div></td>';
                html += '<td><button class="btn btn-danger btn-sm" style="margin:0; padding:6px 10px; font-size:11px;" onclick="deleteDeviceFingerprint(\'' + escJs(dev.id) + '\', \'' + escJs(p.full_name || '') + '\')" title="حذف البصمة"><i class="fa-solid fa-trash"></i></button></td>';
                html += '</tr>';
            });
            html += '</tbody></table></div></div>';
            box.innerHTML = html;
        });
    }).catch(handleError);
}

// ============================================
// 🖥️ إدارة الجلسات النشطة (login_devices)
// ============================================
var _allSessionsCache = []; // كاش للتصفية
var _currentSessionFilter = 'all';
var MAX_DEVICES_WARNING = 3; // حد التنبيه

function loadSessions() {
    var box = document.getElementById('a-sessions');
    if (!box) return;
    box.innerHTML = '<p>' + t('loading') + '</p>';

    _supabase.from('login_devices')
        .select('*')
        .order('last_login_at', { ascending: false })
        .then(function(res) {
            if (res.error) {
                box.innerHTML = '<p style="color:red;">حدث خطأ: ' + escHtml(res.error.message) + '</p>';
                return;
            }

            _allSessionsCache = res.data || [];

            if (_allSessionsCache.length === 0) {
                box.innerHTML = '<div class="card"><p style="text-align:center;">لا توجد جلسات مسجلة حتى الآن.</p></div>';
                return;
            }

            // جلب بيانات المستخدمين
            var userIds = _allSessionsCache.map(function(s) { return s.user_id; }).filter(function(id) { return id; });
            _supabase.from('profiles').select('id, full_name, email, role').in('id', userIds).then(function(pRes) {
                var profilesMap = {};
                if (pRes.data) pRes.data.forEach(function(p) { profilesMap[p.id] = p; });

                // حساب عدد الأجهزة النشطة لكل مستخدم
                var activeCount = {};
                _allSessionsCache.forEach(function(s) {
                    if (s.is_active) activeCount[s.user_id] = (activeCount[s.user_id] || 0) + 1;
                });

                // بناء الجدول
                renderSessionsTable(box, profilesMap, activeCount);
            });
        }).catch(handleError);
}

function renderSessionsTable(box, profilesMap, activeCount) {
    // تصفية حسب الفلتر الحالي
    var filtered = _allSessionsCache.filter(function(s) {
        if (_currentSessionFilter === 'active') return s.is_active;
        if (_currentSessionFilter === 'revoked') return !s.is_active;
        return true;
    });

    var html = '<div class="card" style="padding:15px;">';
    html += '<h4 style="margin-bottom:15px;">🖥️ الجلسات النشطة (' + _allSessionsCache.length + ')</h4>';

    // أزرار التصفية
    html += '<div style="display:flex; gap:8px; margin-bottom:15px;">';
    html += '<button class="btn btn-sm ' + (_currentSessionFilter === 'all' ? 'btn-primary' : '') + '" onclick="filterSessions(\'all\')">الكل</button>';
    html += '<button class="btn btn-sm ' + (_currentSessionFilter === 'active' ? 'btn-primary' : '') + '" onclick="filterSessions(\'active\')">نشط</button>';
    html += '<button class="btn btn-sm ' + (_currentSessionFilter === 'revoked' ? 'btn-primary' : '') + '" onclick="filterSessions(\'revoked\')">مطرود</button>';
    html += '</div>';

    if (filtered.length === 0) {
        html += '<p style="text-align:center; color:#888;">لا توجد جلسات في هذا التصنيف.</p></div>';
        box.innerHTML = html;
        return;
    }

    html += '<div style="overflow-x:auto;"><table class="devices-table"><thead><tr>';
    html += '<th>المستخدم</th><th>الجهاز</th><th>آخر دخول</th><th>الحالة</th><th>عدد أجهزته</th><th>إجراء</th>';
    html += '</tr></thead><tbody>';

    filtered.forEach(function(s) {
        var p = profilesMap[s.user_id] || { full_name: 'غير معروف', email: s.user_id };
        var count = activeCount[s.user_id] || 0;
        var isOver = count > MAX_DEVICES_WARNING;
        var lastLogin = s.last_login_at ? new Date(s.last_login_at).toLocaleString('ar-EG') : '-';
        var relTime = s.last_login_at ? getRelativeTime(s.last_login_at) : '-';
        var deviceLabel = s.device_name ? s.device_name.substring(0, 30) : (s.hardware_hash ? s.hardware_hash.substring(0, 12) : '-');

        var statusHtml = s.is_active
            ? '<span style="color:#27ae60;">🟢 نشط</span>'
            : '<span style="color:#e74c3c;">🔴 مطرود</span>';

        var actionHtml = s.is_active
            ? '<button class="btn btn-danger btn-sm" style="margin:0; padding:6px 10px; font-size:11px;" onclick="revokeSession(\'' + escJs(s.id) + '\', \'' + escJs(p.full_name || '') + '\')" title="طرد"><i class="fa-solid fa-ban"></i></button>'
            : '<button class="btn btn-success btn-sm" style="margin:0; padding:6px 10px; font-size:11px;" onclick="reactivateSession(\'' + escJs(s.id) + '\', \'' + escJs(p.full_name || '') + '\')" title="إعادة تنشيط"><i class="fa-solid fa-check"></i></button>';

        html += '<tr style="' + (isOver ? 'background:#fee;' : '') + '">';
        html += '<td><b>' + escHtml(p.full_name || 'غير معروف') + '</b><br><small style="color:#888;">' + escHtml(p.email || '') + '</small></td>';
        html += '<td><div style="font-size:11px;" title="' + escHtml(s.device_name || '') + '">' + escHtml(deviceLabel) + '</div><div style="font-size:10px; color:#666;" dir="ltr">' + escHtml(s.ip_address || '-') + '</div></td>';
        html += '<td><div style="font-size:11px;">' + lastLogin + '</div><div style="font-size:10px; color:#27ae60;">' + relTime + '</div></td>';
        html += '<td>' + statusHtml + '</td>';
        html += '<td style="font-weight:bold; ' + (isOver ? 'color:red;' : '') + '">' + count + (isOver ? ' ⚠️' : '') + '</td>';
        html += '<td>' + actionHtml + '</td>';
        html += '</tr>';
    });

    html += '</tbody></table></div></div>';
    box.innerHTML = html;
}

// تصفية الجلسات
function filterSessions(type) {
    _currentSessionFilter = type;
    // إعادة العرض بدون إعادة جلب من السيرفر
    var box = document.getElementById('a-sessions');
    if (!box) return;

    var userIds = _allSessionsCache.map(function(s) { return s.user_id; }).filter(function(id) { return id; });
    _supabase.from('profiles').select('id, full_name, email, role').in('id', userIds).then(function(pRes) {
        var profilesMap = {};
        if (pRes.data) pRes.data.forEach(function(p) { profilesMap[p.id] = p; });
        var activeCount = {};
        _allSessionsCache.forEach(function(s) {
            if (s.is_active) activeCount[s.user_id] = (activeCount[s.user_id] || 0) + 1;
        });
        renderSessionsTable(box, profilesMap, activeCount);
    });
}

// طرد جلسة
function revokeSession(sessionId, userName) {
    if (!confirm('هل تريد طرد ' + (userName || 'هذا المستخدم') + ' من هذا الجهاز؟')) return;

    _supabase.auth.getUser().then(function(uRes) {
        var adminId = uRes.data && uRes.data.user ? uRes.data.user.id : null;
        _supabase.from('login_devices')
            .update({
                is_active: false,
                revoked_at: new Date().toISOString(),
                revoked_by: adminId
            })
            .eq('id', sessionId)
            .then(function(res) {
                if (res.error) {
                    alert('فشل الطرد: ' + res.error.message);
                } else {
                    alert('✅ تم طرد المستخدم من هذا الجهاز.');
                    loadSessions(); // إعادة تحميل
                }
            });
    });
}

// إعادة تنشيط جلسة
function reactivateSession(sessionId, userName) {
    if (!confirm('هل تريد إعادة تنشيط ' + (userName || 'هذا المستخدم') + ' على هذا الجهاز؟')) return;

    _supabase.from('login_devices')
        .update({ is_active: true, revoked_at: null, revoked_by: null })
        .eq('id', sessionId)
        .then(function(res) {
            if (res.error) {
                alert('فشل: ' + res.error.message);
            } else {
                alert('✅ تم إعادة التنشيط.');
                loadSessions();
            }
        });
}

function deleteDeviceFingerprint(id, userName) {
    Swal.fire({
        title: 'حذف بصمة الجهاز؟',
        html: 'سيتمكن الجهاز <b>' + escHtml(userName) + '</b> من التسجيل من جديد.<br><br><b>⚠️ استخدم هذا فقط عند الحاجة القصوى.</b>',
        icon: 'warning', showCancelButton: true,
        confirmButtonText: 'نعم، احذف', cancelButtonText: t('cancel'),
        confirmButtonColor: '#e74c3c'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        _supabase.from('registered_devices').delete().eq('id', id).then(function(res) {
            if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
            Swal.fire('تم', 'تم حذف البصمة', 'success');
            loadAdminDevices();
        });
    });
}

// ✅ تبويب العروض المعلقة (جديد)
function loadAdminPendingOffers() {
    var box = document.getElementById('a-offers');
    if (!box) return;
    box.innerHTML = '<p>' + t('loading') + '</p>';
    
    // ✅ جلب العروض الجديدة فقط (بدون أي فلترة للقديمة)
    _supabase.from('payment_requests')
        .select('*')
        .order('created_at', { ascending: false })
        .then(function(res) {
            if (res.error) { box.innerHTML = '<p style="color:red;">' + escHtml(res.error.message) + '</p>'; return; }
            if (!res.data || !res.data.length) { box.innerHTML = '<div class="card"><p style="text-align:center;">لا توجد عروض.</p></div>'; return; }
            
            var userIds = [];
            res.data.forEach(function(pr) {
                if (pr.client_id) userIds.push(pr.client_id);
                if (pr.provider_id) userIds.push(pr.provider_id);
            });
            userIds = [...new Set(userIds)];
            
            _supabase.from('profiles').select('id, full_name, phone').in('id', userIds).then(function(pRes) {
                var profilesMap = {};
                if (pRes.data) pRes.data.forEach(function(p) { profilesMap[p.id] = p; });
                
                var html = '<div class="card" style="padding:15px;"><h4 style="margin-bottom:15px;">💸 سجل العروض (' + res.data.length + ')</h4>';
                
                res.data.forEach(function(pr) {
                    var provider = profilesMap[pr.provider_id] || {};
                    var client = profilesMap[pr.client_id] || {};
                    
                    var statusColor, statusText;
                    if (pr.status === 'paid') { statusColor = '#27ae60'; statusText = 'مدفوع'; }
                    else if (pr.status === 'completed') { statusColor = '#8e44ad'; statusText = 'مكتمل'; }
                    else if (pr.status === 'rejected') { statusColor = '#e74c3c'; statusText = 'مرفوض'; }
                    else if (pr.status === 'pending') { statusColor = '#f39c12'; statusText = 'معلق'; }
                    else { statusColor = '#95a5a6'; statusText = pr.status || 'غير معروف'; }
                    
                    var paymentMethod = pr.payment_method === 'wallet' ? '💳 محفظة' : pr.payment_method === 'phone_transfer' ? '📱 تحويل هاتف' : '-';
                    var created = new Date(pr.created_at).toLocaleDateString('ar-EG');
                    var relTime = getRelativeTime(pr.created_at);
                    
                    html += '<div style="border:1px solid #ddd; border-radius:10px; padding:12px; margin-bottom:10px; border-right:4px solid ' + statusColor + ';">' +
                        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">' +
                            '<span style="background:' + statusColor + '; color:white; padding:3px 10px; border-radius:10px; font-size:11px; font-weight:bold;">' + statusText + '</span>' +
                            '<strong style="color:var(--accent); font-size:18px;">' + escHtml(pr.amount) + ' ' + t('currency') + '</strong>' +
                        '</div>' +
                        '<div style="font-size:12px; line-height:1.8;">' +
                            '<div>👤 <b>المزود:</b> ' + escHtml(provider.full_name || '-') + ' <span dir="ltr">(' + escHtml(provider.phone || '-') + ')</span></div>' +
                            '<div>👤 <b>العميل:</b> ' + escHtml(client.full_name || '-') + ' <span dir="ltr">(' + escHtml(client.phone || '-') + ')</span></div>' +
                            '<div>💳 <b>طريقة الدفع:</b> ' + paymentMethod + '</div>' +
                            '<div>📝 <b>النوع:</b> ' + (pr.payment_type === 'deposit' ? 'عربون' : 'كامل المبلغ') + '</div>' +
                            (pr.note ? '<div>💬 <b>ملاحظة:</b> ' + escHtml(pr.note) + '</div>' : '') +
                            '<div style="color:#666; font-size:11px; margin-top:5px;">📅 ' + created + ' - ' + relTime + '</div>' +
                        '</div>';
                    if (pr.receipt_url) {
                        html += '<a href="' + escHtml(pr.receipt_url) + '" target="_blank" style="color:var(--accent); font-size:12px; display:block; margin-top:8px;"><i class="fa-solid fa-image"></i> عرض الإشعار</a>';
                    }
                    html += '</div>';
                });
                html += '</div>';
                box.innerHTML = html;
            });
        }).catch(handleError);
}

// ============================================================
// app.js — الجزء 10ب من 12: باقي دوال الإدارة
// ============================================================

function approveTransfer(id, uid, amount) {
    var amt = Number(amount);
    Swal.fire({
        title: 'تأكيد قبول الإيداع؟',
        html: 'سيتم خصم <b>' + amt + ' ' + t('currency') + '</b> من محفظتك وإضافتها لمحفظة العميل.',
        icon: 'question', showCancelButton: true,
        confirmButtonText: 'نعم، اقبل', cancelButtonText: 'إلغاء'
    }).then(function(conf) {
        if (!conf.isConfirmed) return;
        Swal.fire({ title: 'جاري التنفيذ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        Promise.all([
            _supabase.from('wallets').select('id, balance').eq('user_id', currentUser.id).maybeSingle(),
            _supabase.from('wallets').select('id, balance').eq('user_id', uid).maybeSingle(),
            _supabase.from('bank_transfers').select('status').eq('id', id).maybeSingle()
        ]).then(function(rs) {
            var adminW = rs[0].data, userW = rs[1].data, tRow = rs[2].data;
            if (!adminW) return Swal.fire('خطأ', 'محفظتك غير موجودة', 'error');
            if (!userW) return Swal.fire('خطأ', 'محفظة المستخدم غير موجودة', 'error');
            if (!tRow) return Swal.fire('خطأ', 'طلب التحويل غير موجود', 'error');
            if (tRow.status !== 'pending') return Swal.fire('تنبيه', 'تمت معالجة هذا الطلب مسبقاً', 'warning').then(function() { renderAdmin(); });
            if (Number(adminW.balance) < amt) return Swal.fire('تنبيه', 'رصيد محفظتك (' + Number(adminW.balance).toFixed(2) + ') لا يكفي', 'warning');

            _supabase.from('bank_transfers').update({ status: 'approved' }).eq('id', id).eq('status', 'pending').select().then(function(upd) {
                if (upd.error) return handleError(upd.error);
                if (!upd.data || !upd.data.length) return Swal.fire('تنبيه', 'الطلب تغيّر', 'warning').then(function() { renderAdmin(); });

                _supabase.from('wallets').update({ balance: Number(adminW.balance) - amt }).eq('id', adminW.id).then(function() {
                    _supabase.from('wallets').select('id, balance').eq('id', userW.id).maybeSingle().then(function(currentUserW) {
                        var newUserBal = Number(currentUserW.data.balance) + amt;
                        _supabase.from('wallets').update({ balance: newUserBal }).eq('id', userW.id).then(function() {
                            _supabase.from('transactions').insert([
                                { wallet_id: adminW.id, type: 'withdrawal', amount: amt, reference: 'تحويل بنكي لعميل' },
                                { wallet_id: userW.id, type: 'deposit', amount: amt, reference: 'تحويل بنكي مقبول' }
                            ]).then(function() {
                                Swal.fire(t('success'), t('added_msg'), 'success');
                                renderAdmin();
                            });
                        });
                    });
                });
            });
        }).catch(handleError);
    });
}

function rejectTransfer(id) {
    Swal.fire({
        title: t('reject_transfer'), input: 'text',
        inputPlaceholder: 'اكتب سبب الرفض...',
        showCancelButton: true, confirmButtonText: t('reject'), cancelButtonText: t('cancel')
    }).then(function(r) {
        if (!r.isConfirmed) return;
        var reason = (r.value && r.value.trim() !== '') ? r.value.trim() : 'مرفوض من الإدارة';
        Swal.fire({ title: 'جاري التنفيذ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        _supabase.from('bank_transfers').update({ status: 'rejected', rejection_reason: reason }).eq('id', id).then(function(res) {
            if (res.error) return handleError(res.error);
            Swal.fire('تم', 'تم رفض التحويل', 'success');
            renderAdmin();
        });
    });
}

function generateCards() {
    var a = parseFloat(document.getElementById('gen-amt').value);
    var c = parseInt(document.getElementById('gen-cnt').value);
    if (!a || !c) return Swal.fire(t('alert'), t('fill_fields'), 'warning');
    Swal.fire({ title: t('generating'), didOpen: function() { Swal.showLoading(); } });
    _supabase.rpc('generate_recharge_cards', { p_amount: a, p_count: c, p_admin_id: currentUser.id }).then(function(res) {
        if (res.error) { Swal.fire(t('error'), 'فشل التوليد: ' + res.error.message, 'error'); return; }
        if (res.data && res.data.length > 0) {
            var out = '';
            for (var i = 0; i < res.data.length; i++) out += '<div>رقم (' + escHtml(res.data[i].serial_number) + ') - كود: ' + escHtml(res.data[i].code) + '</div>';
            document.getElementById('cards-out').innerHTML = out;
            Swal.fire(t('success'), t('generated'), 'success');
            loadAdminCardsList();
        } else { Swal.fire(t('error'), 'لم يتم توليد أي بطاقات', 'error'); }
    });
}

function loadAdminCardsList() {
    var tableContainer = document.getElementById('cards-list');
    if (!tableContainer) return;
    tableContainer.innerHTML = '<p>جاري تحميل السجل...</p>';
    _supabase.from('recharge_cards').select('*, profiles!recharge_cards_used_by_fkey(full_name, phone, email)').order('created_at', { ascending: false }).then(function(res) {
        if (res.error) { tableContainer.innerHTML = '<p style="color:red;">خطأ: ' + escHtml(res.error.message) + '</p>'; return; }
        if (!res.data || res.data.length === 0) { tableContainer.innerHTML = '<p>لا توجد بطاقات مولدة.</p>'; return; }
        var html = '<div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; font-size:12px; text-align:right;">';
        html += '<tr style="background:#eee; border-bottom:2px solid #ccc;"><th style="padding:5px;">التسلسل</th><th style="padding:5px;">الكود</th><th style="padding:5px;">القيمة</th><th style="padding:5px;">الحالة</th><th style="padding:5px;">مستخدم البطاقة</th></tr>';
        res.data.forEach(function(card) {
            var statusText = card.status === 'active' ? 'جديدة' : 'مستخدمة';
            var statusColor = card.status === 'active' ? 'var(--primary)' : 'red';
            var userInfo = '-';
            if (card.profiles) userInfo = '<b>' + escHtml(card.profiles.full_name) + '</b><br><small>' + escHtml(card.profiles.phone || '-') + '</small>';
            html += '<tr style="border-bottom:1px solid #ddd;"><td style="padding:8px; font-weight:bold;">' + escHtml(card.serial_number || '-') + '</td><td style="padding:8px; font-family:monospace; color:var(--primary);">' + escHtml(card.code) + '</td><td style="padding:8px;">' + escHtml(card.amount) + ' د.ل</td><td style="padding:8px; color:' + statusColor + '; font-weight:bold;">' + statusText + '</td><td style="padding:8px;">' + userInfo + '</td></tr>';
        });
        html += '</table></div>';
        tableContainer.innerHTML = html;
    });
}

function loadUsersList() {
    var container = document.getElementById('a-users');
    if (!container) return;
    container.innerHTML = '<div class="card"><p>جاري تحميل بيانات المستخدمين...</p></div>';
    _supabase.from('profiles').select('*, wallets(balance)').order('created_at', { ascending: false }).then(function(res) {
        if (res.error) { container.innerHTML = '<div class="card"><p style="color:red;">خطأ: ' + escHtml(res.error.message) + '</p></div>'; return; }
        var html = '<div class="card" style="padding:15px;"><h4 style="margin-bottom:15px;">قائمة المستخدمين والمزودين</h4><div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; font-size:12px; text-align:right;">';
        html += '<tr style="background:#eee; border-bottom:2px solid #ccc;"><th style="padding:5px;">الاسم</th><th style="padding:5px;">الدور</th><th style="padding:5px;">الهاتف</th><th style="padding:5px;">الإيميل</th><th style="padding:5px;">الرصيد</th></tr>';
        if (res.data && res.data.length > 0) {
            res.data.forEach(function(user) {
                var roleText = user.role === 'admin' ? 'مدير' : (user.role === 'provider' ? 'مزود' : 'مستخدم');
                var roleColor = user.role === 'admin' ? 'var(--accent)' : (user.role === 'provider' ? 'var(--primary)' : '#007bff');
                var bal = user.wallets ? Number(user.wallets.balance).toFixed(2) : '0.00';
                html += '<tr style="border-bottom:1px solid #ddd;"><td style="padding:8px; font-weight:bold;">' + escHtml(user.full_name) + '</td><td style="padding:8px; color:' + roleColor + '; font-weight:bold;">' + roleText + '</td><td style="padding:8px;" dir="ltr">' + escHtml(user.phone || '-') + '</td><td style="padding:8px;">' + escHtml(user.email || '-') + '</td><td style="padding:8px; font-weight:bold; color:var(--primary);">' + bal + ' د.ل</td></tr>';
            });
        } else { html += '<tr><td colspan="5" style="text-align:center; padding:10px;">لا يوجد مستخدمين.</td></tr>'; }
        html += '</table></div></div>';
        container.innerHTML = html;
    });
}

function loadAdminAds() {
    var container = document.getElementById('a-ads');
    if (!container) return;
    container.innerHTML = '<div class="card"><p>جاري التحميل...</p></div>';
    var savedSec = localStorage.getItem('ad_duration_sec') || 5;
    var savedSpeed = localStorage.getItem('ad_speed_ms') || 300;
    _supabase.from('ads').select('*').order('created_at', { ascending: false }).then(function(res) {
        var html = '<div class="card" style="padding:15px; margin-bottom:15px; border: 2px solid var(--primary);">';
        html += '<h4 style="margin-bottom:10px; color:var(--primary);">إعدادات العرض والسرعة</h4>';
        html += '<label style="font-weight:bold; display:block; margin-bottom:5px; font-size:14px;">مدة بقاء الصورة (ثواني):</label>';
        html += '<input type="number" id="ad-sec-input" value="' + escHtml(savedSec) + '" min="1" style="margin-bottom:10px;">';
        html += '<label style="font-weight:bold; display:block; margin-bottom:5px; font-size:14px;">سرعة الانتقال (مللي ثانية):</label>';
        html += '<input type="number" id="ad-speed-input" value="' + escHtml(savedSpeed) + '" min="50" step="50" style="margin-bottom:15px;">';
        html += '<button class="btn btn-primary" onclick="saveAdSettings()" style="margin:0;">حفظ الإعدادات</button>';
        html += '</div>';
        html += '<div class="card" style="padding:15px; margin-bottom:15px;"><h4 style="margin-bottom:10px;">إضافة إعلان جديد</h4><input type="file" id="ad-img" accept="image/*" class="swal2-file" style="margin-bottom:10px;"><button class="btn btn-accent" onclick="uploadAd()">رفع الإعلان</button></div>';
        html += '<div class="card" style="padding:15px;"><h4 style="margin-bottom:10px;">الإعلانات الحالية</h4>';
        if (res.data && res.data.length > 0) {
            res.data.forEach(function(ad) {
                html += '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #ddd; padding:10px 0;"><img src="' + escHtml(ad.image_url) + '" style="width:80px; height:50px; object-fit:cover; border-radius:8px;"><button class="btn btn-danger btn-sm" onclick="deleteAd(\'' + escJs(ad.id) + '\')" style="margin:0;">حذف</button></div>';
            });
        } else { html += '<p style="text-align:center;">لا توجد إعلانات حالياً.</p>'; }
        html += '</div>';
        container.innerHTML = html;
    });
}

function saveAdSettings() {
    var sec = document.getElementById('ad-sec-input').value;
    var speed = document.getElementById('ad-speed-input').value;
    if (!sec || sec < 1 || !speed || speed < 50) return Swal.fire('تنبيه', 'أدخل قيماً صحيحة', 'warning');
    localStorage.setItem('ad_duration_sec', sec);
    localStorage.setItem('ad_speed_ms', speed);
    adDuration = Number(sec) * 1000;
    adSpeed = Number(speed);
    Swal.fire('تم', 'تم حفظ الإعدادات', 'success');
}

function uploadAd() {
    var fileInput = document.getElementById('ad-img');
    var file = fileInput.files[0];
    if (!file) return Swal.fire('تنبيه', 'اختر صورة للإعلان', 'warning');
    Swal.fire({ title: 'جاري الرفع...', didOpen: function() { Swal.showLoading(); } });
    var fileName = 'ad_' + Date.now() + '.' + file.name.split('.').pop();
    _supabase.storage.from('services').upload(fileName, file).then(function(upRes) {
        if (upRes.error) return Swal.fire('خطأ', upRes.error.message, 'error');
        var publicUrl = _supabase.storage.from('services').getPublicUrl(fileName).data.publicUrl;
        _supabase.from('ads').insert([{ image_url: publicUrl }]).then(function(insRes) {
            if (insRes.error) return Swal.fire('خطأ', insRes.error.message, 'error');
            Swal.fire('تم', 'تم إضافة الإعلان', 'success');
            loadAdminAds();
            // ✅ أعد بناء الإعلان في الرئيسية — لتظهر الصورة الجديدة مباشرة
            if (typeof renderHome === 'function') renderHome();
        });
    });
}

function deleteAd(id) {
    Swal.fire({ title: 'حذف الإعلان؟', icon: 'warning', showCancelButton: true, confirmButtonText: 'نعم، احذف', cancelButtonText: 'إلغاء' }).then(function(r) {
        if (r.isConfirmed) {
            _supabase.from('ads').delete().eq('id', id).then(function() {
                Swal.fire('تم', 'تم الحذف', 'success');
                loadAdminAds();
            });
        }
    });
}

function loadAdminSettings() {
    var container = document.getElementById('a-settings');
    if (!container) return;
    var currentPrice = platformSettings.chat_price || 10;
    var currentDays = platformSettings.chat_duration_days || 10;
    var html = '<div class="card" style="padding:20px;"><h4 style="margin-bottom:15px; color:var(--primary);">إعدادات المنصة</h4>' +
        '<label style="font-weight:bold; display:block; margin-bottom:5px;">سعر فتح المحادثة (د.ل):</label>' +
        '<input type="number" id="chat-price-setting" value="' + escHtml(currentPrice) + '" style="margin-bottom:15px;">' +
        '<label style="font-weight:bold; display:block; margin-bottom:5px;">مدة فتح المحادثة (أيام):</label>' +
        '<input type="number" id="chat-days-setting" value="' + escHtml(currentDays) + '" style="margin-bottom:15px;">' +
        '<button class="btn btn-primary" onclick="updatePlatformSettings()">حفظ الإعدادات</button></div>';
    container.innerHTML = html;
}

function updatePlatformSettings() {
    var newPrice = parseFloat(document.getElementById('chat-price-setting').value);
    var newDays = parseInt(document.getElementById('chat-days-setting').value);
    if (isNaN(newPrice) || newPrice < 0 || isNaN(newDays) || newDays < 1) return Swal.fire('تنبيه', 'أدخل قيماً صحيحة', 'warning');
    Swal.fire({ title: 'جاري الحفظ...', didOpen: function() { Swal.showLoading(); } });
    _supabase.from('platform_settings').update({ chat_price: newPrice, chat_duration_days: newDays }).eq('id', 1).then(function(res) {
        if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
        platformSettings.chat_price = newPrice;
        platformSettings.chat_duration_days = newDays;
        Swal.fire('تم', 'تم تحديث الإعدادات بنجاح', 'success');
    });
}


// ============================================================
// app.js — الجزء 10ج من 12: إدارة السحب
// ============================================================

function loadAdminWithdrawals() {
    var box = document.getElementById('a-with');
    if (!box) return;
    box.innerHTML = '<p>' + t('loading') + '</p>';

    _supabase.from('withdrawals').select('*').in('status', ['pending', 'processing']).order('created_at', { ascending: false }).then(function(res) {
        if (res.error) { box.innerHTML = '<p style="color:red;">' + escHtml(res.error.message) + '</p>'; return; }
        if (!res.data || !res.data.length) { box.innerHTML = '<div class="card"><p style="text-align:center;">لا توجد طلبات سحب معلقة.</p></div>'; return; }

        var userIds = res.data.map(function(w) { return w.user_id; });
        Promise.all([
            _supabase.from('profiles').select('id, full_name, phone, email, role, created_at').in('id', userIds),
            _supabase.from('wallets').select('user_id, balance').in('user_id', userIds)
        ]).then(function(rs) {
            if (rs[0].error) { box.innerHTML = '<p style="color:red;">' + escHtml(rs[0].error.message) + '</p>'; return; }
            var profilesMap = {}; (rs[0].data || []).forEach(function(p) { profilesMap[p.id] = p; });
            var balances = {}; (rs[1].data || []).forEach(function(w) { balances[w.user_id] = w.balance; });

            var html = '';
            res.data.forEach(function(w) {
                var cust = profilesMap[w.user_id] || {};
                var isPending = w.status === 'pending';
                var statusLabel = isPending ? '🟠 في انتظار الموافقة' : '🔵 قيد المعالجة';
                var statusColor = isPending ? '#f39c12' : '#3498db';
                var roleText = cust.role === 'admin' ? 'مدير' : (cust.role === 'provider' ? 'مزود خدمة' : 'مستخدم');
                var userBalance = (balances[w.user_id] !== undefined && balances[w.user_id] !== null) ? Number(balances[w.user_id]).toFixed(2) : '-';
                var createdDate = cust.created_at ? new Date(cust.created_at).toLocaleDateString('ar-EG') : '-';
                var d = parseBankDetails(w.bank_details);
                var reqDate = new Date(w.created_at);
                var reqAbsDate = reqDate.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
                var reqAbsTime = reqDate.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

                html += '<div class="card" style="padding:15px; margin-bottom:12px; border-right:4px solid ' + statusColor + ';">' +
                    '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
                        '<span style="background:' + statusColor + '; color:white; padding:4px 10px; border-radius:12px; font-size:12px; font-weight:bold;">' + statusLabel + '</span>' +
                        '<strong style="color:var(--accent); font-size:18px;">' + escHtml(w.amount) + ' ' + t('currency') + '</strong>' +
                    '</div>' +
                    '<div style="font-size:11px; color:var(--text-muted); margin-bottom:8px; padding-bottom:6px; border-bottom:1px dashed #ddd; line-height:1.6;">' +
                        '<div><i class="fa-regular fa-calendar"></i> <b>تاريخ الطلب:</b> ' + reqAbsDate + ' - ' + reqAbsTime + '</div>' +
                        '<div style="color:var(--accent); margin-top:3px;"><i class="fa-solid fa-clock-rotate-left"></i> <span data-rel-time="' + w.created_at + '">' + getRelativeTime(reqDate) + '</span></div>' +
                    '</div>' +
                    '<div style="font-size:13px; line-height:1.9; background:#eef5ff; padding:12px; border-radius:8px; margin-bottom:8px; border:1px solid #bce;">' +
                        '<div style="font-weight:bold; color:var(--primary); margin-bottom:6px; font-size:14px;"><i class="fa-solid fa-user-circle"></i> بيانات العميل</div>' +
                        '<div><i class="fa-solid fa-user"></i> الاسم: <b>' + escHtml(cust.full_name || 'غير معروف') + '</b></div>' +
                        '<div><i class="fa-solid fa-phone"></i> الهاتف: <b dir="ltr">' + escHtml(cust.phone || '-') + '</b></div>' +
                        '<div><i class="fa-solid fa-envelope"></i> الإيميل: <b>' + escHtml(cust.email || '-') + '</b></div>' +
                        '<div><i class="fa-solid fa-id-badge"></i> الدور: <b>' + roleText + '</b></div>' +
                        '<div><i class="fa-solid fa-wallet"></i> الرصيد الحالي: <b style="color:var(--accent);">' + userBalance + ' ' + t('currency') + '</b></div>' +
                        '<div><i class="fa-regular fa-calendar"></i> عضو منذ: <b>' + createdDate + '</b></div>' +
                    '</div>' +
                    '<div style="font-size:13px; line-height:1.9; background:#fff8e5; padding:12px; border-radius:8px; border:1px solid #fce5a8;">' +
                        '<div style="font-weight:bold; color:#c97d00; margin-bottom:6px; font-size:14px;"><i class="fa-solid fa-money-bill-transfer"></i> بيانات السحب</div>' +
                        '<div><i class="fa-solid fa-user-tag"></i> الاسم: <b>' + escHtml(d.full_name) + '</b></div>' +
                        '<div><i class="fa-solid fa-building-columns"></i> المصرف: <b>' + escHtml(d.bank_name) + '</b></div>' +
                        '<div><i class="fa-solid fa-code-branch"></i> الفرع: <b>' + escHtml(d.branch) + '</b></div>' +
                        '<div><i class="fa-solid fa-hashtag"></i> الحساب: <b style="font-family:monospace; direction:ltr;">' + escHtml(d.account_number) + '</b></div>' +
                        '<div><i class="fa-solid fa-globe"></i> IBAN: <b style="direction:ltr; display:inline-block; font-family:monospace; word-break:break-all;">' + escHtml(d.iban) + '</b></div>' +
                    '</div>' +
                    '<div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">' +
                        (isPending ?
                            '<button class="btn btn-primary btn-sm" style="margin:0; flex:1; min-width:130px;" onclick="startProcessingWithdrawal(\'' + escJs(w.id) + '\')"><i class="fa-solid fa-play"></i> بدء المعالجة</button>' :
                            '<button class="btn btn-accent btn-sm" style="margin:0; flex:1; min-width:130px;" onclick="completeWithdrawal(\'' + escJs(w.id) + '\')"><i class="fa-solid fa-check-circle"></i> تم السحب ← محفظتي</button>'
                        ) +
                        '<button class="btn btn-danger btn-sm" style="margin:0; flex:1; min-width:130px;" onclick="rejectAdminWithdrawal(\'' + escJs(w.id) + '\')"><i class="fa-solid fa-undo"></i> رفض وإرجاع</button>' +
                    '</div>' +
                '</div>';
            });
            box.innerHTML = html;
            startLiveTimers();
        }).catch(handleError);
    }).catch(handleError);
}

function startProcessingWithdrawal(id) {
    Swal.fire({
        title: 'بدء المعالجة؟',
        html: 'سيتم نقل الطلب إلى <b>قيد المعالجة</b>.<br><b>لن يتمكن المستخدم من الإلغاء بعد ذلك.</b>',
        icon: 'question', showCancelButton: true,
        confirmButtonText: 'نعم، ابدأ', cancelButtonText: 'إلغاء'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري التنفيذ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        _supabase.from('withdrawals').update({ status: 'processing' }).eq('id', id).eq('status', 'pending').select().then(function(upd) {
            if (upd.error) return handleError(upd.error);
            if (!upd.data || !upd.data.length) return Swal.fire('تنبيه', 'الطلب لم يعد في انتظار الموافقة.', 'warning').then(function() { loadAdminWithdrawals(); });
            Swal.fire('تم', 'الطلب قيد المعالجة', 'success');
            loadAdminWithdrawals();
        });
    });
}

function completeWithdrawal(id) {
    Swal.fire({
        title: 'تأكيد إتمام السحب؟',
        html: 'سيتم:<br>• إضافة المبلغ إلى <b>محفظتك (المدير)</b>.<br>• تسجيل العملية في سجل العميل.<br><br><b>⚠️ تأكد أنك حوّلت المبلغ فعلياً للعميل قبل المتابعة.</b>',
        icon: 'info', showCancelButton: true,
        confirmButtonText: 'نعم، تم السحب', cancelButtonText: 'إلغاء'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري التنفيذ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        _supabase.from('withdrawals').select('amount, user_id, status').eq('id', id).maybeSingle().then(function(w) {
            if (!w.data) return Swal.fire('خطأ', 'الطلب غير موجود', 'error');
            if (w.data.status !== 'processing') return Swal.fire('تنبيه', 'الطلب ليس قيد المعالجة.', 'warning').then(function() { loadAdminWithdrawals(); });
            var amt = Number(w.data.amount);
            _supabase.from('withdrawals').update({ status: 'completed' }).eq('id', id).eq('status', 'processing').select().then(function(upd) {
                if (upd.error) return handleError(upd.error);
                if (!upd.data || !upd.data.length) return Swal.fire('تنبيه', 'الطلب تغيّر.', 'warning').then(function() { loadAdminWithdrawals(); });
                _supabase.from('wallets').select('id, balance').eq('user_id', currentUser.id).maybeSingle().then(function(aw) {
                    if (!aw.data) return Swal.fire('خطأ', 'محفظتك غير موجودة', 'error');
                    _supabase.from('wallets').update({ balance: Number(aw.data.balance) + amt }).eq('id', aw.data.id).then(function() {
                        _supabase.from('transactions').insert([{ wallet_id: aw.data.id, type: 'deposit', amount: amt, reference: 'سحب مكتمل من عميل' }]).then(function() {
                            _supabase.from('wallets').select('id').eq('user_id', w.data.user_id).maybeSingle().then(function(uw) {
                                if (uw.data) _supabase.from('transactions').insert([{ wallet_id: uw.data.id, type: 'withdrawal', amount: amt, reference: 'تم تنفيذ السحب' }]);
                            });
                            Swal.fire('تم', 'تمت العملية. المبلغ الآن في محفظتك.', 'success');
                            loadAdminWithdrawals();
                        });
                    });
                });
            });
        });
    });
}

function rejectAdminWithdrawal(id) {
    Swal.fire({
        title: 'سبب الرفض',
        html: 'سيتم إرجاع المبلغ إلى <b>محفظة العميل</b>.',
        input: 'text',
        inputPlaceholder: 'اكتب سبب الرفض...',
        showCancelButton: true,
        confirmButtonText: 'رفض وإرجاع للعميل',
        cancelButtonText: 'إلغاء'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        var reason = (r.value && r.value.trim() !== '') ? r.value.trim() : 'مرفوض من الإدارة';
        Swal.fire({ title: 'جاري التنفيذ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
        _supabase.from('withdrawals').select('amount, user_id, status').eq('id', id).maybeSingle().then(function(w) {
            if (!w.data) return Swal.fire('خطأ', 'الطلب غير موجود', 'error');
            if (w.data.status === 'cancelled' || w.data.status === 'completed' || w.data.status === 'rejected') {
                return Swal.fire('تنبيه', 'الطلب لم يعد قابلاً للرفض.', 'warning').then(function() { loadAdminWithdrawals(); });
            }
            var amt = Number(w.data.amount);
            _supabase.from('withdrawals').update({ status: 'rejected', rejection_reason: reason }).eq('id', id).in('status', ['pending', 'processing']).select().then(function(upd) {
                if (upd.error) return handleError(upd.error);
                if (!upd.data || !upd.data.length) return Swal.fire('تنبيه', 'الطلب تغيّر.', 'warning').then(function() { loadAdminWithdrawals(); });
                _supabase.from('wallets').select('id, balance').eq('user_id', w.data.user_id).maybeSingle().then(function(uw) {
                    if (!uw.data) return Swal.fire('خطأ', 'محفظة العميل غير موجودة', 'error');
                    _supabase.from('wallets').update({ balance: Number(uw.data.balance) + amt }).eq('id', uw.data.id).then(function() {
                        _supabase.from('transactions').insert([{ wallet_id: uw.data.id, type: 'deposit', amount: amt, reference: 'إرجاع مبلغ سحب مرفوض - ' + reason }]).then(function() {
                            Swal.fire('تم', 'تم رفض الطلب وإرجاع ' + amt + ' ' + t('currency') + ' للعميل.', 'success');
                            loadAdminWithdrawals();
                        });
                    });
                });
            });
        });
    });
}


// ============================================================
// app.js — الجزء 11 من 12: الإشعارات + زر عرض السعر + التشغيل
// ============================================================

// ================= 12. الإشعارات =================
function loadNotifications() {
    if (!currentUser) return;
    _supabase.from('notifications').select('*', { count: 'exact', head: true }).eq('user_id', currentUser.id).eq('is_read', false).then(function(res) {
        var badge = document.getElementById('notif-badge');
        if (badge) {
            if (res.count && res.count > 0) { badge.innerText = res.count; badge.classList.remove('hidden'); }
            else { badge.classList.add('hidden'); }
        }
    });
}

function showNotifications() {
    Swal.fire({ title: 'جاري التحميل...', didOpen: function() { Swal.showLoading(); } });
    _supabase.from('notifications').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false }).then(function(res) {
        if (res.data && res.data.length > 0) {
            var html = '<div style="text-align:right; max-height:400px; overflow-y:auto;">';
            res.data.forEach(function(n) {
                var relTime = getRelativeTime(n.created_at);
                html += '<div style="padding:10px; border-bottom:1px solid #eee; ' + (n.is_read ? 'opacity:0.6;' : 'background:#f0f8ff;') + '">' +
                    '<strong>' + escHtml(n.title) + '</strong><br>' +
                    '<small>' + escHtml(n.message) + '</small><br>' +
                    '<small style="color:#999;">' + new Date(n.created_at).toLocaleString('ar-EG') + ' - ' + relTime + '</small></div>';
            });
            html += '</div>';
            Swal.fire({ title: 'الإشعارات', html: html, confirmButtonText: 'إغلاق' });
            _supabase.from('notifications').update({ is_read: true }).eq('user_id', currentUser.id).eq('is_read', false).then(function() {
                var badge = document.getElementById('notif-badge');
                if (badge) badge.classList.add('hidden');
            });
        } else {
            Swal.fire('الإشعارات', 'لا يوجد إشعارات جديدة', 'info');
        }
    });
}

// ================= 13. إشعارات المدير الفورية =================
var adminAlertAudio = new Audio('convert.mp3');
var adminWithdrawChannel = null;
var adminTransferChannel = null;
var adminWithdrawalUpdatesChannel = null;

function showAdminAlert(title, message) {
    adminAlertAudio.play().catch(function(e) { console.log("الصوت محظور", e); });
    Swal.fire({
        toast: true, position: 'top-end', icon: 'warning',
        title: title, text: message, showConfirmButton: false,
        timer: 6000, timerProgressBar: true,
        didOpen: function(toast) {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });
    if (typeof loadNotifications === 'function') loadNotifications();
    var aWith = document.getElementById('a-with');
    if (aWith && !aWith.classList.contains('hidden')) loadAdminWithdrawals();
    var aTrans = document.getElementById('a-trans');
    if (aTrans && !aTrans.classList.contains('hidden')) {
        var activeTab = document.querySelector('.tab.active');
        renderAdmin();
        if (activeTab) {
            var tabText = activeTab.getAttribute('onclick') || '';
            if (tabText.indexOf('a-trans') > -1) {
                setTimeout(function() {
                    var tabs = document.querySelectorAll('.tab');
                    for (var i = 0; i < tabs.length; i++) {
                        if ((tabs[i].getAttribute('onclick') || '').indexOf('a-trans') > -1) {
                            adminTab(tabs[i], 'a-trans');
                            break;
                        }
                    }
                }, 100);
            }
        }
    }
}

function startAdminRealtimeListeners() {
    if (!userProfile || userProfile.role !== 'admin') return;
    if (adminWithdrawChannel) _supabase.removeChannel(adminWithdrawChannel);
    adminWithdrawChannel = _supabase.channel('admin-withdrawals')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'withdrawals' }, function(payload) {
            var amount = payload.new.amount;
            var userId = payload.new.user_id;
            _supabase.from('profiles').select('full_name, role').eq('id', userId).maybeSingle().then(function(userRes) {
                var roleText = 'مستخدم', nameText = 'مستخدم';
                if (userRes.data) {
                    nameText = userRes.data.full_name;
                    roleText = userRes.data.role === 'provider' ? 'مزود خدمة' : (userRes.data.role === 'admin' ? 'مدير' : 'مستخدم');
                }
                showAdminAlert('طلب سحب جديد! 🚨', roleText + ' (' + nameText + ') يطلب سحب ' + amount + ' د.ل.');
            });
        }).subscribe();

    if (adminTransferChannel) _supabase.removeChannel(adminTransferChannel);
    adminTransferChannel = _supabase.channel('admin-transfers')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'bank_transfers' }, function(payload) {
            var amount = payload.new.amount;
            var userId = payload.new.user_id;
            _supabase.from('profiles').select('full_name, role').eq('id', userId).maybeSingle().then(function(userRes) {
                var roleText = 'مستخدم', nameText = 'مستخدم';
                if (userRes.data) {
                    nameText = userRes.data.full_name;
                    roleText = userRes.data.role === 'provider' ? 'مزود خدمة' : (userRes.data.role === 'admin' ? 'مدير' : 'مستخدم');
                }
                showAdminAlert('طلب إيداع جديد! 💰', roleText + ' (' + nameText + ') أرسل طلب إيداع ' + amount + ' د.ل.');
            });
        }).subscribe();

    if (adminWithdrawalUpdatesChannel) _supabase.removeChannel(adminWithdrawalUpdatesChannel);
    adminWithdrawalUpdatesChannel = _supabase.channel('admin-withdrawal-updates')
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'withdrawals' }, function(payload) {
            if (payload.new && payload.new.status === 'cancelled') {
                Swal.fire({ toast: true, position: 'top-end', icon: 'info', title: 'قام أحد المستخدمين بإلغاء طلب سحب', showConfirmButton: false, timer: 4000 });
                var aWith = document.getElementById('a-with');
                if (aWith && !aWith.classList.contains('hidden')) loadAdminWithdrawals();
            }
        }).subscribe();
}

// ================= 14. إضافة زر "عرض سعر" في المحادثة =================
var _origOpenChat = openChat;
openChat = function(u, n, p) {
    _origOpenChat(u, n, p);
    setTimeout(addPaymentRequestButtonToChat, 300);
};

function addPaymentRequestButtonToChat() {
    if (userProfile.role !== 'provider') return;
    var header = document.querySelector('.chat-header');
    if (!header) return;
    if (document.getElementById('chat-payment-btn')) return;
    var isExpired = currentChatPermission && currentChatPermission.expires_at && new Date(currentChatPermission.expires_at) < new Date();
    if (isExpired) return;

    var btn = document.createElement('button');
    btn.id = 'chat-payment-btn';
    btn.className = 'chat-back';
    btn.style.background = 'rgba(243,146,0,0.5)';
    btn.innerHTML = '<i class="fa-solid fa-money-bill-wave"></i>';
    btn.title = 'إرسال عرض سعر';
    btn.onclick = openSendPaymentRequestModal;
    var closeBtn = header.querySelector('.chat-back');
    if (closeBtn && closeBtn.nextSibling) header.insertBefore(btn, closeBtn.nextSibling);
    else header.appendChild(btn);
}

function renderEscrow() {
    document.getElementById('page-escrow').innerHTML = '<div class="card"><p>' + t('loading') + '</p></div>';
    _supabase.from('payment_requests').select('*')
        .eq('client_id', currentUser.id)
        .eq('status', 'paid')
        .eq('payment_method', 'wallet')   // ✅ استثناء التحويل الهاتفي
        .or('is_released.eq.false,is_released.is.null')
        .order('created_at', { ascending: false })
        .then(function(res) {
            var c = '<h2 style="color:var(--primary); margin-bottom:15px;">🔒 أموالي المحجوزة</h2>';
            if (res.data && res.data.length > 0) {
                res.data.forEach(function(pr) {
                    var date = new Date(pr.created_at).toLocaleDateString('ar-EG');
                    c += '<div class="card" style="padding:15px; margin-bottom:10px; border-right:4px solid #f39c12;">' +
                        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                            '<strong style="font-size:18px; color:var(--accent);">' + pr.amount + ' ' + t('currency') + '</strong>' +
                            '<span style="font-size:11px; background:#f39c12; color:white; padding:3px 8px; border-radius:10px;">محجوز لدى الإدارة</span>' +
                        '</div>' +
                        '<p style="font-size:12px; color:#666; margin:10px 0;">' + date + '</p>' +
                        '<button class="btn btn-primary" style="width:100%;" onclick="releaseFunds(\'' + escJs(pr.id) + '\')">🔓 موافق، حرر المبلغ للمزود</button>' +
                    '</div>';
                });
            } else {
                c += '<div class="card"><p style="text-align:center;">لا توجد لديك أموال محجوزة حالياً.</p></div>';
            }
            document.getElementById('page-escrow').innerHTML = c;
        }).catch(handleError);
}

function releaseFunds(requestId) {
    Swal.fire({
        title: 'تحرير المبلغ؟',
        text: 'هل أنت متأكد من إتمام الخدمة وموافقتك على تحويل المبلغ للمزود؟ (لا يمكن التراجع)',
        icon: 'warning', showCancelButton: true,
        confirmButtonText: 'نعم، حرر المبلغ', cancelButtonText: 'إلغاء',
        confirmButtonColor: '#27ae60'
    }).then(function(r) {
        if (!r.isConfirmed) return;
        Swal.fire({ title: 'جاري التحرير...', didOpen: function() { Swal.showLoading(); } });
        
        _supabase.rpc('release_funds_to_provider', { p_request_id: requestId }).then(function(res) {
            if (res.error || !res.data || !res.data.success) {
                return Swal.fire('خطأ', res.error ? res.error.message : (res.data ? res.data.message : 'فشل التحرير'), 'error');
            }
            
            // ✅ تحديث حالة العرض في قاعدة البيانات (لضمان بقائه في السجل)
            _supabase.from('payment_requests')
                .update({ 
                    status: 'completed', 
                    is_released: true,
                    released_at: new Date().toISOString()
                })
                .eq('id', requestId)
                .then(function(updateRes) {
                    if (updateRes.error) {
                        console.warn('[releaseFunds] فشل تحديث السجل:', updateRes.error);
                    }
                    
                    // ✅ تحديث فوري للفقاعة
                    if (!window._prCache) window._prCache = {};
                    window._prCache[requestId] = { status: 'completed', method: 'wallet' };
                    if (typeof updateBubbleUI === 'function') {
                        updateBubbleUI(requestId, 'completed', 'wallet', false);
                    }
                    
                    // ✅ جلب المبلغ + المزود لإرسال رسالة الإثبات
                    _supabase.from('payment_requests').select('amount, provider_id').eq('id', requestId).maybeSingle().then(function(pr) {
                        var amount = (pr.data && pr.data.amount) ? pr.data.amount : 0;
                        var providerId = (pr.data && pr.data.provider_id) ? pr.data.provider_id : currentChatUserId;
                        
                        var textMsg = "✅ تم تحرير مبلغ " + amount + " " + t('currency') + ".\n" +
                                      "المبلغ تحوّل إلى محفظة المزود. شكراً لك!";
                        
                        _supabase.from('messages').insert([{
                            sender_id: currentUser.id,
                            receiver_id: providerId,
                            message: textMsg,
                            message_type: 'text'
                        }]).then(function() {
                            Swal.fire('تم', 'تم تحرير المبلغ للمزود بنجاح', 'success');
                            if (typeof loadChatMessages === 'function') loadChatMessages();
                            if (typeof renderEscrow === 'function') renderEscrow();
                            
                            // ✅ إعادة تحميل سجل العروض إذا كان مفتوحاً
                            if (typeof loadAdminPendingOffers === 'function') {
                                loadAdminPendingOffers();
                            }
                        });
                    });
                });
        }).catch(handleError);
    });
}

// ================= 15. فحص الجلسة =================
function checkSession() {
    _supabase.auth.getSession().then(function(res) {
        if (res.data.session) {
            _supabase.from('profiles').select('*').eq('id', res.data.session.user.id).maybeSingle().then(function(pRes) {
                if (pRes.data) {
                    currentUser = res.data.session.user;
                    userProfile = pRes.data;
                    _supabase.from('platform_settings').select('*').eq('id', 1).maybeSingle().then(function(sRes) {
                        platformSettings = sRes.data || {};
                        setupUI();
                        navTo('home');
                    });
                }
            });
        }
    });

    // ✅ استماع لحدث استعادة كلمة المرور
    _supabase.auth.onAuthStateChange(function(event, session) {
        if (event === 'PASSWORD_RECOVERY') {
            setTimeout(function() { showForcedPasswordChange(); }, 500);
        }
    });
}

// ================= 16. التشغيل النهائي =================
document.addEventListener('DOMContentLoaded', function() {
    var savedTheme = localStorage.getItem('theme') || 'light';
        // إجبار نوافذ التنبيه على الظهور فوق المحادثة
    var swalStyle = document.createElement('style');
    swalStyle.innerHTML = '.swal2-container { z-index: 999999 !important; }';
    document.head.appendChild(swalStyle);
    document.documentElement.setAttribute('data-theme', savedTheme);
    applyTranslations();

    // ✅ فحص رابط إعادة تعيين كلمة المرور
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('reset') === '1') {
        setTimeout(function() {
            _supabase.auth.getSession().then(function(r) {
                if (r.data.session) showForcedPasswordChange();
            });
        }, 800);
    }

    // تمرير أفقي للشريط السفلي
    var navItemEl = document.querySelector('.nav-item');
    if (navItemEl && navItemEl.parentNode) {
        var navParent = navItemEl.parentNode;
        navParent.style.overflowX = 'auto';
        navParent.style.flexWrap = 'nowrap';
        navParent.style.justifyContent = 'flex-start';
        navParent.style.webkitOverflowScrolling = 'touch';
        navParent.style.scrollbarWidth = 'none';
        var styleInject = document.createElement('style');
        styleInject.textContent = '.nav-item { min-width: 60px !important; flex-shrink: 0 !important; } .nav-item span { font-size: 10px !important; white-space: nowrap; } .nav-item::-webkit-scrollbar, nav::-webkit-scrollbar { display: none !important; }';
        document.head.appendChild(styleInject);
    }

    // تحميل cards.js
    if (typeof renderCardsPage !== 'function') {
        var cardsScript = document.createElement('script');
        cardsScript.src = 'cards.js';
        cardsScript.onload = function() {
            if (typeof updateCartBadge === 'function' && currentUser) updateCartBadge();
        };
        document.head.appendChild(cardsScript);
    }

    checkSession();

    // ربط الأزرار
    var btnLogin = document.getElementById('btn-do-login');
    if (btnLogin) btnLogin.addEventListener('click', doLogin);
    var btnSignup = document.getElementById('btn-do-signup');
    if (btnSignup) btnSignup.addEventListener('click', doSignup);
    var linkSignup = document.getElementById('link-to-signup');
    if (linkSignup) linkSignup.addEventListener('click', showSignup);
    var linkLogin = document.getElementById('link-to-login');
    if (linkLogin) linkLogin.addEventListener('click', showLogin);

    // ✅ روابط الاستعادة الجديدة
    var linkForgotPassword = document.getElementById('link-forgot-password');
    if (linkForgotPassword) linkForgotPassword.addEventListener('click', function(e) { e.preventDefault(); showForgotPassword(); });
    var linkForgotEmail = document.getElementById('link-forgot-email');
    if (linkForgotEmail) linkForgotEmail.addEventListener('click', function(e) { e.preventDefault(); showForgotEmail(); });

    // أزرار الثيم واللغة
    var btnLangTop = document.getElementById('btn-lang-top');
    if (btnLangTop) btnLangTop.addEventListener('click', toggleLanguage);
    var btnThemeTop = document.getElementById('btn-theme-top');
    if (btnThemeTop) btnThemeTop.addEventListener('click', toggleTheme);
    var btnLangMain = document.getElementById('btn-lang-main');
    if (btnLangMain) btnLangMain.addEventListener('click', toggleLanguage);
    var btnThemeMain = document.getElementById('btn-theme-main');
    if (btnThemeMain) btnThemeMain.addEventListener('click', toggleTheme);
    var btnProfile = document.getElementById('btn-profile');
    if (btnProfile) btnProfile.addEventListener('click', showProfile);
    var btnLogout = document.getElementById('btn-logout');
    if (btnLogout) btnLogout.addEventListener('click', doLogout);
    var btnNotif = document.getElementById('btn-notifications');
    if (btnNotif) btnNotif.addEventListener('click', showNotifications);
});

// ==========================================
// 1. دالة عرض صفحة السوق الرئيسية
// ==========================================
async function renderMarketplace() {
    var container = document.getElementById('page-marketplace');
    if (!container) return;
    
    container.innerHTML = '<div class="card"><p style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> جاري تحميل السوق...</p></div>';

    // 1. جلب جميع الإعلانات (سواء كانت مفتوحة أو قيد التنفيذ) التي أنا طرف فيها
    var myAdsRes = await _supabase.from('marketplace_ads')
        .select('*')
        .or('user_id.eq.' + currentUser.id + ',buyer_id.eq.' + currentUser.id)
        .neq('status', 'cancelled')
        .order('created_at', { ascending: false });

    // 2. جلب الإعلانات المفتوحة للآخرين (لكي يراها الجميع ويقبلها)
    var allOpenAdsRes = await _supabase.from('marketplace_ads')
        .select('*')
        .eq('status', 'open')
        .neq('user_id', currentUser.id) // لا نجلب إعلاناتي هنا لأنها ستكون في القسم الأول
        .order('created_at', { ascending: false });

    var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-arrows-rotate"></i> سوق الرصيد والخدمات</h2>';
    c += '<button class="btn btn-primary" onclick="showAddMarketplaceAd()" style="margin-bottom:15px;"><i class="fa-solid fa-plus"></i> إضافة إعلان جديد</button>';

    // --- القسم الأول: صفقاتي وإعلاناتي ---
    c += '<div class="card" style="background:#fff8e1; border:1px solid #ffe082; margin-bottom:20px;">';
    c += '<h4 style="margin-bottom:15px; color:#b45309;">💼 صفقاتي وإعلاناتي</h4>';
    
    if (myAdsRes.data && myAdsRes.data.length > 0) {
        myAdsRes.data.forEach(function(ad) {
            var isSeller = ad.user_id === currentUser.id;
            var role = isSeller ? 'بائع (صاحب الإعلان)' : 'مشتري (قابل الإعلان)';
            
            var statusText = '';
            var statusColor = '';
            if (ad.status === 'open') { statusText = '🟢 متوفر (لم يتم قبوله بعد)'; statusColor = '#27ae60'; }
            else if (ad.status === 'pending') { statusText = '⚙️ قيد التنفيذ (بانتظار التسليم)'; statusColor = '#f39c12'; }
            else if (ad.status === 'completed') { statusText = '✅ مكتمل'; statusColor = '#3498db'; }
            else if (ad.status === 'disputed') { statusText = '⚠️ نزاع (بانتظار الإدارة)'; statusColor = '#e74c3c'; }
            
            var typeText = ad.type === 'sell' ? '🔴 بيع' : (ad.type === 'buy' ? '🟢 شراء' : '🔄 استبدال');

            c += '<div style="border:1px solid #ddd; border-radius:10px; padding:15px; margin-bottom:10px; background:#fff;">';
            c += '<div style="display:flex; justify-content:space-between; margin-bottom:5px;">';
            c += '<strong>' + typeText + ' - ' + ad.service_name + '</strong>';
            c += '<span style="font-weight:bold; color:var(--accent);">' + (ad.type === 'swap' ? 'تبادل' : ad.price + ' د.ل') + '</span>';
            c += '</div>';
            c += '<div style="font-size:12px; color:#666; margin-bottom:8px;">دوري: <b>' + role + '</b></div>';
            c += '<div style="font-size:12px; font-weight:bold; color:' + statusColor + ';">' + statusText + '</div>';
            
            // أزرار التحكم في الصفقة (قيد التنفيذ)
            if (ad.status === 'pending') {
                c += '<div style="display:flex; gap:5px; margin-top:10px; flex-wrap:wrap;">';
                if (!isSeller) {
                    c += '<button class="btn btn-accent btn-sm" onclick="completeTrade(\'' + ad.id + '\')" style="flex:1;">تأكيد الاستلام</button>';
                }
                c += '<button class="btn btn-danger btn-sm" onclick="openDispute(\'' + ad.id + '\')" style="flex:1;">⚠️ فتح نزاع</button>';
                c += '</div>';
            }
            // زر الدخول لغرفة النزاع (إذا كان النزاع مفتوحاً)
            if (ad.status === 'disputed') {
                c += '<button class="btn btn-danger btn-sm" onclick="renderDisputeRoom(\'' + ad.id + '\', false)" style="margin-top:10px; width:100%;">الدخول إلى غرفة النزاع</button>';
            }
            c += '</div>';
        });
    } else {
        c += '<p style="text-align:center; color:#999;">لا توجد لديك إعلانات أو صفقات حالياً.</p>';
    }
    c += '</div>';

    // --- القسم الثاني: الإعلانات المتاحة للآخرين ---
    c += '<div class="card"><h4 style="margin-bottom:15px;">🌍 الإعلانات المتاحة (من مستخدمين آخرين):</h4><div>';
    
    if (allOpenAdsRes.data && allOpenAdsRes.data.length > 0) {
        allOpenAdsRes.data.forEach(function(ad) {
            var typeText = ad.type === 'sell' ? '🔴 بيع' : (ad.type === 'buy' ? '🟢 شراء' : '🔄 استبدال');
            var commission = (ad.type === 'swap') ? (ad.amount * 0.01) : (ad.price * 0.01);
            var netAmount = ad.price - commission;

            c += '<div style="border:1px solid #ddd; border-radius:10px; padding:15px; margin-bottom:10px; background:#f9f9f9;">';
            c += '<div style="display:flex; justify-content:space-between; margin-bottom:10px;">';
            c += '<strong>' + typeText + ' - ' + ad.service_name + '</strong>';
            c += '<span style="font-weight:bold; color:var(--accent);">' + (ad.type === 'swap' ? 'تبادل' : ad.price + ' د.ل') + '</span>';
            c += '</div>';
            c += '<div style="font-size:13px; margin-bottom:10px;">';
            c += '<div>الكمية: <b>' + ad.amount + '</b></div>';
            if (ad.type === 'swap') c += '<div>مطلوب استبداله بـ: <b>' + ad.target_item + '</b></div>';
            else c += '<div>صافي المبلغ للبائع: <b>' + netAmount.toFixed(2) + ' د.ل</b></div>';
            c += '<div>طريقة التسليم: <b>' + ad.delivery_method + '</b></div>';
            c += '</div>';
            c += '<button class="btn btn-accent btn-sm" onclick="acceptMarketplaceAd(\'' + ad.id + '\')" style="width:100%;">قبول الإعلان</button>';
            c += '</div>';
        });
    } else {
        c += '<p style="text-align:center; color:#999;">لا توجد إعلانات متاحة من مستخدمين آخرين حالياً.</p>';
    }
    c += '</div></div>';
    
    container.innerHTML = c;
}

// دالة تأكيد الاستلام (من قبل المشتري)
async function completeTrade(id) {
    var confirm = await Swal.fire({
        title: 'تأكيد الاستلام',
        text: 'هل أنت متأكد أنك استلمت الخدمة/الرصيد؟ سيتم تحرير المبلغ للبائع.',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'نعم، استلمت',
        cancelButtonText: 'لم أستلم بعد'
    });
    if (!confirm.isConfirmed) return;

    Swal.fire({ title: 'جاري تحرير المبلغ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    var res = await _supabase.rpc('complete_marketplace_ad', { p_ad_id: id });
    if (res.error) {
        Swal.fire('خطأ', res.error.message, 'error');
    } else {
        Swal.fire('تم', 'تم تحرير المبلغ للبائع بنجاح.', 'success');
        renderMarketplace(); // تحديث السوق
    }
}

// ==========================================
// 2. دالة فتح نافذة إضافة الإعلان (البيع، الشراء، الاستبدال)
// ==========================================
function showAddMarketplaceAd() {
    // ✅ التحقق من التجميد
    if (userProfile && userProfile.can_transfer === false) {
        return Swal.fire('🚫 حسابك مجمد', 'لا يمكنك إجراء أي عمليات مالية أثناء وجود نزاع مفتوح. يرجى الانتظار حتى تتدخل الإدارة.', 'error');
    }

    Swal.fire({
        title: 'إضافة إعلان جديد',
        html:
            '<select id="swal-ad-type" class="swal2-input" onchange="toggleMarketplaceFields()">' +
                '<option value="sell">أريد البيع</option>' +
                '<option value="buy">أريد الشراء</option>' +
                '<option value="swap">أريد الاستبدال</option>' +
            '</select>' +
            '<input id="swal-ad-service" class="swal2-input" placeholder="اسم الخدمة (مثلاً: رصيد LNET)">' +
            '<input id="swal-ad-amount" class="swal2-input" type="number" placeholder="الكمية (مثلاً: 100)" oninput="calculateAdCommission()">' +
            '<div id="price-container">' +
                '<input id="swal-ad-price" class="swal2-input" type="number" placeholder="السعر (بالدينار)" oninput="calculateAdCommission()">' +
            '</div>' +
            '<div id="target-container" style="display:none;">' +
                '<input id="swal-ad-target" class="swal2-input" placeholder="ماذا تريد مقابلها؟ (مثلاً: رصيد المدار)">' +
            '</div>' +
            '<select id="swal-ad-delivery" class="swal2-input">' +
                '<option value="داخل المنصة">داخل المنصة</option>' +
                '<option value="خارج المنصة (مصرفي)">خارج المنصة (مصرفي)</option>' +
                '<option value="كاش (مقابل وجه لوجه)">كاش (مقابل وجه لوجه)</option>' +
            '</select>' +
            '<div id="commission-display" style="background:#e8f5e9; padding:10px; border-radius:8px; margin-top:10px; font-size:13px; color:#2e7d32; text-align:right;">' +
                'عمولة المنصة (1%): <b>0.00</b> د.ل<br>الصافي لك: <b>0.00</b> د.ل' +
            '</div>',
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'نشر الإعلان',
        cancelButtonText: 'تراجع',
        preConfirm: () => {
            var type = document.getElementById('swal-ad-type').value;
            var service = document.getElementById('swal-ad-service').value.trim();
            var amount = parseFloat(document.getElementById('swal-ad-amount').value);
            var price = parseFloat(document.getElementById('swal-ad-price').value) || 0;
            var target = document.getElementById('swal-ad-target').value.trim();
            var delivery = document.getElementById('swal-ad-delivery').value;

            if (!service || !amount || (type !== 'swap' && !price)) {
                Swal.showValidationMessage('يرجى ملء جميع الحقول المطلوبة');
                return false;
            }
            return { type, service, amount, price, target, delivery };
        }
    }).then(async (result) => {
        if (result.isConfirmed) {
            var data = result.value;
            Swal.fire({ title: 'جاري النشر...', didOpen: function() { Swal.showLoading(); } });

            var res = await _supabase.rpc('create_marketplace_ad', {
                p_type: data.type,
                p_service_name: data.service,
                p_amount: data.amount,
                p_price: data.price,
                p_target_item: data.target,
                p_delivery_method: data.delivery
            });

            if (res.error) {
                Swal.fire('خطأ', res.error.message, 'error');
            } else {
                Swal.fire('تم', 'تم نشر الإعلان بنجاح', 'success');
                renderMarketplace(); // تحديث السوق
            }
        }
    });
}

// دالة مساعدة لتبديل الحقول وحساب العمولة
function toggleMarketplaceFields() {
    var type = document.getElementById('swal-ad-type').value;
    var priceCont = document.getElementById('price-container');
    var targetCont = document.getElementById('target-container');
    
    if (type === 'swap') {
        priceCont.style.display = 'none';
        targetCont.style.display = 'block';
    } else {
        priceCont.style.display = 'block';
        targetCont.style.display = 'none';
    }
    calculateAdCommission();
}

function calculateAdCommission() {
    var type = document.getElementById('swal-ad-type').value;
    var amount = parseFloat(document.getElementById('swal-ad-amount').value) || 0;
    var price = parseFloat(document.getElementById('swal-ad-price').value) || 0;
    
    var baseValue = (type === 'swap') ? amount : price;
    var commission = baseValue * 0.01;
    var net = (type === 'swap') ? 'لا يوجد' : (price - commission).toFixed(2) + ' د.ل';

    var display = document.getElementById('commission-display');
    if (display) {
        display.innerHTML = 'عمولة المنصة (1%): <b>' + commission.toFixed(2) + ' د.ل</b><br>الصافي لك: <b>' + net + '</b>';
    }
}

// ==========================================
// 3. دالة قبول الإعلان (بدء الصفقة)
// ==========================================
async function acceptMarketplaceAd(id) {
    // ✅ التحقق من التجميد
    if (userProfile && userProfile.can_transfer === false) {
        return Swal.fire('🚫 حسابك مجمد', 'لا يمكنك إجراء أي عمليات مالية أثناء وجود نزاع مفتوح. يرجى الانتظار حتى تتدخل الإدارة.', 'error');
    }

    var confirm = await Swal.fire({
        title: 'تأكيد قبول الإعلان',
        text: 'سيتم حجز المبلغ المطلوب من محفظتك حتى يتم تأكيد الاستلام. هل أنت متأكد؟',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، اقبل',
        cancelButtonText: 'تراجع'
    });
    if (!confirm.isConfirmed) return;

    Swal.fire({ title: 'جاري حجز المبلغ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    var res = await _supabase.rpc('accept_marketplace_ad', { p_ad_id: id });
    
    if (res.error) {
        Swal.fire('فشل القبول', res.error.message, 'error');
    } else {
        Swal.fire('تم', 'تم حجز المبلغ. يرجى التنسيق مع الطرف الآخر للتسليم.', 'success');
        renderMarketplace();
    }
}

// دالة فتح النزاع
async function openDispute(id) {
    var confirm = await Swal.fire({
        title: 'فتح نزاع',
        html: 'سيتم خصم <b>1 د.ل</b> من رصيدك، وتجميد حساب الطرفين بالكامل حتى تتدخل الإدارة.<br>هل أنت متأكد؟',
        icon: 'warning', showCancelButton: true, confirmButtonText: 'نعم، افتح نزاع', cancelButtonText: 'تراجع', confirmButtonColor: '#e74c3c'
    });
    if (!confirm.isConfirmed) return;

    Swal.fire({ title: 'جاري فتح النزاع...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
    var res = await _supabase.rpc('open_trade_dispute', { p_ad_id: id });
    
    if (res.error) Swal.fire('خطأ', res.error.message, 'error');
    else {
        Swal.fire('تم', 'تم فتح النزاع، يرجى التوجه للمحادثة لحل المشكلة.', 'success');
        renderMarketplace();
    }
}

// دالة عرض غرفة النزاع
async function renderDisputeRoom(adId, isAdminView) {
    // ✅ التحقق التلقائي: إذا كان المستخدم الحالي مديراً، اجعل isAdminView = true
    if (userProfile && userProfile.role === 'admin') {
        isAdminView = true;
    }

    // جلب تفاصيل الصفقة
    var adRes = await _supabase.from('marketplace_ads').select('*').eq('id', adId).single();
    var ad = adRes.data;

    // جلب أسماء الأطراف
    var sellerRes = await _supabase.from('profiles').select('full_name').eq('id', ad.user_id).single();
    var buyerRes = await _supabase.from('profiles').select('full_name').eq('id', ad.buyer_id).single();
    
    var sellerName = sellerRes.data ? sellerRes.data.full_name : 'البائع';
    var buyerName = buyerRes.data ? buyerRes.data.full_name : 'المشتري';

    // تحديد حالة النزاع
    var statusText = ad.status === 'disputed' ? '⚠️ نزاع قائم' : (ad.status === 'completed' ? '✅ تم فك النزاع (تحرير للبائع)' : (ad.status === 'cancelled' ? '↩️ تم فك النزاع (إرجاع للمشتري)' : 'مكتمل'));
    var statusColor = ad.status === 'disputed' ? '#e74c3c' : '#27ae60';

    var headerTitle = isAdminView ? 'غرفة النزاع (إدارة)' : 'غرفة النزاع';
    
    // حذف أي شاشة دردشة سابقة مفتوحة
    var existingRoom = document.getElementById('dispute-room-overlay');
    if (existingRoom) existingRoom.remove();

    var c = '<div id="dispute-room-overlay" style="position:fixed; top:0; left:0; right:0; bottom:0; background:#fff; z-index:9999; display:flex; flex-direction:column;">';
    
    // الهيدر
    c += '<div style="background:var(--primary); color:white; padding:15px; display:flex; align-items:center; gap:10px;">';
    c += '<button onclick="closeDisputeRoom(\'' + isAdminView + '\')" style="background:transparent; border:none; color:white; font-size:20px;"><i class="fa-solid fa-arrow-right"></i></button>';
    c += '<div style="flex:1;">';
    c += '<h4 style="margin:0;">' + headerTitle + ' - ' + ad.service_name + '</h4>';
    c += '<span style="font-size:12px; opacity:0.9;">البائع: ' + sellerName + ' | المشتري: ' + buyerName + '</span>';
    c += '</div>';
    c += '</div>';

    // شريط الحالة والتفاصيل
    c += '<div style="padding:10px; background:#f9f9f9; border-bottom:1px solid #ddd; text-align:center; font-size:13px;">';
    c += 'المبلغ المعلق: <b>' + ad.price + ' د.ل</b> | الحالة: <b style="color:' + statusColor + ';">' + statusText + '</b>';
    c += '</div>';

    // منطقة الرسائل
    c += '<div id="dispute-messages" style="flex:1; overflow-y:auto; padding:15px; background:#e5ddd5; display:flex; flex-direction:column;"></div>';

    // منطقة الإدخال (تظهر فقط إذا كان النزاع قائماً)
    if (ad.status === 'disputed') {
        c += '<div style="padding:10px; background:#fff; display:flex; gap:5px; border-top:1px solid #ddd;">';
        c += '<input type="text" id="dispute-input" placeholder="اكتب رسالتك..." style="flex:1; margin:0; border-radius:20px;">';
        c += '<button class="btn btn-primary" onclick="sendDisputeMessage(\'' + adId + '\')" style="width:50px; margin:0; border-radius:50%;"><i class="fa-solid fa-paper-plane"></i></button>';
        c += '</div>';
    }

    // ✅ أزرار المدير (تظهر دائماً للمدير إذا كان النزاع قائماً)
    if (isAdminView && ad.status === 'disputed') {
        c += '<div style="padding:10px; background:#fff; border-top:1px solid #ddd; display:flex; gap:5px;">';
        c += '<button class="btn btn-primary btn-sm" onclick="resolveDispute(\'' + adId + '\', \'release_to_seller\')" style="flex:1;">تحرير للبائع</button>';
        c += '<button class="btn btn-danger btn-sm" onclick="resolveDispute(\'' + adId + '\', \'refund_buyer\')" style="flex:1;">إرجاع للمشتري</button>';
        c += '</div>';
    }

    c += '</div>';
    
    document.body.insertAdjacentHTML('beforeend', c);
    loadDisputeMessages(adId, ad.user_id, ad.buyer_id);
}

// دالة إغلاق الغرفة
function closeDisputeRoom(isAdminView) {
    var room = document.getElementById('dispute-room-overlay');
    if (room) room.remove();
    
    if (isAdminView === 'true' || isAdminView === true) {
        if (typeof loadAdminDisputes === 'function') loadAdminDisputes();
        if (typeof renderAdmin === 'function') renderAdmin(); // لتحديث لوحة الإدارة
    } else {
        renderMarketplace();
    }
}

// إرسال رسالة في النزاع
async function sendDisputeMessage(adId) {
    var input = document.getElementById('dispute-input');
    var msg = input.value.trim();
    if (!msg) return;
    
    input.value = '';
    
    await _supabase.from('dispute_messages').insert([{ ad_id: adId, sender_id: currentUser.id, message: msg }]);
    
    // إعادة تحميل الرسائل (نحتاج لتمرير sellerId و buyerId مرة أخرى أو جلبهم)
    var adRes = await _supabase.from('marketplace_ads').select('user_id, buyer_id').eq('id', adId).single();
    if (adRes.data) {
        loadDisputeMessages(adId, adRes.data.user_id, adRes.data.buyer_id);
    }
}

// تحميل رسائل النزاع
async function loadDisputeMessages(adId, sellerId, buyerId) {
    var box = document.getElementById('dispute-messages');
    if (!box) return;

    // جلب الرسائل
    var res = await _supabase.from('dispute_messages').select('*').eq('ad_id', adId).order('created_at', { ascending: true });
    
    // جلب أسماء المرسلين
    var senderIds = [...new Set(res.data.map(m => m.sender_id))];
    var profilesRes = await _supabase.from('profiles').select('id, full_name, role').in('id', senderIds);
    var profiles = {};
    if (profilesRes.data) profilesRes.data.forEach(p => profiles[p.id] = p);

    box.innerHTML = '';
    res.data.forEach(function(m) {
        var isMe = m.sender_id === currentUser.id;
        var senderProfile = profiles[m.sender_id];
        
        var senderName = senderProfile ? senderProfile.full_name : 'مستخدم';
        var senderRole = '';
        
        // تحديد الدور
        if (senderProfile && senderProfile.role === 'admin') {
            senderRole = ' (الإدارة)';
        } else if (m.sender_id === sellerId) {
            senderRole = ' (البائع)';
        } else if (m.sender_id === buyerId) {
            senderRole = ' (المشتري)';
        }

        var align = isMe ? 'flex-start' : 'flex-end';
        var bgColor = isMe ? '#dcf8c6' : '#fff';
        var nameColor = (senderProfile && senderProfile.role === 'admin') ? '#e74c3c' : '#1e7d22';

        box.innerHTML += '<div style="align-self:' + align + '; max-width:85%; margin-bottom:10px;">';
        box.innerHTML += '<div style="font-size:11px; color:' + nameColor + '; margin-bottom:3px; font-weight:bold;">' + escHtml(senderName) + senderRole + '</div>';
        box.innerHTML += '<div style="background:' + bgColor + '; padding:8px 12px; border-radius:10px; box-shadow:0 1px 2px rgba(0,0,0,0.1); font-size:14px;">' + escHtml(m.message) + '</div>';
        box.innerHTML += '</div>';
    });
    box.scrollTop = box.scrollHeight;
}

// حل النزاع من قبل المدير
async function resolveDispute(adId, resolution) {
    var confirm = await Swal.fire({ title: 'تأكيد القرار', text: 'هل أنت متأكد من هذا القرار؟', icon: 'warning', showCancelButton: true });
    if (!confirm.isConfirmed) return;

    var res = await _supabase.rpc('resolve_trade_dispute', { p_ad_id: adId, p_resolution: resolution });
    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');

    Swal.fire('تم', 'تم حل النزاع وإغلاق الغرفة.', 'success');
    document.querySelector('div[style*="position:fixed"]').remove(); // إغلاق الشاشة
    renderMarketplace(); // العودة للسوق
}

// دالة عرض النزاعات في لوحة الإدارة (ستضاف لتبويب النزاعات)
async function loadAdminDisputes() {
    var box = document.getElementById('admin-disputes-list');
    if (!box) return;
    box.innerHTML = '<p>جاري التحميل...</p>';

    var res = await _supabase.from('marketplace_ads').select('*').eq('status', 'disputed');
    if (!res.data || res.data.length === 0) {
        box.innerHTML = '<p style="text-align:center;">لا توجد نزاعات حالياً.</p>'; return;
    }

    var html = '';
    res.data.forEach(function(ad) {
        html += '<div class="card" style="padding:15px; margin-bottom:10px;">';
        html += '<strong>' + ad.service_name + '</strong> | المبلغ: ' + ad.price + ' د.ل<br>';
        html += '<button class="btn btn-danger btn-sm" onclick="renderDisputeRoom(\'' + ad.id + '\', true)" style="margin-top:10px; width:100%;">فتح غرفة النزاع</button>';
        html += '</div>';
    });
    box.innerHTML = html;
}

// دالة تشغيل الاستماع للتحديثات الفورية (Realtime)
function startMarketplaceRealtime() {
    // إزالة أي اشتراك قديم لتجنب التكرار
    if (window.marketplaceChannel) {
        _supabase.removeChannel(window.marketplaceChannel);
    }

    // الاشتراك في تغييرات جدول marketplace_ads
    window.marketplaceChannel = _supabase.channel('marketplace-updates')
        .on('postgres_changes', { 
            event: 'UPDATE', 
            schema: 'public', 
            table: 'marketplace_ads' 
        }, function(payload) {
            var updatedAd = payload.new;
            
            // إذا كان المستخدم الحالي طرفاً في هذه الصفقة
            if (updatedAd.user_id === currentUser.id || updatedAd.buyer_id === currentUser.id) {
                
                // إذا تم حل النزاع (تم فك التجميد)
                if (updatedAd.status === 'completed' || updatedAd.status === 'cancelled') {
                    Swal.fire({
                        title: '✅ تم فك التجميد',
                        text: 'تم حل النزاع من قبل الإدارة. تم فك التجميد عن حسابك.',
                        icon: 'success',
                        confirmButtonText: 'حسناً'
                    }).then(function() {
                        // إعادة تحميل البيانات لتحديث حالة الحساب
                        location.reload(); 
                    });
                }
                
                // تحديث شاشة السوق إذا كان المستخدم واقفاً عليها
                if (document.getElementById('page-marketplace').classList.contains('hidden') === false) {
                    renderMarketplace();
                }
            }
        })
        .subscribe();
}

// ==========================================
// 1. دالة عرض صفحة السائق (حسب حالته)
// ==========================================
async function renderDriverPage() {
    var container = document.getElementById('page-driver');
    if (!container) return;
    
    container.innerHTML = '<div class="card"><p style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> جاري التحميل...</p></div>';

    var res = await _supabase.from('drivers').select('*').eq('user_id', currentUser.id).maybeSingle();
    var driver = res.data;

    var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-car"></i> لوحة تحكم السائق</h2>';

    if (!driver) {
        c += '<div class="card">';
        c += '<h4>انضم كسائق</h4>';
        c += '<p style="font-size:13px; color:#666; margin-bottom:15px;">لبدء العمل، يرجى رفع المستندات المطلوبة.</p>';
        c += '<label>موديل السيارة:</label><input type="text" id="d-car-model" placeholder="مثلاً: هيونداي أكسنت">';
        c += '<label>رقم اللوحة:</label><input type="text" id="d-car-plate" placeholder="مثلاً: 12345 أ ب">';
        c += '<label>سعر الكيلو (د.ل):</label><input type="number" id="d-price-km" value="1.00" step="0.5">';
        c += '<label>صورة السيارة:</label><input type="file" id="d-car-img" accept="image/*">';
        c += '<label>صورة رخصة القيادة:</label><input type="file" id="d-license-img" accept="image/*">';
        c += '<button class="btn btn-primary" onclick="submitDriverApplication()" style="margin-top:15px;">إرسال الطلب للمراجعة</button>';
        c += '</div>';
    } else {
        var statusText = driver.status === 'pending' ? '⏳ بانتظار المراجعة' : (driver.status === 'approved' ? '✅ مقبول (نشط)' : '❌ مرفوض');
        var statusColor = driver.status === 'pending' ? '#f39c12' : (driver.status === 'approved' ? '#27ae60' : '#e74c3c');
        
        c += '<div class="card">';
        c += '<h4>حالة الحساب: <span style="color:' + statusColor + ';">' + statusText + '</span></h4>';
        c += '<p>موديل السيارة: <b>' + driver.car_model + '</b></p>';
        c += '<p>سعر الكيلو: <b>' + driver.price_per_km + ' د.ل</b></p>';
        
        if (driver.status === 'approved') {
            c += '<div id="active-ride-container" style="margin-top:15px; border-top:1px solid #ddd; padding-top:15px;">';
            c += '<h4 style="color:var(--accent);">🚕 رحلتي الحالية:</h4>';
            c += '<div id="active-ride">جاري التحميل...</div>';
            c += '</div>';

            c += '<div id="available-rides-container" style="margin-top:15px; border-top:1px solid #ddd; padding-top:15px;">';
            c += '<h4 style="color:var(--primary);">📋 الطلبات المتاحة:</h4>';
            c += '<div id="available-rides">جاري تحميل الطلبات...</div>';
            c += '</div>';
        }
        c += '</div>';
    }

    container.innerHTML = c;
    
    if (driver && driver.status === 'approved') {
        loadActiveRide();
        loadAvailableRides();
    }
}

// دالة جلب الرحلة النشطة للسائق
async function loadActiveRide() {
    var box = document.getElementById('active-ride');
    var availableBox = document.getElementById('available-rides-container');
    if (!box) return;

    // جلب الرحلة التي قبلها السائق ولم تكتمل بعد
    var res = await _supabase.from('rides')
        .select('*')
        .eq('driver_id', currentUser.id)
        .in('status', ['accepted', 'in_progress'])
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

    if (!res.data) {
        box.innerHTML = '<p style="text-align:center; color:#999;">لا توجد رحلة نشطة حالياً.</p>';
        if (availableBox) availableBox.style.display = 'block'; // إظهار الطلبات المتاحة
        return;
    }

    var ride = res.data;
    var html = '';
    html += '<div class="card" style="padding:15px; border-right:4px solid var(--accent); background:#fff8e1;">';
    html += '<span style="font-size:12px;">من: ' + escHtml(ride.start_location) + '</span><br>';
    html += '<span style="font-size:12px;">إلى: ' + escHtml(ride.end_location) + '</span><br>';
    html += '<span style="font-size:14px;">المسافة: <b>' + ride.distance_km + ' كم</b> | السعر: <b>' + ride.price + ' د.ل</b></span><br>';
    
    // ✅ زر تتبع موقع الراكب
    html += '<button class="btn btn-accent" onclick="showLiveTracking(\'' + ride.id + '\', true)" style="margin-top:10px; width:100%;">📍 تتبع موقع الراكب</button>';

    if (ride.status === 'accepted') {
        html += '<button class="btn btn-primary" onclick="startRide(\'' + ride.id + '\')" style="margin-top:10px; width:100%;">بدء الرحلة</button>';
    } else if (ride.status === 'in_progress') {
        html += '<button class="btn btn-primary" onclick="completeRide(\'' + ride.id + '\')" style="margin-top:10px; width:100%;">إنهاء الرحلة</button>';
    }
    
    html += '</div>';
    box.innerHTML = html;
    
    if (availableBox) availableBox.style.display = 'none'; // إخفاء الطلبات المتاحة حتى تنتهي الرحلة
}

// دالة بدء الرحلة
async function startRide(rideId) {
    Swal.fire({ title: 'جاري بدء الرحلة...', didOpen: function() { Swal.showLoading(); } });
    var res = await _supabase.from('rides').update({ status: 'in_progress' }).eq('id', rideId);
    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
    Swal.fire('تم', 'بدأت الرحلة!', 'success');
    renderDriverPage();
}

// دالة إنهاء الرحلة
async function completeRide(rideId) {
    Swal.fire({ title: 'جاري إنهاء الرحلة...', didOpen: function() { Swal.showLoading(); } });
    var res = await _supabase.from('rides').update({ status: 'completed' }).eq('id', rideId);
    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
    // ✅ أوقف تتبع موقع السائق — انتهت الرحلة
    stopDriverTracking();
    Swal.fire('تم', 'تم إنهاء الرحلة! بانتظار تأكيد الراكب.', 'success');
    renderDriverPage();
}

// دالة جلب الطلبات المتاحة
async function loadAvailableRides() {
    var box = document.getElementById('available-rides');
    if (!box) return;

    var res = await _supabase.from('rides').select('*').eq('status', 'pending').order('created_at', { ascending: false });

    if (!res.data || res.data.length === 0) {
        box.innerHTML = '<p style="text-align:center; color:#999;">لا توجد طلبات متاحة حالياً.</p>';
        return;
    }

    var html = '';
    res.data.forEach(function(ride) {
        html += '<div class="card" style="padding:15px; margin-bottom:10px; border-right:4px solid var(--accent);">';
        html += '<strong>نوع الرحلة: ' + (ride.ride_type === 'taxi' ? '🚕 تاكسي' : '📦 توصيل') + '</strong><br>';
        html += '<span style="font-size:12px;">من: ' + escHtml(ride.start_location) + '</span><br>';
        html += '<span style="font-size:12px;">إلى: ' + escHtml(ride.end_location) + '</span><br>';
        html += '<span style="font-size:14px;">المسافة: <b>' + ride.distance_km + ' كم</b></span><br>';
        html += '<span style="font-size:16px; color:var(--accent);">السعر: <b>' + ride.price + ' د.ل</b></span><br>';
        html += '<button class="btn btn-accent btn-sm" onclick="acceptRide(\'' + ride.id + '\')" style="margin-top:10px; width:100%;">قبول الرحلة</button>';
        html += '</div>';
    });
    box.innerHTML = html;
}

// دالة قبول الرحلة
async function acceptRide(rideId) {
    var confirm = await Swal.fire({
        title: 'قبول الرحلة',
        text: 'هل أنت متأكد من قبول هذه الرحلة؟ سيتم حجز المبلغ من الراكب.',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'نعم، اقبل',
        cancelButtonText: 'تراجع'
    });
    if (!confirm.isConfirmed) return;

    Swal.fire({ title: 'جاري القبول وحجز المبلغ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    try {
        // 1. جلب تفاصيل الرحلة
        var rideRes = await _supabase.from('rides').select('*').eq('id', rideId).single();
        if (rideRes.error || !rideRes.data) throw new Error('لم يتم العثور على الرحلة');
        var ride = rideRes.data;

        // 2. جلب محفظة الراكب والتأكد من الرصيد
        var walletRes = await _supabase.from('wallets').select('*').eq('user_id', ride.client_id).single();
        if (walletRes.error || !walletRes.data) throw new Error('محفظة الراكب غير موجودة');
        var wallet = walletRes.data;
        
        if (Number(wallet.balance) < Number(ride.price)) {
            throw new Error('رصيد الراكب غير كافٍ لإتمام هذه الرحلة');
        }

        // 3. خصم المبلغ من المتاح وإضافته للمعلق (حجز)
        var updateWallet = await _supabase.from('wallets').update({
            balance: Number(wallet.balance) - Number(ride.price),
            pending_balance: Number(wallet.pending_balance || 0) + Number(ride.price)
        }).eq('id', wallet.id);

        if (updateWallet.error) throw new Error(updateWallet.error.message);

        // ✅ احصل على موقع السائق الحالي
        var driverLat = null, driverLng = null;
        try {
            var pos = await new Promise(function(resolve, reject) {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000, enableHighAccuracy: true });
            });
            driverLat = pos.coords.latitude;
            driverLng = pos.coords.longitude;
        } catch (geoErr) {
            console.warn('[geo]', geoErr);
        }

        // 4. تحديث حالة الرحلة + حفظ موقع السائق ونقطة بدايته
        var updateRide = await _supabase.from('rides').update({
            status: 'accepted',
            driver_id: currentUser.id,
            driver_lat: driverLat,
            driver_lng: driverLng,
            start_lat: driverLat,
            start_lng: driverLng
        }).eq('id', rideId);

        if (updateRide.error) {
            // تراجع عن الخصم في حال فشل تحديث الرحلة
            await _supabase.from('wallets').update({
                balance: Number(wallet.balance),
                pending_balance: Number(wallet.pending_balance || 0)
            }).eq('id', wallet.id);
            throw new Error(updateRide.error.message);
        }

        // ✅ ابدأ تتبع موقع السائق تلقائياً
        startDriverTracking(rideId);

        Swal.fire('تم', 'تم قبول الرحلة وحجز المبلغ بنجاح! يرجى التوجه للراكب.', 'success');
        renderDriverPage();

    } catch (err) {
        Swal.fire('فشل القبول', err.message, 'error');
    }
}

// ✅ تتبع موقع السائق — إرسال الموقع تلقائياً كل 5 ثوانٍ
var driverWatchId = null;
var driverTrackingInterval = null;

function startDriverTracking(rideId) {
    // أوقف أي تتبع سابق
    stopDriverTracking();

    if (!navigator.geolocation) {
        console.warn('[tracking] geolocation غير مدعوم');
        return;
    }

    // استخدم watchPosition — يتحدث تلقائياً عند تحرك السائق
    driverWatchId = navigator.geolocation.watchPosition(
        function(pos) {
            var lat = pos.coords.latitude;
            var lng = pos.coords.longitude;
            // حدّث الموقع في Supabase
            _supabase.from('rides').update({
                driver_lat: lat,
                driver_lng: lng
            }).eq('id', rideId).then(function(res) {
                if (res.error) console.warn('[tracking update]', res.error);
            });
        },
        function(err) {
            console.warn('[tracking geo]', err);
        },
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
    );
}

function stopDriverTracking() {
    if (driverWatchId !== null) {
        navigator.geolocation.clearWatch(driverWatchId);
        driverWatchId = null;
    }
}

// ✅ تتبع موقع الزبون — إرسال الموقع تلقائياً
var clientWatchId = null;

function startClientTracking(rideId) {
    stopClientTracking();

    if (!navigator.geolocation) {
        console.warn('[tracking] geolocation غير مدعوم');
        return;
    }

    clientWatchId = navigator.geolocation.watchPosition(
        function(pos) {
            var lat = pos.coords.latitude;
            var lng = pos.coords.longitude;
            _supabase.from('rides').update({
                client_lat: lat,
                client_lng: lng
            }).eq('id', rideId).then(function(res) {
                if (res.error) console.warn('[client tracking update]', res.error);
            });
        },
        function(err) {
            console.warn('[client tracking geo]', err);
        },
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
    );
}

function stopClientTracking() {
    if (clientWatchId !== null) {
        navigator.geolocation.clearWatch(clientWatchId);
        clientWatchId = null;
    }
}

// ==========================================
// 2. دالة إرسال طلب الانضمام كسائق
// ==========================================
async function submitDriverApplication() {
    var carModel = document.getElementById('d-car-model').value.trim();
    var carPlate = document.getElementById('d-car-plate').value.trim();
    var priceKm = parseFloat(document.getElementById('d-price-km').value);
    var carImgFile = document.getElementById('d-car-img').files[0];
    var licenseImgFile = document.getElementById('d-license-img').files[0];

    if (!carModel || !carPlate || !priceKm || !carImgFile || !licenseImgFile) {
        return Swal.fire('تنبيه', 'يرجى ملء جميع الحقول ورفع الصور', 'warning');
    }

    Swal.fire({ title: 'جاري رفع البيانات...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    try {
        // رفع صورة السيارة
        var carFileName = 'car_' + currentUser.id + '_' + Date.now() + '.' + carImgFile.name.split('.').pop();
        var carUpload = await _supabase.storage.from('drivers_docs').upload(carFileName, carImgFile);
        if (carUpload.error) throw new Error('فشل رفع صورة السيارة: ' + carUpload.error.message);
        var carUrl = _supabase.storage.from('drivers_docs').getPublicUrl(carFileName).data.publicUrl;

        // رفع صورة الرخصة
        var licFileName = 'license_' + currentUser.id + '_' + Date.now() + '.' + licenseImgFile.name.split('.').pop();
        var licUpload = await _supabase.storage.from('drivers_docs').upload(licFileName, licenseImgFile);
        if (licUpload.error) throw new Error('فشل رفع صورة الرخصة: ' + licUpload.error.message);
        var licUrl = _supabase.storage.from('drivers_docs').getPublicUrl(licFileName).data.publicUrl;

        // حفظ البيانات في جدول السائقين
        var dbRes = await _supabase.from('drivers').insert([{
            user_id: currentUser.id,
            car_model: carModel,
            car_plate: carPlate,
            car_image_url: carUrl,
            license_image_url: licUrl,
            price_per_km: priceKm,
            status: 'pending'
        }]);

        if (dbRes.error) throw new Error(dbError.message);

        Swal.fire('تم', 'تم إرسال طلبك بنجاح. يرجى الانتظار حتى توافق الإدارة.', 'success');
        renderDriverPage();

    } catch (err) {
        Swal.fire('خطأ', err.message, 'error');
    }
}

// دالة عرض السائقين في لوحة الإدارة
async function loadAdminDrivers() {
    var container = document.getElementById('admin-drivers-list');
    if (!container) return;
    
    container.innerHTML = '<p style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> جاري التحميل...</p>';

    // جلب السائقين الذين حالتهم "pending" (بانتظار الموافقة)
    var res = await _supabase.from('drivers').select('*').eq('status', 'pending').order('created_at', { ascending: false });

    if (res.error) {
        container.innerHTML = '<p style="color:red;">حدث خطأ: ' + res.error.message + '</p>';
        return;
    }

    if (!res.data || res.data.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#999;">لا توجد طلبات انضمام جديدة.</p>';
        return;
    }

    var html = '';
    res.data.forEach(function(driver) {
        html += '<div class="card" style="padding:15px; margin-bottom:10px; border-right:4px solid var(--accent);">';
        html += '<h4>موديل السيارة: ' + escHtml(driver.car_model) + '</h4>';
        html += '<p>رقم اللوحة: <b>' + escHtml(driver.car_plate) + '</b></p>';
        html += '<p>سعر الكيلو: <b>' + driver.price_per_km + ' د.ل</b></p>';
        
        // عرض الصور
        html += '<div style="display:flex; gap:10px; margin-top:10px;">';
        html += '<div style="flex:1;"><p style="font-size:11px;">صورة السيارة:</p><img src="' + driver.car_image_url + '" style="width:100%; height:100px; object-fit:cover; border-radius:5px;"></div>';
        html += '<div style="flex:1;"><p style="font-size:11px;">رخصة القيادة:</p><img src="' + driver.license_image_url + '" style="width:100%; height:100px; object-fit:cover; border-radius:5px;"></div>';
        html += '</div>';

        // أزرار التحكم
        html += '<div style="display:flex; gap:5px; margin-top:15px;">';
        html += '<button class="btn btn-primary btn-sm" onclick="approveDriver(\'' + driver.user_id + '\')" style="flex:1;">موافقة</button>';
        html += '<button class="btn btn-danger btn-sm" onclick="rejectDriver(\'' + driver.user_id + '\')" style="flex:1;">رفض</button>';
        html += '</div>';
        html += '</div>';
    });

    container.innerHTML = html;
}

// دالة الموافقة على السائق
async function approveDriver(userId) {
    var res = await _supabase.from('drivers').update({ status: 'approved' }).eq('user_id', userId);
    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
    Swal.fire('تم', 'تمت الموافقة على السائق بنجاح.', 'success');
    loadAdminDrivers();
}

// دالة رفض السائق
async function rejectDriver(userId) {
    var res = await _supabase.from('drivers').update({ status: 'rejected' }).eq('user_id', userId);
    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');
    Swal.fire('تم', 'تم رفض طلب السائق.', 'success');
    loadAdminDrivers();
}

// ==========================================
// واجهة الراكب - طلب تاكسي/توصيل
// ==========================================
// ==========================================
// 1. إعداد الخريطة الجديدة (Leaflet) والمتغيرات
// ==========================================
// تأكد أن هذه المتغيرات في الأعلى (فوق الدالة)
var map, startMarker = null, endMarker = null;
var routeLayer = null;

async function renderTaxiPage() {
    var container = document.getElementById('page-taxi');
    if (!container) return;

    container.innerHTML = '<div class="card"><p style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> جاري التحميل...</p></div>';

    // 1. التحقق من وجود رحلة نشطة للراكب
    var activeRes = await _supabase.from('rides')
        .select('*')
        .eq('client_id', currentUser.id)
        .in('status', ['accepted', 'in_progress', 'completed'])
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

    if (activeRes.data) {
        // عرض الرحلة النشطة
        var ride = activeRes.data;
        var statusText = '';
        var statusColor = '';
        var showConfirmBtn = false;

        if (ride.status === 'accepted') { statusText = '🚕 السائق في الطريق إليك'; statusColor = '#f39c12'; }
        else if (ride.status === 'in_progress') { statusText = '🛣️ أنت في الرحلة الآن'; statusColor = '#3498db'; }
        else if (ride.status === 'completed') { statusText = '🏁 وصلت! يرجى تأكيد الدفع'; statusColor = '#27ae60'; showConfirmBtn = true; }

        var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-taxi"></i> رحلتي الحالية</h2>';
        c += '<div class="card" style="border-right:4px solid ' + statusColor + ';">';
        c += '<h4 style="color:' + statusColor + '; margin-bottom:10px;">' + statusText + '</h4>';
        c += '<p style="font-size:13px;">من: <b>' + escHtml(ride.start_location) + '</b></p>';
        c += '<p style="font-size:13px;">إلى: <b>' + escHtml(ride.end_location) + '</b></p>';
        c += '<p style="font-size:14px;">المسافة: <b>' + ride.distance_km + ' كم</b> | السعر: <b style="color:var(--accent); font-size:18px;">' + ride.price + ' د.ل</b></p>';
        
        // ✅ زر تتبع السيارة (يظهر فقط إذا كانت الرحلة مقبولة أو قيد التنفيذ)
        if (ride.status === 'accepted' || ride.status === 'in_progress') {
            c += '<button class="btn btn-accent" onclick="showLiveTracking(\'' + ride.id + '\', false)" style="margin-top:15px;">📍 تتبع موقع السيارة</button>';
        }

        if (showConfirmBtn) {
            c += '<button class="btn btn-primary" onclick="confirmRidePayment(\'' + ride.id + '\')" style="margin-top:15px;">تأكيد الاستلام والدفع</button>';
        }
        c += '</div>';
        
        container.innerHTML = c;

        // ✅ ابدأ تتبع موقع الزبون تلقائياً — إذا كانت الرحلة مقبولة أو قيد التنفيذ
        if (ride.status === 'accepted' || ride.status === 'in_progress') {
            setTimeout(function() { startClientTracking(ride.id); }, 100);
        }

        return; // لا نعرض واجهة الطلب الجديدة
    }

    // 2. إذا لم توجد رحلة نشطة، نعرض واجهة الطلب المعتادة
    var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-taxi"></i> اطلب رحلتك</h2>';
    c += '<div class="card">';
    
    c += '<label style="font-weight:bold;">نوع الرحلة:</label>';
    c += '<select id="ride-type" style="margin-bottom:15px;"><option value="taxi">🚕 تاكسي (أشخاص)</option><option value="delivery">📦 توصيل طلبيات</option></select>';

    // قسم نقطة الانطلاق
    c += '<div id="start-section" style="background:#f0f8ff; padding:10px; border-radius:10px; margin-bottom:15px; border:1px solid #bce;">';
    c += '<label style="font-weight:bold; color:#0056b3;">📍 نقطة الانطلاق:</label>';
    c += '<div style="position:relative;">';
    c += '<input type="text" id="start-location" placeholder="ابحث عن مكان الانطلاق..." oninput="searchLocation(this, \'start\')" style="padding-left:35px;">';
    c += '<i class="fa-solid fa-trash" onclick="clearLocation(\'start\')" style="position:absolute; left:10px; top:15px; color:#e74c3c; cursor:pointer; display:none;" id="clear-start"></i>';
    c += '</div>';
    c += '<button class="btn btn-accent btn-sm" onclick="useCurrentLocation(\'start\')" style="width:100%; margin-top:5px;"><i class="fa-solid fa-location-crosshairs"></i> استخدم موقعي الحالي</button>';
    c += '<div id="start-suggestions" class="hidden" style="background:white; border:1px solid #ddd; border-radius:5px; margin-top:5px; max-height:150px; overflow-y:auto; position:relative; z-index:1000;"></div>';
    c += '<button id="btn-confirm-start" class="btn btn-primary btn-sm hidden" onclick="confirmStartLocation()" style="width:100%; margin-top:5px;">تأكيد نقطة الانطلاق</button>';
    c += '</div>';

    // الخريطة
    c += '<div id="map" style="width:100%; height:250px; border-radius:15px; margin-bottom:15px; background:#eee; z-index:1;"></div>';

    // قسم نقطة الوصول
    c += '<div id="end-section" class="hidden" style="background:#fff3e0; padding:10px; border-radius:10px; margin-bottom:15px; border:1px solid #ffe0b2;">';
    c += '<label style="font-weight:bold; color:#e65100;">🏁 نقطة الوصول:</label>';
    c += '<div style="position:relative;">';
    c += '<input type="text" id="end-location" placeholder="ابحث عن مكان الوصول..." oninput="searchLocation(this, \'end\')" style="padding-left:35px;">';
    c += '<i class="fa-solid fa-trash" onclick="clearLocation(\'end\')" style="position:absolute; left:10px; top:15px; color:#e74c3c; cursor:pointer; display:none;" id="clear-end"></i>';
    c += '</div>';
    c += '<div id="end-suggestions" class="hidden" style="background:white; border:1px solid #ddd; border-radius:5px; margin-top:5px; max-height:150px; overflow-y:auto; position:relative; z-index:1000;"></div>';
    c += '<button id="btn-confirm-end" class="btn btn-accent btn-sm hidden" onclick="confirmEndLocation()" style="width:100%; margin-top:5px;">تأكيد نقطة الوصول</button>';
    c += '</div>';

    // تفاصيل السعر
    c += '<div id="ride-price-details" class="hidden" style="margin-top:15px; background:#e8f5e9; padding:15px; border-radius:10px; text-align:center;">';
    c += 'المسافة: <b id="ride-distance">0</b> كم<br>';
    c += 'السعر المتوقع: <b id="ride-price" style="color:var(--accent); font-size:20px;">0</b> د.ل</div>';
    c += '<button id="btn-request-ride" class="btn btn-primary hidden" onclick="submitRideRequest()" style="margin-top:15px;">تأكيد وطلب الرحلة</button>';
    
    c += '</div>';

    container.innerHTML = c;
    
    // إعادة تصفير المتغيرات
    window.startLatLng = null;
    window.endLatLng = null;
    if (map) { map.remove(); map = null; }
    
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#start-location') && !e.target.closest('#start-suggestions')) {
            var s1 = document.getElementById('start-suggestions');
            if(s1) s1.classList.add('hidden');
        }
        if (!e.target.closest('#end-location') && !e.target.closest('#end-suggestions')) {
            var s2 = document.getElementById('end-suggestions');
            if(s2) s2.classList.add('hidden');
        }
    });

    setTimeout(initMap, 100);
}

// ==========================================
// 1. إعداد الخريطة الجديدة (Leaflet) مع طبقة احترافية
// ==========================================
var map, startMarker = null, endMarker = null;
var routeLayer = null;

function initMap() {
    var mapElement = document.getElementById('map');
    if (!mapElement) return;

    // إحداثيات طرابلس الافتراضية
    var defaultLocation = [32.8872, 13.1913];

    // إنشاء الخريطة
    map = L.map('map').setView(defaultLocation, 12);

    // استخدام خريطة OpenStreetMap المجانية
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // دالة الضغط على الخريطة لتحديد النقاط
    map.on('click', function(e) {
        var lat = e.latlng.lat;
        var lng = e.latlng.lng;
        var latLng = [lat, lng];

        // البحث العكسي عن اسم المكان (Nominatim)
        fetch('https://nominatim.openstreetmap.org/reverse?format=json&lat=' + lat + '&lon=' + lng + '&accept-language=ar')
        .then(res => res.json())
        .then(data => {
            var placeName = data.display_name || (lat.toFixed(5) + ', ' + lng.toFixed(5));

            if (!window.startLatLng) {
                // تحديد الانطلاق
                window.startLatLng = latLng;
                if (startMarker) map.removeLayer(startMarker);
                startMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الانطلاق').openPopup();
                document.getElementById('start-location').value = placeName;
                document.getElementById('clear-start').style.display = 'block';
                document.getElementById('btn-confirm-start').classList.remove('hidden');
                map.setView(latLng, 16);
            } else if (!window.endLatLng) {
                // تحديد الوصول
                window.endLatLng = latLng;
                if (endMarker) map.removeLayer(endMarker);
                endMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الوصول').openPopup();
                document.getElementById('end-location').value = placeName;
                document.getElementById('clear-end').style.display = 'block';
                document.getElementById('btn-confirm-end').classList.remove('hidden');
                map.setView(latLng, 16);
            }
        })
        .catch(() => {
            // في حال فشل الاتصال، نعرض الإحداثيات
            var placeName = (lat.toFixed(5) + ', ' + lng.toFixed(5));
            if (!window.startLatLng) {
                window.startLatLng = latLng;
                if (startMarker) map.removeLayer(startMarker);
                startMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الانطلاق').openPopup();
                document.getElementById('start-location').value = placeName;
                document.getElementById('clear-start').style.display = 'block';
                document.getElementById('btn-confirm-start').classList.remove('hidden');
                map.setView(latLng, 16);
            } else if (!window.endLatLng) {
                window.endLatLng = latLng;
                if (endMarker) map.removeLayer(endMarker);
                endMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الوصول').openPopup();
                document.getElementById('end-location').value = placeName;
                document.getElementById('clear-end').style.display = 'block';
                document.getElementById('btn-confirm-end').classList.remove('hidden');
                map.setView(latLng, 16);
            }
        });
    });
}

// ==========================================
// دالة البحث الذكي (Autocomplete) باستخدام Photon
// ==========================================
var searchTimeout = null; // متغير لتخزين مؤقت البحث

function searchLocation(inputElement, type) {
    var query = inputElement.value.trim();
    var suggestionsBox = document.getElementById(type + '-suggestions');
    
    // إلغاء أي بحث سابق لم يكتمل
    clearTimeout(searchTimeout);

    if (query.length < 3) {
        suggestionsBox.classList.add('hidden');
        return;
    }

    // الانتظار 500 مللي ثانية بعد آخر حرف يتم كتابته (Debounce)
    searchTimeout = setTimeout(function() {
        // استخدام Nominatim للبحث
        fetch('https://nominatim.openstreetmap.org/search?format=json&q=' + encodeURIComponent(query) + '&limit=5&accept-language=ar&countrycodes=ly', {
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(res => res.json())
        .then(data => {
            if (data.length > 0) {
                suggestionsBox.innerHTML = '';
                data.forEach(function(place) {
                    var div = document.createElement('div');
                    div.style.padding = '10px';
                    div.style.borderBottom = '1px solid #eee';
                    div.style.cursor = 'pointer';
                    div.innerText = place.display_name;
                    
                    div.onclick = function() {
                        inputElement.value = place.display_name;
                        suggestionsBox.classList.add('hidden');
                        
                        var lat = parseFloat(place.lat);
                        var lng = parseFloat(place.lon);
                        var latLng = [lat, lng];
                        
                        if (type === 'start') {
                            window.startLatLng = latLng;
                            if (startMarker) map.removeLayer(startMarker);
                            startMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الانطلاق').openPopup();
                            document.getElementById('clear-start').style.display = 'block';
                            document.getElementById('btn-confirm-start').classList.remove('hidden');
                            map.setView(latLng, 16);
                        } else {
                            window.endLatLng = latLng;
                            if (endMarker) map.removeLayer(endMarker);
                            endMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الوصول').openPopup();
                            document.getElementById('clear-end').style.display = 'block';
                            document.getElementById('btn-confirm-end').classList.remove('hidden');
                            map.setView(latLng, 16);
                        }
                    };
                    suggestionsBox.appendChild(div);
                });
                suggestionsBox.classList.remove('hidden');
            } else {
                suggestionsBox.classList.add('hidden');
            }
        })
        .catch(() => {
            suggestionsBox.classList.add('hidden');
        });
    }, 500); // 500 مللي ثانية
}

// ✅ استخدام الموقع الحالي — ملء حقل نقطة الانطلاق
function useCurrentLocation(type) {
    if (!navigator.geolocation) {
        return Swal.fire('تنبيه', 'المتصفح لا يدعم تحديد الموقع', 'warning');
    }

    Swal.fire({ title: 'جاري تحديد موقعك...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    navigator.geolocation.getCurrentPosition(
        function(pos) {
            var lat = pos.coords.latitude;
            var lng = pos.coords.longitude;
            var latLng = [lat, lng];

            // ✅ البحث العكسي للحصول على اسم المكان
            fetch('https://nominatim.openstreetmap.org/reverse?format=json&lat=' + lat + '&lon=' + lng + '&accept-language=ar')
                .then(function(res) { return res.json(); })
                .then(function(data) {
                    var placeName = (data && data.display_name) ? data.display_name : (lat.toFixed(5) + ', ' + lng.toFixed(5));

                    // ✅ ملء الحقل والمتغير والعلامة
                    if (type === 'start') {
                        window.startLatLng = latLng;
                        document.getElementById('start-location').value = placeName;
                        if (startMarker) map.removeLayer(startMarker);
                        startMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الانطلاق').openPopup();
                        document.getElementById('clear-start').style.display = 'block';
                        document.getElementById('btn-confirm-start').classList.remove('hidden');
                        map.setView(latLng, 16);
                    } else if (type === 'end') {
                        window.endLatLng = latLng;
                        document.getElementById('end-location').value = placeName;
                        if (endMarker) map.removeLayer(endMarker);
                        endMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الوصول').openPopup();
                        document.getElementById('clear-end').style.display = 'block';
                        document.getElementById('btn-confirm-end').classList.remove('hidden');
                        map.setView(latLng, 16);
                    }

                    Swal.close();
                })
                .catch(function() {
                    // في حال فشل الاتصال — نعرض الإحداثيات كنص
                    var placeName = lat.toFixed(5) + ', ' + lng.toFixed(5);
                    if (type === 'start') {
                        window.startLatLng = latLng;
                        document.getElementById('start-location').value = placeName;
                        if (startMarker) map.removeLayer(startMarker);
                        startMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الانطلاق').openPopup();
                        document.getElementById('clear-start').style.display = 'block';
                        document.getElementById('btn-confirm-start').classList.remove('hidden');
                        map.setView(latLng, 16);
                    } else if (type === 'end') {
                        window.endLatLng = latLng;
                        document.getElementById('end-location').value = placeName;
                        if (endMarker) map.removeLayer(endMarker);
                        endMarker = L.marker(latLng).addTo(map).bindPopup('نقطة الوصول').openPopup();
                        document.getElementById('clear-end').style.display = 'block';
                        document.getElementById('btn-confirm-end').classList.remove('hidden');
                        map.setView(latLng, 16);
                    }
                    Swal.close();
                });
        },
        function(err) {
            Swal.fire('تنبيه', 'تعذر الحصول على موقعك. تحقق من إذن الموقع.', 'warning');
        },
        { timeout: 10000, enableHighAccuracy: true }
    );
}

// ==========================================
// 3. دوال التأكيد وحساب المسار
// ==========================================
// 1. دالة تأكيد نقطة الانطلاق
function confirmStartLocation() {
    if (!window.startLatLng) return Swal.fire('تنبيه', 'يرجى اختيار نقطة الانطلاق أولاً', 'warning');
    
    // إخفاء زر التأكيد فقط (نبقي زر الحذف ظاهراً)
    document.getElementById('btn-confirm-start').classList.add('hidden');
    
    // إظهار قسم الوصول
    document.getElementById('end-section').classList.remove('hidden');
    
    Swal.fire({ title: 'تم', text: 'تم تأكيد نقطة الانطلاق. يرجى تحديد نقطة الوصول.', icon: 'success', timer: 1500, showConfirmButton: false });
}

// 2. دالة تأكيد نقطة الوصول وحساب المسافة (باستخدام OSRM)
function confirmEndLocation() {
    if (!window.endLatLng) return Swal.fire('تنبيه', 'يرجى اختيار نقطة الوصول أولاً', 'warning');
    
    // إخفاء زر التأكيد فقط (نبقي زر الحذف ظاهراً)
    document.getElementById('btn-confirm-end').classList.add('hidden');
    
    Swal.fire({ title: 'جاري حساب المسافة...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    // ✅ استخدام خدمة OSRM (مجانية ولا تحتاج مفتاح)
    var url = 'https://router.project-osrm.org/route/v1/driving/' + 
              window.startLatLng[1] + ',' + window.startLatLng[0] + ';' + 
              window.endLatLng[1] + ',' + window.endLatLng[0] + '?overview=full&geometries=geojson';

    fetch(url)
    .then(res => res.json())
    .then(data => {
        if (data.code === 'Ok' && data.routes.length > 0) {
            var route = data.routes[0];
            var distanceInKm = (route.distance / 1000).toFixed(2);
            var pricePerKm = 1.00;
            var totalPrice = (distanceInKm * pricePerKm).toFixed(2);

            // رسم المسار على الخريطة
            if (routeLayer) map.removeLayer(routeLayer);
            
            var coords = route.geometry.coordinates.map(function(c) { return [c[1], c[0]]; });
            routeLayer = L.polyline(coords, { color: '#1e7d22', weight: 5 }).addTo(map);
            map.fitBounds(routeLayer.getBounds());

            document.getElementById('ride-distance').innerText = distanceInKm;
            document.getElementById('ride-price').innerText = totalPrice;
            document.getElementById('ride-price-details').classList.remove('hidden');
            document.getElementById('btn-request-ride').classList.remove('hidden');

            Swal.close();
        } else {
            Swal.fire('خطأ', 'لم نتمكن من العثور على المسار. تأكد من الأماكن.', 'error');
        }
    })
    .catch(() => {
        Swal.fire('خطأ', 'تعذر الاتصال بخدمة المسارات.', 'error');
    });
}

function calculateRideDistance() {
    var startVal = document.getElementById('start-location').value.trim();
    var endVal = document.getElementById('end-location').value.trim();
    
    if (!startVal || !endVal) {
        return Swal.fire('تنبيه', 'يرجى تحديد نقطة الانطلاق والوصول (بالكتابة أو بالضغط على الخريطة)', 'warning');
    }

    Swal.fire({ title: 'جاري حساب المسافة...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    var request = {
        origin: startVal,
        destination: endVal,
        travelMode: 'DRIVING'
    };

    directionsService.route(request, function(result, status) {
        if (status == 'OK') {
            directionsRenderer.setDirections(result);
            var distanceInMeters = result.routes[0].legs[0].distance.value;
            var distanceInKm = (distanceInMeters / 1000).toFixed(2);
            var pricePerKm = 1.00; // مؤقتاً
            var totalPrice = (distanceInKm * pricePerKm).toFixed(2);

            document.getElementById('ride-distance').innerText = distanceInKm;
            document.getElementById('ride-price').innerText = totalPrice;
            document.getElementById('ride-price-details').classList.remove('hidden');
            document.getElementById('btn-request-ride').classList.remove('hidden');

            Swal.close();
        } else {
            Swal.fire('خطأ', 'لم نتمكن من العثور على المسار. تأكد من صحة الأماكن المكتوبة.', 'error');
        }
    });
}

async function submitRideRequest() {
    var start = document.getElementById('start-location').value.trim();
    var end = document.getElementById('end-location').value.trim();
    var rideType = document.getElementById('ride-type').value;
    var distance = parseFloat(document.getElementById('ride-distance').innerText);
    var price = parseFloat(document.getElementById('ride-price').innerText);

    Swal.fire({ title: 'جاري إرسال الطلب...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    try {
        // ✅ احصل على موقع الزبون الحالي (إن أمكن)
        var clientLat = null, clientLng = null;
        try {
            var pos = await new Promise(function(resolve, reject) {
                navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000, enableHighAccuracy: true });
            });
            clientLat = pos.coords.latitude;
            clientLng = pos.coords.longitude;
        } catch (geoErr) {
            console.warn('[geo]', geoErr);
        }

        var res = await _supabase.from('rides').insert([{
            client_id: currentUser.id,
            start_location: start,
            end_location: end,
            ride_type: rideType,
            pricing_type: 'per_km',
            distance_km: distance,
            price: price,
            status: 'pending',
            client_lat: clientLat,
            client_lng: clientLng
        }]);

        if (res.error) throw new Error(res.error.message);

        Swal.fire('تم', 'تم إرسال طلبك بنجاح. بانتظار قبول سائق.', 'success');
        renderTaxiPage();

    } catch (err) {
        Swal.fire('خطأ', err.message, 'error');
    }
}

function clearLocation(type) {
    if (type === 'start') {
        window.startLatLng = null;
        document.getElementById('start-location').value = '';
        document.getElementById('clear-start').style.display = 'none';
        document.getElementById('btn-confirm-start').classList.add('hidden');
        if (startMarker) { 
            map.removeLayer(startMarker); 
            startMarker = null; 
        }
    } else {
        window.endLatLng = null;
        document.getElementById('end-location').value = '';
        document.getElementById('clear-end').style.display = 'none';
        document.getElementById('btn-confirm-end').classList.add('hidden');
        if (endMarker) { 
            map.removeLayer(endMarker); 
            endMarker = null; 
        }
    }
    
    // إخفاء تفاصيل السعر والمسار عند حذف أي نقطة
    document.getElementById('ride-price-details').classList.add('hidden');
    document.getElementById('btn-request-ride').classList.add('hidden');
    
    // مسح المسار المرسوم (إذا وجد)
    if (routeLayer) { 
        map.removeLayer(routeLayer); 
        routeLayer = null; 
    }
}

// دالة تأكيد الاستلام والدفع من قبل الراكب
async function confirmRidePayment(rideId) {
    var confirm = await Swal.fire({
        title: 'تأكيد الدفع',
        text: 'هل وصلت إلى وجهتك؟ سيتم تحرير المبلغ للسائق.',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'نعم، وصلت',
        cancelButtonText: 'لم أصل بعد'
    });
    if (!confirm.isConfirmed) return;

    Swal.fire({ title: 'جاري تحرير المبلغ...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    var res = await _supabase.rpc('complete_ride_payment', { p_ride_id: rideId });

    if (res.error) {
        Swal.fire('خطأ', res.error.message, 'error');
    } else {
        Swal.fire('تم', 'تم الدفع بنجاح، شكراً لاستخدامك خدماتنا!', 'success');
        renderTaxiPage(); // تحديث الصفحة (ستعود لواجهة الطلب)
    }
}

// ✅ دالة حساب المسافة (Haversine) — بالكيلومتر
function haversineKm(lat1, lng1, lat2, lng2) {
    var R = 6371;
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLng = (lng2 - lng1) * Math.PI / 180;
    var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// ✅ تنسيق المسافة
function formatDistance(km) {
    if (km < 1) return Math.round(km * 1000) + ' متر';
    return km.toFixed(1) + ' كم';
}

// ✅ حساب ETA (بالدقائق) — سرعة متوسطة 30 كم/س
function formatEta(km) {
    var minutes = Math.round((km / 30) * 60);
    if (minutes < 1) return 'أقل من دقيقة';
    return minutes + ' دقيقة';
}

async function showLiveTracking(rideId, isDriver) {
    var container = document.getElementById('page-taxi');
    if (!container) return;

    // ✅ اجلب الرحلة من Supabase (لأن الاستدعاء يمرر رقم الرحلة)
    var rideRes = await _supabase.from('rides').select('*').eq('id', rideId).single();
    if (rideRes.error || !rideRes.data) {
        return Swal.fire('خطأ', 'لم يتم العثور على الرحلة', 'error');
    }
    var ride = rideRes.data;

    // ✅ احفظ التتبع الحالي إن وجد (إن كنا سائقاً — توقف تتبع عند إغلاق التتبع)
    container.innerHTML =
        '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-map-location-dot"></i> تتبع الرحلة</h2>' +
        '<div class="card" style="padding:12px;">' +
            // الخط الأفقي (Progress Bar) فوق الخريطة
            '<div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">' +
                '<i class="fa-solid fa-user" style="color:#3498db; font-size:18px;"></i>' +
                '<div id="progress-track" style="position:relative; flex:1; height:8px; border-radius:4px; background:#eee; overflow:hidden;">' +
                    '<div id="progress-fill" style="position:absolute; left:0; top:0; height:100%; width:0%; background:linear-gradient(90deg,var(--primary),var(--accent)); transition:width 0.5s;"></div>' +
                    '<i id="progress-car" class="fa-solid fa-car" style="position:absolute; top:-8px; left:0%; transform:translateX(-50%); color:#f39c12; font-size:16px; transition:left 0.5s;"></i>' +
                '</div>' +
                '<i class="fa-solid fa-flag-checkered" style="color:var(--accent); font-size:18px;"></i>' +
            '</div>' +
            // المسافة + ETA
            '<div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted);">' +
                '<span id="tracking-distance">—</span>' +
                '<span id="tracking-eta">—</span>' +
            '</div>' +
        '</div>' +
        '<div class="card" style="padding:0; overflow:hidden;">' +
            '<div id="tracking-map" style="width:100%; height:400px; background:#eee;"></div>' +
        '</div>' +
        '<button class="btn btn-danger" onclick="cancelTracking()" style="margin-top:15px;">إغلاق التتبع</button>';

    // تهيئة الخريطة
    var map = L.map('tracking-map').setView([ride.client_lat || 32.8872, ride.client_lng || 13.1913], 14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

    var driverMarker = null;
    var clientMarker = null;
    var solidLine = null;   // ✅ الخط المتصل (نقطة البداية → السائق الحالي)
    var dashedLine = null;  // ✅ الخط المكسّر (السائق الحالي → الزبون)

    // ✅ دالة تحديث الخريطة + الخطوط + المسافة + ETA
    function updateTrackingUI(data) {
        var dLat = data.driver_lat, dLng = data.driver_lng;
        var cLat = data.client_lat, cLng = data.client_lng;
        var sLat = data.start_lat || dLat;
        var sLng = data.start_lng || dLng;

        // --- تحديث علامة السائق ---
        if (dLat && dLng) {
            if (driverMarker) {
                driverMarker.setLatLng([dLat, dLng]);
            } else {
                driverMarker = L.marker([dLat, dLng], {
                    icon: L.divIcon({ html: '<i class="fa-solid fa-car" style="font-size:24px; color:#f39c12;"></i>', className: 'custom-icon' })
                }).addTo(map);
            }
        }

        // --- تحديث علامة الزبون ---
        if (cLat && cLng) {
            if (clientMarker) {
                clientMarker.setLatLng([cLat, cLng]);
            } else {
                clientMarker = L.marker([cLat, cLng], {
                    icon: L.divIcon({ html: '<i class="fa-solid fa-user" style="font-size:24px; color:#3498db;"></i>', className: 'custom-icon' })
                }).addTo(map);
            }
        }

        // --- حساب المسافة المتبقية (السائق → الزبون) ---
        if (dLat && dLng && cLat && cLng) {
            var distKm = haversineKm(dLat, dLng, cLat, cLng) * 1.3; // معامل 1.3 للطرق
            var distEl = document.getElementById('tracking-distance');
            var etaEl = document.getElementById('tracking-eta');
            if (distEl) distEl.innerText = 'المسافة: ' + formatDistance(distKm);
            if (etaEl) etaEl.innerText = 'الوقت: ' + formatEta(distKm);

            // --- تحديث الخط الأفقي ---
            var totalDist = haversineKm(sLat, sLng, cLat, cLng) * 1.3;
            var progress = 0;
            if (totalDist > 0) {
                progress = Math.min(100, Math.max(0, ((totalDist - distKm) / totalDist) * 100));
            }
            var fill = document.getElementById('progress-fill');
            var car = document.getElementById('progress-car');
            if (fill) fill.style.width = progress + '%';
            if (car) car.style.left = progress + '%';

            // --- الخط المتصل (نقطة البداية → السائق) ---
            if (solidLine) map.removeLayer(solidLine);
            if (sLat && sLng && (sLat !== dLat || sLng !== dLng)) {
                solidLine = L.polyline([[sLat, sLng], [dLat, dLng]], {
                    color: 'var(--primary)', weight: 4, opacity: 0.9
                }).addTo(map);
            }

            // --- الخط المكسّر (السائق → الزبون) ---
            if (dashedLine) map.removeLayer(dashedLine);
            dashedLine = L.polyline([[dLat, dLng], [cLat, cLng]], {
                color: 'var(--accent)', weight: 4, opacity: 0.9, dashArray: '10, 10'
            }).addTo(map);

            // --- احتواء الخريطة على العلامات ---
            var bounds = L.latLngBounds([[dLat, dLng], [cLat, cLng]]);
            map.fitBounds(bounds, { padding: [30, 30] });
        }
    }

    // ✅ استدعاء فوري أول مرة
    updateTrackingUI(ride);

    // ✅ تحديث كل 5 ثوانٍ
    if (window.trackingInterval) clearInterval(window.trackingInterval);
    window.trackingInterval = setInterval(async function() {
        var res = await _supabase.from('rides')
            .select('driver_lat, driver_lng, client_lat, client_lng, start_lat, start_lng, status')
            .eq('id', rideId).single();
        if (res.data) {
            updateTrackingUI(res.data);
        }
    }, 5000);
}

function cancelTracking() {
    if (window.trackingInterval) clearInterval(window.trackingInterval);
    // ✅ أوقف تتبع السائق والزبون
    stopDriverTracking();
    stopClientTracking();
    renderTaxiPage(); // العودة لصفحة التاكسي
}

// دالة بدء إرسال الموقع (للسائق والراكب)
function startLocationSharing(rideId, isDriver) {
    if (window.locationInterval) clearInterval(window.locationInterval);
    
    window.locationInterval = setInterval(function() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function(position) {
                var lat = position.coords.latitude;
                var lng = position.coords.longitude;
                
                var updateData = {};
                if (isDriver) {
                    updateData = { driver_lat: lat, driver_lng: lng };
                } else {
                    updateData = { client_lat: lat, client_lng: lng };
                }
                
                _supabase.from('rides').update(updateData).eq('id', rideId).then(function() {});
            });
        }
    }, 5000);
}

function stopLocationSharing() {
    if (window.locationInterval) clearInterval(window.locationInterval);
}

// ==========================================
// صفحة المكافآت اليومية
// ==========================================
async function renderDailyReward() {
    var container = document.getElementById('page-daily-reward');
    if (!container) return;

    container.innerHTML = '<div class="card"><p style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> جاري التحميل...</p></div>';

    // جلب حالة المستخدم الحالية
    var res = await _supabase.from('daily_rewards').select('*').eq('user_id', currentUser.id).maybeSingle();
    var streak = res.data ? res.data.current_streak : 0;
    var lastDate = res.data ? res.data.last_claim_date : null;
    
    // ✅ التحقق إذا كان قد استلم اليوم (باستخدام التوقيت المحلي لليبيا)
    var today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Tripoli' });
    var isClaimedToday = (lastDate === today);

    var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-gift"></i> المكافأة اليومية</h2>';
    c += '<div class="card" style="text-align:center;">';
    c += '<p style="font-size:14px; margin-bottom:15px;">ادخل كل يوم لمدة 7 أيام واحصل على <b>0.07 د.ل</b> في اليوم السابع!</p>';

    // رسم الأيام السبعة
    c += '<div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px; margin-bottom:20px;">';
    for (var i = 1; i <= 7; i++) {
        var isCompleted = i <= streak;
        var isCurrent = (i === streak + 1) && !isClaimedToday;
        
        var bgColor = isCompleted ? '#27ae60' : (isCurrent ? '#f39c12' : '#eee');
        var textColor = (isCompleted || isCurrent) ? 'white' : '#999';
        var icon = isCompleted ? '<i class="fa-solid fa-check-circle"></i>' : (i === 7 ? '<i class="fa-solid fa-gift" style="font-size:24px;"></i>' : '<span style="font-size:18px;">' + i + '</span>');

        c += '<div style="background:' + bgColor + '; color:' + textColor + '; padding:15px 5px; border-radius:10px; display:flex; flex-direction:column; justify-content:center; align-items:center; height:80px;">';
        c += icon;
        c += '<span style="font-size:12px; margin-top:5px; font-weight:bold;">' + (i === 7 ? '0.07 د.ل' : '0.01 د.ل') + '</span>';
        c += '</div>';
    }
    c += '</div>';

    // زر الاستلام
    if (isClaimedToday) {
        c += '<button class="btn" style="background:#ccc; cursor:not-allowed;" disabled>لقد استلمت اليوم، عد غداً</button>';
    } else {
        c += '<button class="btn btn-primary" onclick="claimDailyReward()">استلام مكافأة اليوم</button>';
    }
    
    c += '</div>';
    container.innerHTML = c;
}

// دالة استلام المكافأة
async function claimDailyReward() {
    // إظهار التحميل وتعطيل الزر لمنع الضغط المتكرر
    Swal.fire({ title: 'جاري الاستلام...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });
    
    var res = await _supabase.rpc('claim_daily_reward');

    if (res.error) {
        Swal.fire('تنبيه', res.error.message, 'warning');
    } else {
        Swal.fire({
            title: 'تم',
            text: res.data.message,
            icon: 'success'
        });
    }
    // تحديث الصفحة في كل الأحوال
    renderDailyReward();
}

// دالة إظهار الرصيد في الهيدر لمدة 5 ثوانٍ
async function showHeaderBalance() {
    var display = document.getElementById('header-balance-display');
    var eyeIcon = document.getElementById('header-eye-icon');
    if (!display) return;

    // جلب الرصيد من قاعدة البيانات
    var wRes = await _supabase.from('wallets').select('balance, pending_balance').eq('user_id', currentUser.id).maybeSingle();
    var bal = wRes.data ? Number(wRes.data.balance).toFixed(2) : '0.00';
    var pend = wRes.data ? Number(wRes.data.pending_balance || 0).toFixed(2) : '0.00';

    // ✅ إضافة كلاس الحركة (انزلاق من اليمين إلى اليسار)
    display.classList.add('balance-reveal');

    // ✅ عرض الرصيد
    display.innerHTML = 
        '<div style="display:flex; align-items:center; gap:8px;">' +
            '<div style="text-align:center;">' +
                '<div style="font-size:8px; opacity:0.8; color:#fff; line-height:1;">رصيد محفظتك</div>' +
                '<div style="font-size:12px; font-weight:bold; color:#fff; line-height:1.2;">' + bal + ' <span style="font-size:9px;">د.ل</span></div>' +
            '</div>' +
            '<div style="width:1px; height:20px; background:rgba(255,255,255,0.4);"></div>' +
            '<div style="text-align:center;">' +
                '<div style="font-size:8px; opacity:0.8; color:#fff; line-height:1;">المبلغ المعلق</div>' +
                '<div style="font-size:12px; font-weight:bold; color:#fff; line-height:1.2;">' + pend + ' <span style="font-size:9px;">د.ل</span></div>' +
            '</div>' +
        '</div>';

    if (eyeIcon) eyeIcon.style.display = 'none';

    // ✅ بعد 5 ثوانٍ: حركة عكسية (انزلاق إلى اليمين) ثم العودة للنجوم
    setTimeout(function() {
        // ✅ أزل الكلاس أولاً (لإزالة animation)
        display.classList.remove('balance-reveal');

        // حركة عكسية: انزلاق إلى اليمين + اختفاء
        display.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        display.style.transform = 'translateX(20px)';
        display.style.opacity = '0';

        // بعد انتهاء الحركة العكسية: إعادة النجوم
        setTimeout(function() {
            display.style.transition = '';
            display.style.transform = '';
            display.style.opacity = '';
            display.innerText = '****';
            if (eyeIcon) eyeIcon.style.display = 'inline-block';
        }, 400);
    }, 5000);
}

// ✅ دالة إظهار الرصيد في التعبئة مع الحركة
async function showRechargeBalance() {
    var availableDisplay = document.getElementById('recharge-available-text');
    var pendingDisplay = document.getElementById('recharge-pending-text');
    var eyeIcon = document.getElementById('recharge-eye-icon');
    if (!availableDisplay) return;

    var wRes = await _supabase.from('wallets').select('balance, pending_balance').eq('user_id', currentUser.id).single();
    var available = wRes.data ? Number(wRes.data.balance).toFixed(2) : '0.00';
    var pending = wRes.data ? Number(wRes.data.pending_balance || 0).toFixed(2) : '0.00';

    // ✅ إضافة كلاس الحركة (من الأعلى للأسفل)
    availableDisplay.classList.add('balance-reveal-down');
    availableDisplay.innerText = available + ' د.ل';
    if (pendingDisplay) pendingDisplay.innerText = pending + ' د.ل';
    if (eyeIcon) eyeIcon.style.display = 'none';

    // ✅ بعد 5 ثوانٍ: حركة عكسية (من الأسفل إلى الأعلى) ثم العودة للنجوم
    setTimeout(function() {
        // حركة عكسية: انزلاق إلى الأعلى + اختفاء
        availableDisplay.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        availableDisplay.style.transform = 'translateY(-15px)';
        availableDisplay.style.opacity = '0';

        if (pendingDisplay) {
            pendingDisplay.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
            pendingDisplay.style.transform = 'translateY(-15px)';
            pendingDisplay.style.opacity = '0';
        }

        // بعد انتهاء الحركة العكسية: إعادة النجوم
        setTimeout(function() {
            availableDisplay.classList.remove('balance-reveal-down');
            availableDisplay.style.transition = '';
            availableDisplay.style.transform = '';
            availableDisplay.style.opacity = '';
            availableDisplay.innerText = '****';

            if (pendingDisplay) {
                pendingDisplay.style.transition = '';
                pendingDisplay.style.transform = '';
                pendingDisplay.style.opacity = '';
                pendingDisplay.innerText = '****';
            }

            if (eyeIcon) eyeIcon.style.display = 'inline-block';
        }, 400);
    }, 5000);
}

// ==========================================
// 1. فتح واجهة الدعم الفني (للمستخدم)
// ==========================================
function openSupportChat() {
    // إنشاء واجهة المحادثة (مثل شاشة كاملة)
    var chatHtml = '<div id="support-chat-overlay" style="position:fixed; top:0; left:0; right:0; bottom:0; background:#fff; z-index:9999; display:flex; flex-direction:column;">';
    
    // الهيدر
    chatHtml += '<div style="background:var(--primary); color:white; padding:15px; display:flex; align-items:center; gap:10px;">';
    chatHtml += '<button onclick="closeSupportChat()" style="background:transparent; border:none; color:white; font-size:20px;"><i class="fa-solid fa-arrow-right"></i></button>';
    chatHtml += '<h4 style="margin:0;">الدعم الفني</h4>';
    chatHtml += '</div>';
    
    // منطقة الرسائل
    chatHtml += '<div id="support-messages" style="flex:1; overflow-y:auto; padding:15px; background:#e5ddd5; display:flex; flex-direction:column;"></div>';
    
    // مربع الإدخال
    chatHtml += '<div style="padding:10px; background:#fff; display:flex; gap:5px; border-top:1px solid #ddd;">';
    chatHtml += '<input type="text" id="support-input" placeholder="اكتب رسالتك..." style="flex:1; margin:0; border-radius:20px;">';
    chatHtml += '<button class="btn btn-primary" onclick="sendSupportMessage()" style="width:50px; margin:0; border-radius:50%;"><i class="fa-solid fa-paper-plane"></i></button>';
    chatHtml += '</div>';
    
    chatHtml += '</div>';
    
    // إضافة الواجهة إلى الصفحة
    document.body.insertAdjacentHTML('beforeend', chatHtml);
    
    // تحميل الرسائل
    loadSupportMessages();
}

function closeSupportChat() {
    var chat = document.getElementById('support-chat-overlay');
    if (chat) chat.remove();
    renderHome(); // تحديث الصفحة الرئيسية
}

// ==========================================
// 2. تحميل رسائل الدعم الفني
// ==========================================
async function loadSupportMessages() {
    var box = document.getElementById('support-messages');
    if (!box) return;

    // جلب رسائل المستخدم الحالي (سواء كان هو المرسل أو المدير)
    var res = await _supabase.from('support_messages')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: true });

    box.innerHTML = '';
    
    if (res.data && res.data.length > 0) {
        res.data.forEach(function(m) {
            var isMe = m.sender_role === 'user';
            var align = isMe ? 'flex-start' : 'flex-end';
            var bgColor = isMe ? '#dcf8c6' : '#fff';
            var senderName = isMe ? 'أنت' : 'الدعم الفني';
            
            box.innerHTML += '<div style="align-self:' + align + '; max-width:80%; margin-bottom:10px;">';
            box.innerHTML += '<div style="font-size:11px; color:#666; margin-bottom:3px;">' + senderName + '</div>';
            box.innerHTML += '<div style="background:' + bgColor + '; padding:8px 12px; border-radius:10px; box-shadow:0 1px 2px rgba(0,0,0,0.1); font-size:14px;">' + escHtml(m.message) + '</div>';
            box.innerHTML += '</div>';
        });
    } else {
        box.innerHTML = '<p style="text-align:center; color:#999;">لا توجد رسائل سابقة. اكتب رسالتك وسنرد عليك قريباً.</p>';
    }
    
    box.scrollTop = box.scrollHeight;
}

// ==========================================
// 3. إرسال رسالة للدعم الفني
// ==========================================
async function sendSupportMessage() {
    var input = document.getElementById('support-input');
    var msg = input.value.trim();
    if (!msg) return;
    
    input.value = '';
    
    // إرسال الرسالة إلى قاعدة البيانات
    var res = await _supabase.from('support_messages').insert([{
        user_id: currentUser.id,
        sender_role: 'user',
        message: msg
    }]);
    
    if (res.error) {
        Swal.fire('خطأ', res.error.message, 'error');
    } else {
        loadSupportMessages(); // إعادة تحميل الرسائل
    }
}

// ==========================================
// 4. (للمدير) عرض جميع محادثات الدعم الفني
// ==========================================
async function loadAdminSupportChats() {
    var box = document.getElementById('admin-support-list');
    if (!box) return;

    // جلب جميع الرسائل (مجموعة حسب المستخدم)
    var res = await _supabase.from('support_messages')
        .select('*')
        .order('created_at', { ascending: false });

    if (!res.data || res.data.length === 0) {
        box.innerHTML = '<p style="text-align:center; color:#999;">لا توجد رسائل دعم فني حالياً.</p>';
        return;
    }

    // تجميع الرسائل حسب المستخدم
    var users = {};
    res.data.forEach(function(m) {
        if (!users[m.user_id]) users[m.user_id] = [];
        users[m.user_id].push(m);
    });

    var html = '';
    Object.keys(users).forEach(function(userId) {
        var messages = users[userId];
        var lastMsg = messages[0];
        html += '<div class="card" style="padding:15px; margin-bottom:10px;">';
        html += '<strong>مستخدم: ' + userId.substring(0, 8) + '...</strong><br>';
        html += '<span style="font-size:12px;">آخر رسالة: ' + escHtml(lastMsg.message.substring(0, 50)) + '...</span><br>';
        html += '<button class="btn btn-primary btn-sm" onclick="openAdminSupportChat(\'' + userId + '\')" style="margin-top:10px;">فتح المحادثة</button>';
        html += '</div>';
    });
    
    box.innerHTML = html;
}

// ==========================================
// 5. (للمدير) فتح محادثة مستخدم معين والرد عليها
// ==========================================
function openAdminSupportChat(userId) {
    // إنشاء واجهة المحادثة للمدير
    var chatHtml = '<div id="support-chat-overlay" style="position:fixed; top:0; left:0; right:0; bottom:0; background:#fff; z-index:9999; display:flex; flex-direction:column;">';
    
    chatHtml += '<div style="background:var(--primary); color:white; padding:15px; display:flex; align-items:center; gap:10px;">';
    chatHtml += '<button onclick="closeSupportChat()" style="background:transparent; border:none; color:white; font-size:20px;"><i class="fa-solid fa-arrow-right"></i></button>';
    chatHtml += '<h4 style="margin:0;">الدعم الفني - محادثة المستخدم</h4>';
    chatHtml += '</div>';
    
    chatHtml += '<div id="support-messages" style="flex:1; overflow-y:auto; padding:15px; background:#e5ddd5; display:flex; flex-direction:column;"></div>';
    
    chatHtml += '<div style="padding:10px; background:#fff; display:flex; gap:5px; border-top:1px solid #ddd;">';
    chatHtml += '<input type="text" id="support-input" placeholder="اكتب ردك..." style="flex:1; margin:0; border-radius:20px;">';
    chatHtml += '<button class="btn btn-primary" onclick="sendAdminSupportMessage(\'' + userId + '\')" style="width:50px; margin:0; border-radius:50%;"><i class="fa-solid fa-paper-plane"></i></button>';
    chatHtml += '</div>';
    
    chatHtml += '</div>';
    
    document.body.insertAdjacentHTML('beforeend', chatHtml);
    
    // تحميل رسائل هذا المستخدم
    loadAdminSupportMessages(userId);
}

async function loadAdminSupportMessages(userId) {
    var box = document.getElementById('support-messages');
    if (!box) return;

    var res = await _supabase.from('support_messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });

    box.innerHTML = '';
    res.data.forEach(function(m) {
        var isAdmin = m.sender_role === 'admin';
        var align = isAdmin ? 'flex-end' : 'flex-start';
        var bgColor = isAdmin ? '#dcf8c6' : '#fff';
        var senderName = isAdmin ? 'أنت (الدعم)' : 'المستخدم';
        
        box.innerHTML += '<div style="align-self:' + align + '; max-width:80%; margin-bottom:10px;">';
        box.innerHTML += '<div style="font-size:11px; color:#666; margin-bottom:3px;">' + senderName + '</div>';
        box.innerHTML += '<div style="background:' + bgColor + '; padding:8px 12px; border-radius:10px; box-shadow:0 1px 2px rgba(0,0,0,0.1); font-size:14px;">' + escHtml(m.message) + '</div>';
        box.innerHTML += '</div>';
    });
    
    box.scrollTop = box.scrollHeight;
}

async function sendAdminSupportMessage(userId) {
    var input = document.getElementById('support-input');
    var msg = input.value.trim();
    if (!msg) return;
    
    input.value = '';
    
    var res = await _supabase.from('support_messages').insert([{
        user_id: userId,
        sender_role: 'admin',
        message: msg
    }]);
    
    if (res.error) {
        Swal.fire('خطأ', res.error.message, 'error');
    } else {
        loadAdminSupportMessages(userId);
    }
}

// ==========================================
// 1. صفحة الدفع عبر QR (للتاجر)
// ==========================================
async function renderQrPayPage() {
    var container = document.getElementById('page-qr-pay');
    if (!container) return;

    var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-qrcode"></i> طلب دفع</h2>';
    c += '<div class="card">';
    c += '<label style="font-weight:bold;">المبلغ المطلوب (د.ل):</label>';
    c += '<input type="number" id="qr-amount" placeholder="مثلاً: 50" style="margin-bottom:15px;">';
    c += '<button class="btn btn-primary" onclick="generateQrCode()">إنشاء رمز QR</button>';
    c += '</div>';
    
    // حاوية رمز QR (مخفية في البداية)
    c += '<div id="qr-code-container" class="hidden" style="text-align:center;">';
    c += '<div class="card">';
    c += '<h4>امسح الرمز للدفع</h4>';
    c += '<canvas id="qr-canvas" style="margin:15px auto;"></canvas>';
    c += '<div id="qr-timer" style="font-size:24px; font-weight:bold; color:#e74c3c;"></div>';
    c += '<p id="qr-payment-id" style="font-size:12px; color:#666;"></p>';
    c += '</div></div>';

    container.innerHTML = c;
}

// ==========================================
// 2. توليد رمز QR
// ==========================================
async function generateQrCode() {
    var amount = parseFloat(document.getElementById('qr-amount').value);
    if (!amount || amount <= 0) return Swal.fire('تنبيه', 'أدخل مبلغاً صحيحاً', 'warning');

    Swal.fire({ title: 'جاري إنشاء الرمز...', didOpen: function() { Swal.showLoading(); } });

    // إنشاء طلب دفع في قاعدة البيانات
    var res = await _supabase.from('qr_payments').insert([{
        merchant_id: currentUser.id,
        amount: amount,
        status: 'pending'
    }]).select().single();

    if (res.error) return Swal.fire('خطأ', res.error.message, 'error');

    var paymentId = res.data.id;
    Swal.close();

    // إظهار رمز QR
    document.getElementById('qr-code-container').classList.remove('hidden');
    document.getElementById('qr-payment-id').innerText = 'رقم المعاملة: ' + paymentId;

    // توليد رمز QR يحتوي على معرف المعاملة
    var qrData = JSON.stringify({ payment_id: paymentId, amount: amount });
    QRCode.toCanvas(document.getElementById('qr-canvas'), qrData, { width: 200 });

    // بدء المؤقت التنازلي (3 دقائق)
    startQrTimer(paymentId);
}

// ==========================================
// 3. مؤقت QR التنازلي
// ==========================================
function startQrTimer(paymentId) {
    var timeLeft = 180; // 3 دقائق بالثواني
    var timerEl = document.getElementById('qr-timer');

    var interval = setInterval(function() {
        var mins = Math.floor(timeLeft / 60);
        var secs = timeLeft % 60;
        timerEl.innerText = mins + ':' + (secs < 10 ? '0' : '') + secs;

        if (timeLeft <= 0) {
            clearInterval(interval);
            timerEl.innerText = 'انتهت الصلاحية';
            // تحديث حالة الطلب إلى منتهي
            _supabase.from('qr_payments').update({ status: 'expired' }).eq('id', paymentId);
        }
        timeLeft--;
    }, 1000);
}

// ==========================================
// 4. مسح رمز QR (للزبون)
// ==========================================
function scanQrCode() {
    // فتح الكاميرا باستخدام html5-qrcode (سيتم إضافته لاحقاً)
    // هذا مجرد مثال، سنستخدم مكتبة html5-qrcode
    Swal.fire('تنبيه', 'ميزة المسح ستكون متاحة قريباً.', 'info');
}

// ==========================================
// 5. تأكيد الدفع (للزبون)
// ==========================================
async function confirmQrPayment(paymentId) {
    Swal.fire({ title: 'جاري الدفع...', didOpen: function() { Swal.showLoading(); } });

    var res = await _supabase.rpc('confirm_qr_payment', { p_payment_id: paymentId });

    if (res.error) {
        Swal.fire('خطأ', res.error.message, 'error');
    } else {
        Swal.fire('تم', 'تم الدفع بنجاح!', 'success');
        navTo('home');
    }
}

// ==========================================
// فتح الكاميرا لمسح رمز QR (للزبون)
// ==========================================
function openQrScanner() {
    // إنشاء واجهة المسح
    var scannerHtml = '<div id="qr-scanner-overlay" style="position:fixed; top:0; left:0; right:0; bottom:0; background:#000; z-index:9999; display:flex; flex-direction:column;">';
    scannerHtml += '<div style="background:var(--primary); color:white; padding:15px; display:flex; align-items:center; gap:10px;">';
    scannerHtml += '<button onclick="closeQrScanner()" style="background:transparent; border:none; color:white; font-size:20px;"><i class="fa-solid fa-arrow-right"></i></button>';
    scannerHtml += '<h4 style="margin:0;">امسح رمز QR للدفع</h4>';
    scannerHtml += '</div>';
    scannerHtml += '<div id="qr-reader" style="flex:1; background:#000;"></div>';
    scannerHtml += '</div>';
    
    document.body.insertAdjacentHTML('beforeend', scannerHtml);
    
    // بدء المسح
    var html5QrcodeScanner = new Html5QrcodeScanner(
        "qr-reader", { fps: 10, qrbox: 250 }, false
    );
    
    html5QrcodeScanner.render(function(decodedText, decodedResult) {
        // عند المسح بنجاح، نغلق الكاميرا ونعالج البيانات
        html5QrcodeScanner.clear();
        document.getElementById('qr-scanner-overlay').remove();
        
        try {
            var data = JSON.parse(decodedText);
            if (data.payment_id) {
                // عرض تفاصيل الدفع للزبون
                showPaymentDetails(data.payment_id);
            } else {
                Swal.fire('خطأ', 'رمز QR غير صالح.', 'error');
            }
        } catch (e) {
            Swal.fire('خطأ', 'رمز QR غير صالح.', 'error');
        }
    });
}

// إغلاق الكاميرا
function closeQrScanner() {
    var scanner = document.getElementById('qr-scanner-overlay');
    if (scanner) scanner.remove();
}

// عرض تفاصيل الدفع بعد المسح
async function showPaymentDetails(paymentId) {
    Swal.fire({ title: 'جاري التحقق...', didOpen: function() { Swal.showLoading(); } });

    // 1. جلب تفاصيل الدفع من جدول qr_payments (بدون علاقة)
    var res = await _supabase.from('qr_payments').select('*').eq('id', paymentId).single();
    
    if (res.error || !res.data) {
        return Swal.fire('خطأ', 'لم يتم العثور على طلب الدفع.', 'error');
    }

    var payment = res.data;

    // 2. جلب اسم التاجر من جدول profiles (بشكل منفصل)
    var merchantRes = await _supabase.from('profiles').select('full_name').eq('id', payment.merchant_id).maybeSingle();
    var merchantName = merchantRes.data ? merchantRes.data.full_name : 'التاجر';

    // 3. عرض تفاصيل الدفع
    Swal.fire({
        title: 'تأكيد الدفع',
        html: '<div style="text-align:center;">' +
            '<p>التاجر: <b>' + escHtml(merchantName) + '</b></p>' +
            '<p>المبلغ: <b style="font-size:24px; color:var(--accent);">' + payment.amount + ' د.ل</b></p>' +
            '<p style="font-size:12px; color:#666;">رقم المعاملة: ' + payment.id.substring(0, 8) + '...</p>' +
            '</div>',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'تأكيد الدفع',
        cancelButtonText: 'إلغاء'
    }).then(function(result) {
        if (result.isConfirmed) {
            confirmQrPayment(payment.id);
        }
    });
}

// تأكيد الدفع (تستدعي دالة قاعدة البيانات)
async function confirmQrPayment(paymentId) {
    Swal.fire({ title: 'جاري الدفع...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    try {
        // ✅ 1. تحديث client_id في طلب الدفع ليكون المستخدم الحالي (الزبون)
        var updateRes = await _supabase
            .from('qr_payments')
            .update({ client_id: currentUser.id })
            .eq('id', paymentId)
            .eq('status', 'pending');

        if (updateRes.error) {
            throw new Error('فشل تحديث بيانات الدفع: ' + updateRes.error.message);
        }

        // ✅ 2. استدعاء دالة الدفع في قاعدة البيانات
        var res = await _supabase.rpc('confirm_qr_payment', { p_payment_id: paymentId });

        if (res.error) {
            throw new Error(res.error.message);
        }

        Swal.fire('تم', 'تم الدفع بنجاح!', 'success');
        navTo('home');

    } catch (err) {
        Swal.fire('خطأ', err.message, 'error');
    }
}

// ==========================================
// 1. صفحة الاسترجاع (للزبون)
// ==========================================
function renderQrRefundPage() {
    var container = document.getElementById('page-qr-refund');
    if (!container) return;

    var c = '<h2 style="color:var(--primary); margin-bottom:15px;"><i class="fa-solid fa-rotate-left"></i> استرجاع عملية دفع</h2>';
    c += '<div class="card">';
    c += '<label style="font-weight:bold;">رقم المعاملة:</label>';
    c += '<input type="text" id="refund-payment-id" placeholder="أدخل رقم المعاملة من الإيصال" style="margin-bottom:15px;" dir="ltr">';
    c += '<button class="btn btn-primary" onclick="searchPaymentForRefund()">بحث</button>';
    c += '</div>';
    c += '<div id="refund-details-container" class="hidden"></div>';

    container.innerHTML = c;
}

// ==========================================
// 2. البحث عن المعاملة
// ==========================================
async function searchPaymentForRefund() {
    var paymentId = document.getElementById('refund-payment-id').value.trim();
    if (!paymentId) return Swal.fire('تنبيه', 'أدخل رقم المعاملة', 'warning');

    Swal.fire({ title: 'جاري البحث...', didOpen: function() { Swal.showLoading(); } });

    var res = await _supabase.from('qr_payments').select('*').eq('id', paymentId).eq('status', 'paid').maybeSingle();

    if (res.error || !res.data) {
        return Swal.fire('خطأ', 'لم يتم العثور على معاملة مدفوعة بهذا الرقم.', 'error');
    }

    var payment = res.data;

    // جلب اسم التاجر
    var merchantRes = await _supabase.from('profiles').select('full_name').eq('id', payment.merchant_id).maybeSingle();
    var merchantName = merchantRes.data ? merchantRes.data.full_name : 'التاجر';

    // عرض تفاصيل المعاملة
    var c = '<div class="card" style="border-right:4px solid #e74c3c;">';
    c += '<h4>تفاصيل المعاملة</h4>';
    c += '<p>التاجر: <b>' + escHtml(merchantName) + '</b></p>';
    c += '<p>المبلغ: <b style="color:var(--accent); font-size:20px;">' + payment.amount + ' د.ل</b></p>';
    c += '<p>التاريخ: ' + new Date(payment.paid_at).toLocaleString('ar-EG') + '</p>';
    c += '<p>رقم المعاملة: <span dir="ltr">' + payment.id + '</span></p>';
    c += '<button class="btn btn-danger" onclick="confirmRefund(\'' + payment.id + '\')">تأكيد الاسترجاع</button>';
    c += '</div>';

    document.getElementById('refund-details-container').innerHTML = c;
    document.getElementById('refund-details-container').classList.remove('hidden');
}

// ==========================================
// 3. تأكيد الاسترجاع
// ==========================================
async function confirmRefund(paymentId) {
    var confirm = await Swal.fire({
        title: 'تأكيد الاسترجاع',
        text: 'سيتم إرجاع المبلغ كاملاً إلى محفظتك (العمولة لا تُسترد). هل أنت متأكد؟',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'نعم، استرجع',
        cancelButtonText: 'تراجع'
    });
    if (!confirm.isConfirmed) return;

    Swal.fire({ title: 'جاري الاسترجاع...', allowOutsideClick: false, didOpen: function() { Swal.showLoading(); } });

    var res = await _supabase.rpc('request_qr_refund', { p_payment_id: paymentId, p_reason: 'طلب الزبون' });

    if (res.error) {
        Swal.fire('خطأ', res.error.message, 'error');
    } else {
        Swal.fire('تم', 'تم الاسترجاع بنجاح!', 'success');
        renderQrRefundPage(); // تحديث الصفحة
    }
}

// ==========================================
// تحميل مدفوعات QR للوحة الإدارة
// ==========================================
async function loadAdminQrPayments() {
    var box = document.getElementById('admin-qr-payments-list');
    if (!box) return;

    box.innerHTML = '<p style="text-align:center;"><i class="fa-solid fa-spinner fa-spin"></i> جاري التحميل...</p>';

    var res = await _supabase.from('qr_payments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

    if (res.error) {
        box.innerHTML = '<p style="color:red;">حدث خطأ: ' + res.error.message + '</p>';
        return;
    }

    if (!res.data || res.data.length === 0) {
        box.innerHTML = '<p style="text-align:center; color:#999;">لا توجد مدفوعات QR حالياً.</p>';
        return;
    }

    var html = '';
    res.data.forEach(function(p) {
        var statusText = p.status === 'paid' ? '✅ مدفوع' : (p.status === 'pending' ? '⏳ قيد الانتظار' : (p.status === 'expired' ? '❌ منتهي' : (p.status === 'refunded' ? '↩️ مسترجع' : p.status)));
        html += '<div class="card" style="padding:15px; margin-bottom:10px;">';
        html += '<span>المبلغ: <b>' + p.amount + ' د.ل</b></span><br>';
        html += '<span>الحالة: ' + statusText + '</span><br>';
        html += '<span>التاريخ: ' + new Date(p.created_at).toLocaleString('ar-EG') + '</span><br>';
        html += '<span style="font-size:11px; color:#666;" dir="ltr">' + p.id + '</span>';
        html += '</div>';
    });

    box.innerHTML = html;
}

// ✅ دالة عرض الصورة مع Skeleton Loader
function renderImageWithSkeleton(src, className, style) {
    var imgId = 'img-' + Math.random().toString(36).substring(2, 10);
    var skeletonId = 'skel-' + imgId;
    var html = '<div id="' + skeletonId + '" class="skeleton-image" style="' + (style || 'width:100%; height:100%;') + '"></div>';
    html += '<img id="' + imgId + '" src="' + src + '" class="' + (className || '') + '" style="' + (style || 'width:100%; height:100%;') + ' display:none;" onload="document.getElementById(\'' + skeletonId + '\').style.display=\'none\'; this.style.display=\'block\';" onerror="this.src=\'https://cdn-icons-png.flaticon.com/512/3135/3135715.png\'; document.getElementById(\'' + skeletonId + '\').style.display=\'none\'; this.style.display=\'block\';" />';
    return html;
}