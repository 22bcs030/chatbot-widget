/**
 * Chatbot Widget - Embeddable Customer Support Chatbot
 * A modern, customizable chatbot that can be embedded into any website
 */

(function() {
  'use strict';

  // Default Configuration
  const DEFAULT_CONFIG = {
    botName: 'Support Bot',
    welcomeMessage: "Hi there! 👋 I'm here to help you. How can I assist you today?",
    placeholder: 'Type your message...',
    primaryColor: '#6366f1',
    position: 'right', // 'right' or 'left'
    showBadge: true,
    collectUserInfo: true,
    autoOpen: false,
    openDelay: 3000
  };

  // Conversation State
  const state = {
    isOpen: false,
    messages: [],
    userInfo: {
      name: null,
      email: null,
      phone: null
    },
    conversationStage: 'greeting', // greeting, collect_name, collect_email, general
    isTyping: false
  };

  // Knowledge Base - Hardcoded Responses
  const knowledgeBase = {
    greetings: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy'],
    farewells: ['bye', 'goodbye', 'see you', 'thanks', 'thank you', 'cheers'],
    
    responses: {
      greeting: "Hello! How can I help you today?",
      farewell: "Thank you for chatting with us! Have a great day! 😊",
      default: "I appreciate your question. Let me help you with that. Could you please provide more details?",
      
      // Product/Service related
      pricing: "Our pricing varies based on your needs:\n\n• **Starter**: $29/month\n• **Professional**: $79/month\n• **Enterprise**: Custom pricing\n\nWould you like more details about any specific plan?",
      features: "Here are our key features:\n\n✅ 24/7 Customer Support\n✅ Real-time Analytics\n✅ Custom Integrations\n✅ Secure Data Encryption\n✅ Multi-language Support\n\nWant to learn more about any specific feature?",
      demo: "I'd be happy to arrange a demo for you! Our team will walk you through all the features. Would you like to schedule one?",
      
      // Support related
      contact: "You can reach our team through:\n\n📧 Email: support@example.com\n📞 Phone: +1 (555) 123-4567\n💬 Live Chat: Right here!\n\nOur support hours are Mon-Fri, 9 AM - 6 PM EST.",
      help: "I can help you with:\n\n• Product information\n• Pricing details\n• Technical support\n• Account questions\n• General inquiries\n\nWhat would you like to know?",
      
      // Account related
      account: "For account-related queries, I can help with:\n\n• Password reset\n• Account settings\n• Billing information\n• Subscription management\n\nWhat do you need help with?",
      password: "To reset your password:\n\n1. Go to the login page\n2. Click 'Forgot Password'\n3. Enter your email address\n4. Check your inbox for reset link\n\nNeed more help?",
      
      // Technical
      integration: "We offer integrations with:\n\n• Slack\n• Microsoft Teams\n• Salesforce\n• HubSpot\n• Zapier\n• Custom APIs\n\nWould you like documentation for any specific integration?",
      api: "Our API documentation is available at docs.example.com. We offer:\n\n• RESTful API\n• WebSocket support\n• SDKs for major languages\n\nNeed help getting started?",
      
      // Hours/Location
      hours: "Our business hours are:\n\n🕐 Monday - Friday: 9 AM - 6 PM EST\n🕐 Saturday: 10 AM - 4 PM EST\n🕐 Sunday: Closed\n\nOur chatbot is available 24/7!",
      location: "We're headquartered in San Francisco, CA, with offices in:\n\n📍 New York, NY\n📍 London, UK\n📍 Singapore\n\nWant directions to any specific office?"
    },

    // Keywords mapping to response keys
    keywords: {
      'price': 'pricing',
      'pricing': 'pricing',
      'cost': 'pricing',
      'plan': 'pricing',
      'plans': 'pricing',
      'subscription': 'pricing',
      'feature': 'features',
      'features': 'features',
      'what can': 'features',
      'capabilities': 'features',
      'demo': 'demo',
      'demonstration': 'demo',
      'trial': 'demo',
      'try': 'demo',
      'contact': 'contact',
      'reach': 'contact',
      'email': 'contact',
      'phone': 'contact',
      'call': 'contact',
      'help': 'help',
      'support': 'help',
      'assist': 'help',
      'account': 'account',
      'profile': 'account',
      'settings': 'account',
      'password': 'password',
      'reset': 'password',
      'forgot': 'password',
      'integration': 'integration',
      'integrate': 'integration',
      'connect': 'integration',
      'api': 'api',
      'developer': 'api',
      'documentation': 'api',
      'hours': 'hours',
      'open': 'hours',
      'time': 'hours',
      'when': 'hours',
      'location': 'location',
      'address': 'location',
      'office': 'location',
      'where': 'location'
    }
  };

  // Quick Reply Options
  const quickReplies = {
    initial: [
      { text: '💰 Pricing', value: 'pricing' },
      { text: '✨ Features', value: 'features' },
      { text: '🎯 Book a Demo', value: 'demo' },
      { text: '📞 Contact Us', value: 'contact' }
    ],
    afterGreeting: [
      { text: '❓ I have a question', value: 'help' },
      { text: '🔧 Technical Support', value: 'integration' },
      { text: '👤 Account Help', value: 'account' }
    ],
    pricing: [
      { text: '📅 Book a Demo', value: 'demo' },
      { text: '✨ See Features', value: 'features' },
      { text: '📞 Talk to Sales', value: 'contact' }
    ],
    demo: [
      { text: '✅ Yes, schedule demo', value: 'schedule_demo' },
      { text: '💰 See Pricing First', value: 'pricing' },
      { text: '❌ Maybe Later', value: 'later' }
    ],
    default: [
      { text: '💰 Pricing', value: 'pricing' },
      { text: '📞 Contact Support', value: 'contact' },
      { text: '🏠 Main Menu', value: 'help' }
    ]
  };

  // Initialize the widget
  function init(userConfig = {}) {
    const config = { ...DEFAULT_CONFIG, ...userConfig };
    
    // Apply custom primary color
    if (config.primaryColor !== DEFAULT_CONFIG.primaryColor) {
      document.documentElement.style.setProperty('--chatbot-primary', config.primaryColor);
    }

    createWidget(config);
    attachEventListeners(config);

    // Auto-open after delay if configured
    if (config.autoOpen) {
      setTimeout(() => {
        if (!state.isOpen) {
          toggleChat();
        }
      }, config.openDelay);
    }
  }

  // Create the widget HTML structure
  function createWidget(config) {
    const widget = document.createElement('div');
    widget.className = 'chatbot-widget';
    widget.id = 'chatbot-widget';
    
    widget.innerHTML = `
      <!-- Toggle Button -->
      <button class="chatbot-toggle" id="chatbot-toggle" aria-label="Open chat">
        <svg class="icon-chat" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/>
          <path d="M7 9h10v2H7zm0-3h10v2H7z"/>
        </svg>
        <svg class="icon-close" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
        </svg>
        ${config.showBadge ? '<span class="chatbot-badge" id="chatbot-badge">1</span>' : ''}
      </button>

      <!-- Chat Window -->
      <div class="chatbot-window" id="chatbot-window">
        <!-- Header -->
        <div class="chatbot-header">
          <div class="chatbot-avatar">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
            </svg>
          </div>
          <div class="chatbot-header-info">
            <h4 class="chatbot-header-title">${config.botName}</h4>
            <div class="chatbot-header-status">
              <span class="chatbot-status-dot"></span>
              Online • Typically replies instantly
            </div>
          </div>
          <button class="chatbot-header-close" id="chatbot-close" aria-label="Close chat">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>

        <!-- Messages Container -->
        <div class="chatbot-messages" id="chatbot-messages">
          <!-- Welcome Message -->
          <div class="chatbot-welcome">
            <div class="chatbot-welcome-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
              </svg>
            </div>
            <h3>Welcome! 👋</h3>
            <p>We're here to help. Send us a message and we'll respond as quickly as we can.</p>
          </div>
        </div>

        <!-- Input Area -->
        <div class="chatbot-input-area">
          <div class="chatbot-input-container">
            <textarea 
              class="chatbot-input" 
              id="chatbot-input" 
              placeholder="${config.placeholder}"
              rows="1"
              aria-label="Type your message"
            ></textarea>
            <button class="chatbot-send-btn" id="chatbot-send" aria-label="Send message">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Powered By -->
        <div class="chatbot-powered">
          Powered by <a href="#" target="_blank">ChatWidget</a>
        </div>
      </div>
    `;

    document.body.appendChild(widget);

    // Position the widget
    if (config.position === 'left') {
      widget.style.right = 'auto';
      widget.style.left = '24px';
      const window = widget.querySelector('.chatbot-window');
      window.style.right = 'auto';
      window.style.left = '0';
    }
  }

  // Attach event listeners
  function attachEventListeners(config) {
    const toggle = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');

    toggle.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);
    sendBtn.addEventListener('click', handleSend);

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });

    // Auto-resize textarea
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 100) + 'px';
      updateSendButton();
    });

    // Show welcome message when first opened
    toggle.addEventListener('click', () => {
      if (state.messages.length === 0) {
        setTimeout(() => {
          addBotMessage(config.welcomeMessage);
          showQuickReplies('initial');
        }, 500);
      }
    }, { once: true });
  }

  // Toggle chat window
  function toggleChat() {
    const widget = document.getElementById('chatbot-widget');
    const badge = document.getElementById('chatbot-badge');
    
    state.isOpen = !state.isOpen;
    widget.classList.toggle('open', state.isOpen);

    if (state.isOpen && badge) {
      badge.style.display = 'none';
    }

    if (state.isOpen) {
      setTimeout(() => {
        document.getElementById('chatbot-input').focus();
      }, 300);
    }
  }

  // Handle send message
  function handleSend() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim();

    if (!message) return;

    addUserMessage(message);
    input.value = '';
    input.style.height = 'auto';
    updateSendButton();

    // Process the message
    processMessage(message);
  }

  // Add user message to chat
  function addUserMessage(text) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageEl = createMessageElement(text, 'user');
    
    // Remove welcome screen if exists
    const welcomeScreen = messagesContainer.querySelector('.chatbot-welcome');
    if (welcomeScreen) {
      welcomeScreen.remove();
    }

    // Remove existing quick replies
    removeQuickReplies();

    messagesContainer.appendChild(messageEl);
    scrollToBottom();

    state.messages.push({ type: 'user', text, timestamp: new Date() });
  }

  // Add bot message to chat
  function addBotMessage(text, showTyping = true) {
    const messagesContainer = document.getElementById('chatbot-messages');
    
    // Remove welcome screen if exists
    const welcomeScreen = messagesContainer.querySelector('.chatbot-welcome');
    if (welcomeScreen) {
      welcomeScreen.remove();
    }

    if (showTyping) {
      showTypingIndicator();
      
      // Simulate typing delay
      const delay = Math.min(1000 + text.length * 10, 2000);
      setTimeout(() => {
        hideTypingIndicator();
        const messageEl = createMessageElement(text, 'bot');
        messagesContainer.appendChild(messageEl);
        scrollToBottom();
        state.messages.push({ type: 'bot', text, timestamp: new Date() });
      }, delay);
    } else {
      const messageEl = createMessageElement(text, 'bot');
      messagesContainer.appendChild(messageEl);
      scrollToBottom();
      state.messages.push({ type: 'bot', text, timestamp: new Date() });
    }
  }

  // Create message element
  function createMessageElement(text, type) {
    const div = document.createElement('div');
    div.className = `chatbot-message ${type}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Convert markdown-like formatting
    const formattedText = formatMessage(text);

    div.innerHTML = `
      <div class="chatbot-message-avatar">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          ${type === 'bot' 
            ? '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>'
            : '<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>'
          }
        </svg>
      </div>
      <div class="chatbot-message-content">
        <div class="chatbot-message-bubble">${formattedText}</div>
        <span class="chatbot-message-time">${time}</span>
      </div>
    `;

    return div;
  }

  // Format message text (simple markdown)
  function formatMessage(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>');
  }

  // Show typing indicator
  function showTypingIndicator() {
    if (state.isTyping) return;
    
    state.isTyping = true;
    const messagesContainer = document.getElementById('chatbot-messages');
    
    const typingEl = document.createElement('div');
    typingEl.className = 'chatbot-message bot';
    typingEl.id = 'typing-indicator';
    typingEl.innerHTML = `
      <div class="chatbot-message-avatar">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
        </svg>
      </div>
      <div class="chatbot-typing">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
    
    messagesContainer.appendChild(typingEl);
    scrollToBottom();
  }

  // Hide typing indicator
  function hideTypingIndicator() {
    state.isTyping = false;
    const typingEl = document.getElementById('typing-indicator');
    if (typingEl) {
      typingEl.remove();
    }
  }

  // Show quick replies
  function showQuickReplies(type) {
    const replies = quickReplies[type] || quickReplies.default;
    const messagesContainer = document.getElementById('chatbot-messages');
    
    // Remove existing quick replies
    removeQuickReplies();

    const repliesContainer = document.createElement('div');
    repliesContainer.className = 'chatbot-quick-replies';
    repliesContainer.id = 'quick-replies';

    replies.forEach(reply => {
      const btn = document.createElement('button');
      btn.className = 'chatbot-quick-reply';
      btn.textContent = reply.text;
      btn.addEventListener('click', () => handleQuickReply(reply));
      repliesContainer.appendChild(btn);
    });

    // Add after a small delay
    setTimeout(() => {
      messagesContainer.appendChild(repliesContainer);
      scrollToBottom();
    }, state.isTyping ? 1500 : 100);
  }

  // Remove quick replies
  function removeQuickReplies() {
    const existing = document.getElementById('quick-replies');
    if (existing) {
      existing.remove();
    }
  }

  // Handle quick reply click
  function handleQuickReply(reply) {
    addUserMessage(reply.text);
    processMessage(reply.value, true);
  }

  // Process incoming message
  function processMessage(message, isQuickReply = false) {
    const lowerMessage = message.toLowerCase();

    // Check conversation stage for user info collection
    if (state.conversationStage === 'collect_name') {
      state.userInfo.name = message;
      state.conversationStage = 'collect_email';
      addBotMessage(`Nice to meet you, ${message}! 😊 Could you share your email address so we can follow up with you?`);
      return;
    }

    if (state.conversationStage === 'collect_email') {
      if (isValidEmail(message)) {
        state.userInfo.email = message;
        state.conversationStage = 'general';
        addBotMessage(`Perfect! Thanks for sharing. How can I help you today?`);
        setTimeout(() => showQuickReplies('initial'), 1500);
      } else {
        addBotMessage("Hmm, that doesn't look like a valid email. Could you please check and try again?");
      }
      return;
    }

    // Check for schedule demo action
    if (isQuickReply && message === 'schedule_demo') {
      state.conversationStage = 'collect_name';
      addBotMessage("Excellent! I'd love to help you schedule a demo. First, what's your name?");
      return;
    }

    if (isQuickReply && message === 'later') {
      addBotMessage("No problem! Feel free to reach out whenever you're ready. Is there anything else I can help you with?");
      setTimeout(() => showQuickReplies('default'), 1500);
      return;
    }

    // Check for greetings
    if (knowledgeBase.greetings.some(g => lowerMessage.includes(g))) {
      addBotMessage(knowledgeBase.responses.greeting);
      setTimeout(() => showQuickReplies('afterGreeting'), 1500);
      return;
    }

    // Check for farewells
    if (knowledgeBase.farewells.some(f => lowerMessage.includes(f))) {
      addBotMessage(knowledgeBase.responses.farewell);
      return;
    }

    // Check for keyword matches
    for (const [keyword, responseKey] of Object.entries(knowledgeBase.keywords)) {
      if (lowerMessage.includes(keyword)) {
        const response = knowledgeBase.responses[responseKey];
        addBotMessage(response);
        
        // Show appropriate quick replies
        const quickReplyType = quickReplies[responseKey] ? responseKey : 'default';
        setTimeout(() => showQuickReplies(quickReplyType), 1500);
        return;
      }
    }

    // Default response
    addBotMessage(knowledgeBase.responses.default);
    setTimeout(() => showQuickReplies('default'), 1500);
  }

  // Validate email
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Update send button state
  function updateSendButton() {
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    sendBtn.disabled = !input.value.trim();
  }

  // Scroll to bottom of messages
  function scrollToBottom() {
    const messagesContainer = document.getElementById('chatbot-messages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Expose public API
  window.ChatbotWidget = {
    init: init,
    open: () => {
      if (!state.isOpen) toggleChat();
    },
    close: () => {
      if (state.isOpen) toggleChat();
    },
    sendMessage: (message) => {
      if (message) {
        addUserMessage(message);
        processMessage(message);
      }
    },
    getUserInfo: () => ({ ...state.userInfo }),
    getMessages: () => [...state.messages]
  };

  // Auto-initialize if data attribute present
  document.addEventListener('DOMContentLoaded', () => {
    const autoInit = document.querySelector('[data-chatbot-auto-init]');
    if (autoInit) {
      const config = {};
      if (autoInit.dataset.chatbotName) config.botName = autoInit.dataset.chatbotName;
      if (autoInit.dataset.chatbotColor) config.primaryColor = autoInit.dataset.chatbotColor;
      init(config);
    }
  });

})();
