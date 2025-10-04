/**
 * Simple example: Send Single SMS
 */

const { NiksmsRestClient } = require('niksms-sdk');

async function sendSingleSms() {
    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key
    const senderNumber = "10008663";
    const recipientNumber = "09123456789";
    const message = "Hello from NikSms JavaScript SDK!";

    try {
        // Create client
        const client = new NiksmsRestClient({
            apiKey: apiKey
        });

        // Send SMS
        const result = await client.sendSingle({
            SenderNumber: senderNumber,
            Phone: recipientNumber,
            Message: message
        });

        console.log("SMS sent successfully!");
        console.log("Result:", JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Error:", error.message);
        console.log("\nMake sure to:");
        console.log("1. Replace 'your_api_key_here' with your actual API key");
        console.log("2. Check your internet connection");
        console.log("3. Verify your API key is correct");
    }
}

// Run the example
sendSingleSms();
