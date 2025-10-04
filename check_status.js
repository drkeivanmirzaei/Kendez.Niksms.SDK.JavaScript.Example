/**
 * Simple example: Check SMS Status
 */

const { NiksmsRestClient } = require('niksms-sdk');

async function checkStatus() {
    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key
    const messageIds = ["12345", "67890"]; // Replace with actual message IDs

    try {
        // Create client
        const client = new NiksmsRestClient({
            apiKey: apiKey
        });

        // Check status
        const result = await client.getSmsStatus({
            MessageIds: messageIds
        });

        console.log("SMS Status:");
        console.log("Result:", JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Error:", error.message);
        console.log("\nMake sure to:");
        console.log("1. Replace 'your_api_key_here' with your actual API key");
        console.log("2. Replace message IDs with actual message IDs");
        console.log("3. Check your internet connection");
        console.log("4. Verify your API key is correct");
    }
}

// Run the example
checkStatus();
