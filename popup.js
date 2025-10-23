// popup.js: This script adds interactivity to the popup, handling user inputs like writing, audio, images, and AI calls.

// Wait for the page to load before adding event listeners
document.addEventListener('DOMContentLoaded', () => {
  console.log("Popup script is running...");  // Confirm the script is active

  // 1. Handle the "Generate AI Prompt" button
  document.getElementById('generatePrompt').addEventListener('click', () => {
    const userInput = document.getElementById('entryText').value;  // Get text from the textarea
    if (userInput) {
      chrome.runtime.sendMessage({ action: "generatePrompt", input: userInput }, (response) => {
        // Response comes from background.js
        document.getElementById('outputArea').innerText = response.result;  // Display the AI-generated prompt
      });
    } else {
      alert("Please write something first!");  // Simple check for empty input
    }
  });

  // 2. Handle audio recording
  document.getElementById('recordAudio').addEventListener('click', async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });  // Request access to the microphone
      const mediaRecorder = new MediaRecorder(stream);
      let audioChunks = [];

      mediaRecorder.addEventListener('dataavailable', (event) => {
        audioChunks.push(event.data);  // Collect audio data
      });

      mediaRecorder.addEventListener('stop', () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });  // Create a blob from recorded audio
        const audioUrl = URL.createObjectURL(audioBlob);
        // For your app, you could send this to an AI API for transcription (e.g., via background.js)
        console.log("Audio recorded!");  // Log for now; add more logic later
        // Example: Display or process the audio
        const audioElement = document.createElement('audio');
        audioElement.src = audioUrl;
        document.getElementById('outputArea').appendChild(audioElement);  // Add to the page
      });

      mediaRecorder.start();  // Start recording
      setTimeout(() => { mediaRecorder.stop(); }, 5000);  // Stop after 5 seconds (for testing; make it user-controlled)
    } catch (error) {
      console.error("Audio recording error:", error);
      alert("Microphone access denied. Please check permissions.");
    }
  });

  document.getElementById('stopRecording').addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();  // Stop the recorder
      console.log("Stopping recording...");  // Log for debugging
    }
  });

  
  document.getElementById('uploadImage').addEventListener('change', (event) => {
    const file = event.target.files[0];  
    if (file && file.type.startsWith('image/')) {
      const img = document.createElement('img');  // Create a new image element
      img.src = URL.createObjectURL(file);  // Set the source to the uploaded file
      img.classList.add('stuck-image');  // Add a class for styling (defined in styles.css)
      document.getElementById('stuckImages').appendChild(img);  // Add the image to the diary page
    } else {
      alert("Please upload a valid image file.");
    }
  });

 
});

