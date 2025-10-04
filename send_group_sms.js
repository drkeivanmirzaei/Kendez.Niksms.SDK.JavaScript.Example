/**
 * Simple example: Send Group SMS
 */

const { NiksmsRestClient } = require('niksms-sdk');

async function sendGroupSms() {
    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key
    const senderNumber = "10008663";
    const message = "Group message from NikSms JavaScript SDK";

    try {
        // Create client
        const client = new NiksmsRestClient({
            apiKey: apiKey
        });

        // Send group SMS
        const result = await client.sendGroup({
            SenderNumber: senderNumber,
            Message: message,
            Recipients: [
                { Phone: "09123456789", MessageId: "msg1" },
                { Phone: "09987654321", MessageId: "msg2" }
            ]
        });

        console.log("Group SMS sent successfully!");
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
sendGroupSms();
