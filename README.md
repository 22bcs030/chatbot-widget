# 💬 Chatbot Widget

A modern, embeddable chatbot widget that can be integrated into any website. Built with vanilla JavaScript, HTML, and CSS — no dependencies required.

![Chatbot Widget Demo](https://via.placeholder.com/800x400?text=Chatbot+Widget+Demo)

## ✨ Features

- **🎨 Beautiful UI/UX** - Clean, modern interface with smooth animations
- **⚡ Quick Replies** - Pre-defined clickable buttons for common actions
- **👤 User Info Collection** - Conversational flow to collect name and email
- **🧠 Smart Responses** - Keyword-based intelligent responses
- **📱 Mobile Responsive** - Works perfectly on all device sizes
- **🎯 Easy Embedding** - Just 2 lines of code to integrate
- **🔧 Customizable** - Colors, messages, position, and more
- **🚀 Zero Dependencies** - Pure vanilla JavaScript

## 📁 Project Structure

```
chatbot-widget/
├── index.html           # Demo page showcasing the widget
├── chatbot-widget.css   # All widget styles
├── chatbot-widget.js    # Widget functionality
└── README.md            # Documentation
```

## 🚀 Quick Start

### 1. Include the files

Add the CSS and JavaScript files to your HTML:

```html
<link rel="stylesheet" href="chatbot-widget.css">
<script src="chatbot-widget.js"></script>
```

### 2. Initialize the widget

```html
<script>
  ChatbotWidget.init({
    botName: 'Support Bot',
    welcomeMessage: 'Hi! How can I help you?',
    primaryColor: '#6366f1'
  });
</script>
```

### 3. That's it! 🎉

The chat button will appear in the bottom-right corner of your website.

## ⚙️ Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `botName` | string | `'Support Bot'` | Name displayed in the chat header |
| `welcomeMessage` | string | `'Hi there! 👋...'` | Initial bot message |
| `placeholder` | string | `'Type your message...'` | Input field placeholder |
| `primaryColor` | string | `'#6366f1'` | Primary theme color (hex) |
| `position` | string | `'right'` | Widget position (`'right'` or `'left'`) |
| `showBadge` | boolean | `true` | Show notification badge |
| `autoOpen` | boolean | `false` | Auto-open chat after delay |
| `openDelay` | number | `3000` | Delay before auto-open (ms) |

## 📚 JavaScript API

```javascript
// Open the chat window
ChatbotWidget.open();

// Close the chat window
ChatbotWidget.close();

// Send a message programmatically
ChatbotWidget.sendMessage('Hello!');

// Get collected user information
const userInfo = ChatbotWidget.getUserInfo();
// Returns: { name: 'John', email: 'john@example.com', phone: null }

// Get all chat messages
const messages = ChatbotWidget.getMessages();
// Returns: [{ type: 'bot', text: '...', timestamp: Date }, ...]
```

## 🎨 Customization

### Changing Colors

```javascript
ChatbotWidget.init({
  primaryColor: '#10b981' // Emerald green
});
```

Or modify CSS variables:

```css
:root {
  --chatbot-primary: #10b981;
  --chatbot-primary-dark: #059669;
  --chatbot-primary-light: #34d399;
}
```

### Auto-Initialize with Data Attributes

```html
<div 
  data-chatbot-auto-init
  data-chatbot-name="My Bot"
  data-chatbot-color="#ec4899"
></div>
```

## 💬 Built-in Responses

The chatbot includes pre-configured responses for:

| Topic | Trigger Keywords |
|-------|------------------|
| **Pricing** | price, pricing, cost, plan, subscription |
| **Features** | feature, features, capabilities |
| **Demo** | demo, trial, try |
| **Contact** | contact, reach, email, phone |
| **Account** | account, profile, settings |
| **Password** | password, reset, forgot |
| **Integration** | integration, integrate, connect |
| **API** | api, developer, documentation |
| **Hours** | hours, open, time, when |
| **Location** | location, address, office, where |

## 🔄 User Info Collection Flow

The chatbot can collect user information through natural conversation:

1. User clicks "Book a Demo"
2. Bot asks for name
3. Bot asks for email (with validation)
4. Continues to general conversation

Access collected info via:
```javascript
ChatbotWidget.getUserInfo(); // { name, email, phone }
```

## 📱 Responsive Design

The widget automatically adapts to mobile screens:
- Full-width chat on small screens
- Touch-friendly buttons
- Optimized spacing

## 🌙 Dark Mode

The widget supports automatic dark mode via CSS media queries. Add the `auto-theme` class to enable:

```javascript
// The widget automatically respects system dark mode preferences
```

## 🛠️ Extending the Widget

### Adding Custom Responses

Edit the `knowledgeBase` object in `chatbot-widget.js`:

```javascript
const knowledgeBase = {
  responses: {
    // Add your custom responses
    shipping: "We offer free shipping on orders over $50...",
    returns: "Our return policy allows returns within 30 days..."
  },
  keywords: {
    // Map keywords to response keys
    'shipping': 'shipping',
    'delivery': 'shipping',
    'return': 'returns',
    'refund': 'returns'
  }
};
```

### Adding Quick Reply Options

Edit the `quickReplies` object:

```javascript
const quickReplies = {
  initial: [
    { text: '📦 Shipping Info', value: 'shipping' },
    { text: '↩️ Returns', value: 'returns' },
    // ... more options
  ]
};
```

## 🚀 Deployment

1. **Static Hosting**: Just upload the files to any web server
2. **CDN**: Host files on a CDN for better performance
3. **NPM Package**: Can be bundled into an npm package (not included)

## 📝 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📄 License

MIT License - Feel free to use in personal and commercial projects.

## 👨‍💻 Author

Built for Frontend Assessment

---

**Demo**: Open `index.html` in your browser to see the widget in action!
