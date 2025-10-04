/**
 * Simple example: Get Panel Expire Date
 */

const { NiksmsRestClient } = require('niksms-sdk');

async function getPanelExpireDate() {
    // Configuration
    const apiKey = "your_api_key_here"; // Replace with your actual API key

    try {
        // Create client
        const client = new NiksmsRestClient({
            apiKey: apiKey
        });

        // Get panel expire date
        const result = await client.getPanelExpireDate();

        console.log("Panel Expire Date:");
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
getPanelExpireDate();
