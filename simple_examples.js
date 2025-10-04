/**
 * Simple Examples for Kendez.NikSms JavaScript SDK
 * This file contains simple examples for each SDK method
 */

const { NiksmsRestClient } = require('niksms-sdk');

async function runAllExamples() {
    console.log("Kendez.NikSms JavaScript SDK - Simple Examples");
    console.log("=".repeat(50));

    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key
    const senderNumber = "10008663";
    const recipientNumber = "09123456789";

    try {
        // Create client
        const client = new NiksmsRestClient({
            apiKey: apiKey
        });

        // 1. Send single SMS
        console.log("\n1. Send Single SMS:");
        const singleResult = await client.sendSingle({
            SenderNumber: senderNumber,
            Phone: recipientNumber,
            Message: "Hello from NikSms JavaScript SDK!"
        });
        console.log("Result:", JSON.stringify(singleResult, null, 2));

        // 2. Send group SMS
        console.log("\n2. Send Group SMS:");
        const groupResult = await client.sendGroup({
            SenderNumber: senderNumber,
            Message: "Group message",
            Recipients: [
                { Phone: recipientNumber, MessageId: "msg1" },
                { Phone: "09987654321", MessageId: "msg2" }
            ]
        });
        console.log("Result:", JSON.stringify(groupResult, null, 2));

        // 3. Send OTP
        console.log("\n3. Send OTP:");
        const otpResult = await client.sendOtp({
            SenderNumber: senderNumber,
            Phone: recipientNumber,
            Message: "Your OTP code is: 123456"
        });
        console.log("Result:", JSON.stringify(otpResult, null, 2));

        // 4. Send PTP SMS
        console.log("\n4. Send PTP SMS:");
        const ptpResult = await client.sendPtp({
            SenderNumber: senderNumber,
            Recipients: [
                { 
                    Phone: recipientNumber, 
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
        console.log("Result:", JSON.stringify(ptpResult, null, 2));

        // 5. Get credit/balance
        console.log("\n5. Get Balance:");
        const creditResult = await client.getCredit();
        console.log("Balance:", JSON.stringify(creditResult, null, 2));

        // 6. Get panel expire date
        console.log("\n6. Get Panel Expire Date:");
        const expireResult = await client.getPanelExpireDate();
        console.log("Expire Date:", JSON.stringify(expireResult, null, 2));

        // 7. Check SMS status
        console.log("\n7. Check SMS Status:");
        const statusResult = await client.getSmsStatus({
            MessageIds: ["12345", "67890"] // Replace with actual message IDs
        });
        console.log("Status:", JSON.stringify(statusResult, null, 2));

        console.log("\n" + "=".repeat(52));
        console.log("Examples completed!");

    } catch (error) {
        console.error("\nError:", error.message);
        console.log("\nMake sure to:");
        console.log("1. Replace 'your_api_key_here' with your actual API key");
        console.log("2. Check your internet connection");
        console.log("3. Verify your API key is correct");
    }

    console.log("\nNote: Replace 'your_api_key_here' with your actual API key");
}

// Run all examples
runAllExamples();
