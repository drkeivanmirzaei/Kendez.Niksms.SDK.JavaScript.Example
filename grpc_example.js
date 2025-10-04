/**
 * Simple example: Using gRPC Client
 * Note: gRPC implementation is currently pending
 */

const { NiksmsGrpcClient } = require('niksms-sdk');

async function grpcExample() {
    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key
    const senderNumber = "10008663";
    const recipientNumber = "09123456789";

    try {
        // Create gRPC client
        const client = new NiksmsGrpcClient({
            apiKey: apiKey
        });

        // Send SMS via gRPC
        const result = await client.sendSingle({
            SenderNumber: senderNumber,
            Phone: recipientNumber,
            Message: "Hello from gRPC!"
        });

        console.log("SMS sent via gRPC!");
        console.log("Result:", JSON.stringify(result, null, 2));

        // Get balance via gRPC
        const balance = await client.getCredit();
        console.log("Balance via gRPC:", JSON.stringify(balance, null, 2));

    } catch (error) {
        console.error("Error:", error.message);
        console.log("\nNote: gRPC implementation is currently pending.");
        console.log("Use REST client for now.");
    }
}

// Run the example
grpcExample();
