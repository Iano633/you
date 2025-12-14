// Get references to all necessary HTML elements
const proposalContainer = document.getElementById('proposalContainer');
const responseContainer = document.getElementById('responseContainer');
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const responseMessage = document.getElementById('responseMessage');
const noOptions = document.getElementById('noOptions');
const tryAgainButton = document.getElementById('tryAgainButton');
const cancelButton = document.getElementById('cancelButton');

// --- Event Listener for YES Button ---
yesButton.addEventListener('click', () => {
    // 1. Hide the main question
    proposalContainer.classList.add('hidden');
    
    // 2. Set the success message
    responseMessage.textContent = "Thank you so much for saying YES! ❤️ I'm so happy!";
    
    // 3. Show the response container
    responseContainer.classList.remove('hidden');
});

// --- Event Listener for NO Button ---
noButton.addEventListener('click', () => {
    // 1. Hide the main question
    proposalContainer.classList.add('hidden');

    // 2. Set the 'try again' message
    responseMessage.textContent = "Aww, that's okay. Are you sure, or would you like to consider again?";
    
    // 3. Show the response container and the try again options
    responseContainer.classList.remove('hidden');
    noOptions.classList.remove('hidden');
});


// --- Event Listener for TRY AGAIN Button (after 'No') ---
tryAgainButton.addEventListener('click', () => {
    // 1. Hide the response container
    responseContainer.classList.add('hidden');
    noOptions.classList.add('hidden');

    // 2. Show the original proposal again
    proposalContainer.classList.remove('hidden');
});


// --- Event Listener for CANCEL Button (after 'No') ---
cancelButton.addEventListener('click', () => {
    // Set a final 'cancellation' message
    responseMessage.textContent = "I understand. Thank you for thinking about it. No worries at all! 😊";
    
    // Hide the try again buttons
    noOptions.classList.add('hidden');
});