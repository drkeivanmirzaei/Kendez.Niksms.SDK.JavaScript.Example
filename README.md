# Kendez.NikSms JavaScript SDK Examples

This repository contains simple examples for using the Kendez NikSms JavaScript SDK.

## Installation

Install the SDK using npm:

```bash
npm install niksms-sdk
```

Or with Yarn:

```bash
yarn add niksms-sdk
```

## Quick Start

1. **Get your API Key** from [webservice.niksms.com](https://webservice.niksms.com)
2. **Replace API Key** in the example files
3. **Run examples** using npm scripts or Node.js directly

## Examples

### Interactive Menu
```bash
npm start
```

### Individual Examples
```bash
npm run send-single    # Send Single SMS
npm run send-group     # Send Group SMS
npm run send-otp       # Send OTP
npm run send-ptp       # Send PTP SMS
npm run get-balance    # Get Balance
npm run get-expire     # Get Panel Expire Date
npm run check-status   # Check SMS Status
npm run grpc-example   # gRPC Example
npm run examples       # Run All Examples
```

### Direct Node.js
```bash
node send_single_sms.js
node simple_examples.js
```

## SDK Features

- ✅ **REST API Support** - Fully implemented
- 🔄 **gRPC Support** - In development
- 📦 **TypeScript Support** - Full type definitions
- 🛡️ **Error Handling** - Comprehensive error handling
- 📱 **All SMS Types** - Single, Group, OTP, PTP
- 🌐 **Browser Support** - Works in browsers and Node.js
- 🎯 **Interactive CLI** - Easy-to-use command-line interface

## Browser Usage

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

## Documentation

- [Quick Start Guide (Persian)](QUICK_START.md)
- [Simple README (English)](SIMPLE_README.md)
- [SDK Documentation](https://docs.webservice.niksms.com)

## Support

- Website: [webservice.niksms.com](https://webservice.niksms.com)
- NPM: [niksms-sdk](https://www.npmjs.com/package/niksms-sdk)
- Issues: [GitHub Issues](https://github.com/drkeivanmirzaei/Kendez.Niksms.SDK.JavaScript)

## License

MIT License - see [LICENSE](LICENSE) file for details.
