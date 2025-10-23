

console.log("Background script is starting...");  // Logs a message to confirm the script is running

// Step 1: Define a simple function for logging messages (as we started earlier)
function logMessage(message) {
  console.log(message);  // This outputs the message to the browser's console for debugging
}

// Call the function to test it
logMessage("Background script is active and ready!");

// Step 2: Async function for generating AI prompts (using Chrome's AI API)
async function generateAIPrompt(userInput) {
  try {
    const promptOptions = {
      model: 'gemini-nano',  // Use the Gemini Nano model as per the hackathon APIs
      prompt: userInput  // The input string, e.g., "Generate a prompt for a travel journal"
    };
    const response = await chrome.ai.prompt(promptOptions);  // Call the API and wait for the response
    return response.text;  // Return the generated text (e.g., the prompt)
  } catch (error) {
    console.error("Error in AI prompt generation:", error);  // Log errors for debugging
    return "Failed to generate prompt. Please try again later.";  // Fallback message
  }
}


// This won't run automatically; you can call it from other parts of your extension
generateAIPrompt("Generate a unique prompt for a travel adventure").then(result => {
  logMessage("AI Prompt Result: " + result);  // Logs the result to the console
});

// Step 3: Add event listening for when the extension is installed or updated
chrome.runtime.onInstalled.addListener(() => {
  logMessage("Extension installed or updated! Initializing background tasks.");
  
});

// Optional: If you want to handle messages from other parts of the extension (e.g., popup.js)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "generatePrompt") {  // Example: If popup.js sends a message
    generateAIPrompt(request.input).then(response => {
      sendResponse({ result: response });  // Send the result back
    });
    return true;  // Indicates that the response is asynchronous
  }
});