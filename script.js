    let users = [];
    let currentUser = null;
    let messages = [];

    function toggleToSignUp() {
      document.getElementById('login-section').classList.add('hidden');
      document.getElementById('signup-section').classList.remove('hidden');
    }

    function toggleToLogin() {
      document.getElementById('signup-section').classList.add('hidden');
      document.getElementById('login-section').classList.remove('hidden');
    }

    function togglePasswordVisibility(passwordId) {
      const passwordField = document.getElementById(passwordId);
      const currentType = passwordField.type;
      passwordField.type = currentType === 'password' ? 'text' : 'password';
    }

    function signup() {
      const username = document.getElementById('signup-username').value;
      const email = document.getElementById('signup-email').value;
      const phone = document.getElementById('signup-phone').value;
      const password = document.getElementById('signup-password').value;

      // Validate phone number (must be exactly 10 digits)
      if (!/^\d{10}$/.test(phone)) {
        alert('Phone number must be exactly 10 digits!');
        return;
      }

      // Validate email (must end with @gmail.com)
      if (!email.endsWith('@gmail.com')) {
        alert('Email must end with @gmail.com!');
        return;
      }

      // Validate password (must contain at least 1 capital letter, 1 number, and 1 special character)
      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      if (!passwordRegex.test(password)) {
        alert('Password must contain at least one uppercase letter, one number, and one special character!');
        return;
      }

      // Check if username exists and suggest a new one if needed
      if (users.some(user => user.username === username)) {
        let counter = 1;
        let newUsername = username + '01';
        while (users.some(user => user.username === newUsername)) {
          counter++;
          newUsername = username + ('0' + counter).slice(-2);
        }
        alert(`Username already taken! We suggest: ${newUsername}`);
        return;
      }

      // Add new user to users array
      users.push({ username, email, phone, password });
      alert('Sign up successful! Please log in.');
      toggleToLogin();
    }

    function login() {
      const username = document.getElementById('login-username').value;
      const password = document.getElementById('login-password').value;

      const user = users.find(user => user.username === username && user.password === password);

      if (user) {
        currentUser = user;
        alert('Login successful!');
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('chat-section').classList.remove('hidden');
        loadMessages();
      } else {
        alert('Invalid username or password!');
      }
    }

    function loadMessages() {
      const chatBox = document.getElementById('chat-box');
      chatBox.innerHTML = '';
      messages.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', msg.username === currentUser.username ? 'user' : 'other');
        messageElement.textContent = `${msg.username}: ${msg.message}`;
        chatBox.appendChild(messageElement);
      });
      chatBox.scrollTop = chatBox.scrollHeight;
    }

    function sendMessage() {
      const messageInput = document.getElementById('chat-input');
      const message = messageInput.value.trim();
      if (!message) return;

      // Add user message to the chat
      messages.push({ username: currentUser.username, message });
      messageInput.value = '';
      loadMessages();

      // AI response after user message
      setTimeout(() => {
        aiReply(message);
      }, 1000); // AI response delay
    }

    function aiReply(userMessage) {
      let aiMessage = "Sorry, I didn't quite get that... Could you say it again?";

      // Simple AI logic based on user message
      if (userMessage.includes('hello') || userMessage.includes('hi')) {
        aiMessage = "Hey there! How’s it going?";
      } else if (userMessage.includes('how are you')) {
        aiMessage = "I'm doing well, thanks for asking! How about you?";
      } else if (userMessage.includes('what\'s up')) {
        aiMessage = "Not much, just here to help out. What’s up with you?";
      } else if (userMessage.includes('bye')) {
        aiMessage = "Goodbye! Take care!";
      } else if (userMessage.includes('thank you')) {
        aiMessage = "You’re welcome! 😊";
      } else {
        aiMessage = "Hmm, that’s interesting. Tell me more!";
      }

      // Add AI message to the chat
      messages.push({ username: 'AI', message: aiMessage });
      loadMessages();
    }
