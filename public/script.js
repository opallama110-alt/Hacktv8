document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const suggestions = document.querySelectorAll('.chip');
  
    let conversationHistory = [];
  
    // Set up Marked.js configuration (optional but good for breaks)
    marked.setOptions({
        breaks: true,
        gfm: true
    });
  
    // Handling suggestion chips click
    suggestions.forEach(chip => {
        chip.addEventListener('click', () => {
            userInput.value = chip.textContent;
            chatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); 
        });
    });
  
    // Helper function to append message
    function appendMessage(role, text) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', role);
        
        if (role === 'model') {
            messageDiv.innerHTML = marked.parse(text);
            messageDiv.querySelectorAll('pre code').forEach((block) => {
                hljs.highlightElement(block);
            });
        } else {
            messageDiv.textContent = text;
        }
  
        chatBox.appendChild(messageDiv);
        scrollToBottom();
        return messageDiv;
    }
  
    function scrollToBottom() {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
  
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
  
        const messageText = userInput.value.trim();
        if (!messageText) return;
  
        appendMessage('user', messageText);
        conversationHistory.push({ role: 'user', text: messageText });
        userInput.value = '';
  
        const thinkingMessageDiv = appendMessage('model', 'Memikirkan jawaban...');
  
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ conversation: conversationHistory })
            });
  
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
  
            const data = await response.json();
  
            if (data && data.result) {
                thinkingMessageDiv.innerHTML = marked.parse(data.result);
                thinkingMessageDiv.querySelectorAll('pre code').forEach((block) => {
                    hljs.highlightElement(block);
                });
                conversationHistory.push({ role: 'model', text: data.result });
            } else {
                thinkingMessageDiv.textContent = 'Maaf, tidak ada respons yang valid dari server.';
            }
        } catch (error) {
            console.error('Error fetching chat:', error);
            thinkingMessageDiv.textContent = 'Gagal terhubung ke server. Silakan coba lagi.';
        } finally {
            scrollToBottom();
        }
    });
});
