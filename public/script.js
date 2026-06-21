document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  if (!chatForm || !userInput || !chatBox) {
    console.error('Required DOM elements are missing.');
    return;
  }

  // Helper function to create and append a chat message
  function appendMessage(role, text) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', role);
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    scrollToBottom();
    return messageDiv; // Return the element so we can modify it later
  }

  // Helper function to scroll to the bottom of the chat box
  function scrollToBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  let conversationHistory = [];

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const messageText = userInput.value.trim();
    if (!messageText) return;

    // Add user message to chat box
    appendMessage('user', messageText);

    // Push the user's message to conversationHistory
    conversationHistory.push({ role: 'user', text: messageText });

    // Clear the input field
    userInput.value = '';

    // Show a temporary "Gemini is thinking..." bot message
    const thinkingMessageDiv = appendMessage('model', 'Gemini is thinking...');

    try {
      // Send the entire conversation history as a POST request to /api/chat
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversation: conversationHistory
        })
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText || response.status}`);
      }

      const data = await response.json();

      // Replace the "thinking..." message with the AI's reply
      if (data && data.result) {
        thinkingMessageDiv.textContent = data.result;
        // Push the AI's response to conversationHistory
        conversationHistory.push({ role: 'model', text: data.result });
      } else {
        thinkingMessageDiv.textContent = 'Sorry, no response received.';
      }
    } catch (error) {
      console.error('Error fetching chat response:', error);
      thinkingMessageDiv.textContent = 'Failed to get response from server.';
    } finally {
      // Ensure we are scrolled to the bottom after the final update
      scrollToBottom();
    }
  });
});
