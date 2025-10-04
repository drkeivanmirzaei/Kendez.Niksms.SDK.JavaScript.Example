# Kendez.NikSms JavaScript SDK - Simple Examples

Simple examples for using the NikSms JavaScript SDK

## Installation

```bash
npm install niksms-sdk
```

Or with Yarn:

```bash
yarn add niksms-sdk
```

## Configuration

Before running examples, replace your API Key in the files:

```javascript
const apiKey = "your_actual_api_key_here";
```

## Simple Examples

### 1. Send Single SMS
```bash
npm run send-single
```

### 2. Send Group SMS
```bash
npm run send-group
```

### 3. Send OTP
```bash
npm run send-otp
```

### 4. Send PTP SMS
```bash
npm run send-ptp
```

### 5. Get Balance
```bash
npm run get-balance
```

### 6. Get Panel Expire Date
```bash
npm run get-expire
```

### 7. Check SMS Status
```bash
npm run check-status
```

### 8. gRPC Example
```bash
npm run grpc-example
```

### 9. Interactive Menu
```bash
npm start
```

### 10. All Examples
```bash
npm run examples
```

## Simple Code

```javascript
const { NiksmsRestClient } = require('niksms-sdk');

// Create client
const client = new NiksmsRestClient({
    apiKey: "your_api_key"
});

// Send SMS
const result = await client.sendSingle({
    SenderNumber: "10008663",
    Phone: "09123456789",
    Message: "Hello!"
});

console.log(JSON.stringify(result, null, 2));
```

## Key Features

- **REST API**: Fully implemented and ready to use
- **gRPC Support**: Currently in development
- **TypeScript Support**: Full type definitions included
- **Error Handling**: Comprehensive error handling
- **JSON Output**: Clean JSON formatted responses
- **Browser Support**: Works in both Node.js and browsers
- **Interactive Menu**: Easy-to-use command-line interface

## Browser Usage

```html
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
```

## Get API Key

1. Go to [webservice.niksms.com](https://webservice.niksms.com)
2. Register
3. Get your API Key from user panel
