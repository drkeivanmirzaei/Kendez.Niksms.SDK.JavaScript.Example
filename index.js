/**
 * Main entry point for NikSms JavaScript SDK Examples
 */

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log("\n" + "=".repeat(50));
    console.log("Kendez.NikSms JavaScript SDK - Examples Menu");
    console.log("=".repeat(50));
    console.log("1. Send Single SMS");
    console.log("2. Send Group SMS");
    console.log("3. Send OTP");
    console.log("4. Send PTP SMS");
    console.log("5. Get Balance");
    console.log("6. Get Panel Expire Date");
    console.log("7. Check SMS Status");
    console.log("8. gRPC Example");
    console.log("9. Run All Examples");
    console.log("0. Exit");
    console.log("=".repeat(50));
}

function runExample(choice) {
    const examples = {
        '1': () => require('./send_single_sms.js'),
        '2': () => require('./send_group_sms.js'),
        '3': () => require('./send_otp.js'),
        '4': () => require('./send_ptp_sms.js'),
        '5': () => require('./get_balance.js'),
        '6': () => require('./get_panel_expire_date.js'),
        '7': () => require('./check_status.js'),
        '8': () => require('./grpc_example.js'),
        '9': () => require('./simple_examples.js')
    };

    if (examples[choice]) {
        console.log("\nRunning example...\n");
        examples[choice]();
    } else if (choice === '0') {
        console.log("Goodbye!");
        rl.close();
        return;
    } else {
        console.log("Invalid choice. Please try again.");
    }

    // Show menu again after running example
    setTimeout(() => {
        askForChoice();
    }, 2000);
}

function askForChoice() {
    rl.question('\nEnter your choice (0-9): ', (choice) => {
        runExample(choice);
    });
}

// Start the interactive menu
showMenu();
askForChoice();
