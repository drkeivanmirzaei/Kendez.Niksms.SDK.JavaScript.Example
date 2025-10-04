/**
 * Simple example: Send PTP (Point to Point) SMS
 */

const { NiksmsRestClient } = require('niksms-sdk');

async function sendPtpSms() {
    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key
    const senderNumber = "10008663";

    try {
        // Create client
        const client = new NiksmsRestClient({
            apiKey: apiKey
        });

        // Send PTP SMS (each person gets a different message)
        const result = await client.sendPtp({
            SenderNumber: senderNumber,
            Recipients: [
                { 
                    Phone: "09123456789", 
                    Message: "Hello Ali!", 
                    MessageId: "ptp1" 
                },
                { 
                    Phone: "09987654321", 
                    Message: "Hello Reza!", 
                    MessageId: "ptp2" 
                }
            ]
        });

        console.log("PTP SMS sent successfully!");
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
sendPtpSms();
