/**
 * Simple example: Get Account Balance
 */

const { NiksmsRestClient } = require('niksms-sdk');

async function getBalance() {
    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key

    try {
        // Create client
        const client = new NiksmsRestClient({
            apiKey: apiKey
        });

        // Get balance
        const result = await client.getCredit();

        console.log("Account Balance:");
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
getBalance();
