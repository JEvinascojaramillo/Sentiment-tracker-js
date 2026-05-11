/**
 * Project: Crypto Sentiment & RSI Tracker
 * Author: Juan Esteban Vinasco Jaramillo
 * Description: Basic logic to determine market action based on RSI levels.
 */

// 1. DATA INITIALIZATION (Variables)
const cryptoPair = "BTC/USDT";
const currentPrice = 64500.50;
const rsiValue = 28; // Example: Oversold condition
const isTrendBullish = true;

console.log("--- 📊 MARKET ANALYSIS START ---");
console.log("Analyzing: " + cryptoPair);
console.log("Current Price: $" + currentPrice);

// 2. TRADING LOGIC (Conditional Statements)
if (rsiValue <= 30) {
    // Bullish signal: Oversold
    console.log("SIGNAL: Oversold Condition 🟢");
    console.log("RECOMMENDATION: Look for BUY entries.");

} else if (rsiValue >= 70) {
    // Bearish signal: Overbought
    console.log("SIGNAL: Overbought Condition 🔴");
    console.log("RECOMMENDATION: Look for SELL entries.");

} else {
    // Neutral signal
    console.log("SIGNAL: Neutral Market ⚪");
    console.log("RECOMMENDATION: Stay Patient / No Trade.");
}

// 3. FINAL LOG
console.log("--- ANALYSIS COMPLETE ---");
