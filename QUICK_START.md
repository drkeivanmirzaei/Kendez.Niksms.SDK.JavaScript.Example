# راهنمای سریع - NikSms JavaScript SDK

## 📦 نصب

```bash
npm install niksms-sdk
```

یا با Yarn:

```bash
yarn add niksms-sdk
```

## 🔑 دریافت API Key

1. به [webservice.niksms.com](https://webservice.niksms.com) بروید
2. ثبت‌نام کنید
3. API Key خود را از پنل کاربری دریافت کنید

## 🚀 نمونه‌های ساده

### 1. ارسال SMS ساده

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

// ایجاد کلاینت
const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

// ارسال SMS
const result = await client.sendSingle({
    SenderNumber: "10008663",
    Phone: "09123456789",
    Message: "سلام! این یک پیام تست است."
});

console.log(JSON.stringify(result, null, 2));
```

### 2. ارسال SMS گروهی

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

// ارسال گروهی
const result = await client.sendGroup({
    SenderNumber: "10008663",
    Message: "پیام گروهی",
    Recipients: [
        { Phone: "09123456789", MessageId: "msg1" },
        { Phone: "09987654321", MessageId: "msg2" }
    ]
});

console.log(JSON.stringify(result, null, 2));
```

### 3. ارسال OTP

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

const result = await client.sendOtp({
    SenderNumber: "10008663",
    Phone: "09123456789",
    Message: "کد تایید شما: 123456"
});

console.log(JSON.stringify(result, null, 2));
```

### 4. ارسال PTP (هر نفر پیام متفاوت)

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

const result = await client.sendPtp({
    SenderNumber: "10008663",
    Recipients: [
        { 
            Phone: "09123456789", 
            Message: "سلام علی!", 
            MessageId: "ptp1" 
        },
        { 
            Phone: "09987654321", 
            Message: "سلام رضا!", 
            MessageId: "ptp2" 
        }
    ]
});

console.log(JSON.stringify(result, null, 2));
```

### 5. دریافت موجودی

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

const balance = await client.getCredit();
console.log("موجودی شما:", JSON.stringify(balance, null, 2));
```

### 6. دریافت تاریخ انقضای پنل

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

const expireDate = await client.getPanelExpireDate();
console.log("تاریخ انقضا:", JSON.stringify(expireDate, null, 2));
```

### 7. بررسی وضعیت SMS

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

const status = await client.getSmsStatus({
    MessageIds: ["12345", "67890"]
});

console.log(JSON.stringify(status, null, 2));
```

### 8. استفاده از gRPC

```javascript
const { NiksmsGrpcClient } = require('niksms-sdk');

const client = new NiksmsGrpcClient({
    apiKey: "your_api_key"
});

// استفاده از کلاینت gRPC
const result = await client.sendSingle({
    SenderNumber: "10008663",
    Phone: "09123456789",
    Message: "سلام!"
});

console.log(JSON.stringify(result, null, 2));
```

## 📁 فایل‌های نمونه

- `send_single_sms.js` - ارسال SMS ساده
- `send_group_sms.js` - ارسال SMS گروهی
- `send_otp.js` - ارسال OTP
- `send_ptp_sms.js` - ارسال PTP SMS
- `get_balance.js` - دریافت موجودی
- `get_panel_expire_date.js` - دریافت تاریخ انقضا
- `check_status.js` - بررسی وضعیت
- `grpc_example.js` - نمونه gRPC
- `simple_examples.js` - همه نمونه‌ها در یک فایل
- `index.js` - منوی تعاملی

## 🏃‍♂️ اجرای نمونه‌ها

```bash
# نصب وابستگی‌ها
npm install

# اجرای منوی تعاملی
npm start

# ارسال SMS ساده
npm run send-single

# ارسال SMS گروهی
npm run send-group

# ارسال OTP
npm run send-otp

# همه نمونه‌ها
npm run examples

# یا مستقیماً
node send_single_sms.js
node simple_examples.js
```

## ⚠️ نکات مهم

1. **API Key را جایگزین کنید**: `"your_api_key"` را با API Key واقعی خود جایگزین کنید
2. **شماره فرستنده**: از شماره‌های معتبر استفاده کنید
3. **شماره گیرنده**: شماره موبایل گیرنده باید معتبر باشد
4. **پیام**: متن پیام را به فارسی یا انگلیسی بنویسید
5. **async/await**: همه متدها async هستند
6. **JSON Output**: نتایج به صورت JSON نمایش داده می‌شوند

## 🔧 مدیریت خطا

```javascript
try {
    const result = await client.sendSingle({
        SenderNumber: "10008663",
        Phone: "09123456789",
        Message: "تست"
    });
    console.log("موفق:", JSON.stringify(result));
} catch (error) {
    console.error("خطا:", error.message);
}
```

## 🔄 تفاوت REST و gRPC

- **REST**: پیاده‌سازی کامل و آماده استفاده
- **gRPC**: در حال توسعه (پیاده‌سازی در حال تکمیل)

## 🌐 استفاده در مرورگر

```html
<!DOCTYPE html>
<html>
<head>
    <title>NikSms SDK Example</title>
</head>
<body>
    <script src="https://unpkg.com/niksms-sdk/dist/index.js"></script>
    <script>
        const client = new NiksmsRestClient({
            apiKey: "your_api_key"
        });
        
        client.sendSingle({
            SenderNumber: "10008663",
            Phone: "09123456789",
            Message: "Hello from browser!"
        }).then(result => {
            console.log(result);
        });
    </script>
</body>
</html>
```

## 📞 پشتیبانی

- وب‌سایت: [webservice.niksms.com](https://webservice.niksms.com)
- NPM: [niksms-sdk](https://www.npmjs.com/package/niksms-sdk)
- مستندات: [docs.webservice.niksms.com](https://docs.webservice.niksms.com)
