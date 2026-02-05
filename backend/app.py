"""
Chatbot Widget - Flask Backend (Optional)
A simple Flask server that can be used to handle chatbot requests
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import re
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Knowledge base for responses
KNOWLEDGE_BASE = {
    "greetings": ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"],
    "farewells": ["bye", "goodbye", "see you", "thanks", "thank you"],
    
    "responses": {
        "greeting": "Hello! How can I help you today?",
        "farewell": "Thank you for chatting with us! Have a great day! 😊",
        "default": "I appreciate your question. Let me help you with that. Could you please provide more details?",
        
        "pricing": """Our pricing varies based on your needs:

• **Starter**: $29/month
• **Professional**: $79/month  
• **Enterprise**: Custom pricing

Would you like more details about any specific plan?""",
        
        "features": """Here are our key features:

✅ 24/7 Customer Support
✅ Real-time Analytics
✅ Custom Integrations
✅ Secure Data Encryption
✅ Multi-language Support

Want to learn more about any specific feature?""",
        
        "demo": "I'd be happy to arrange a demo for you! Our team will walk you through all the features. Would you like to schedule one?",
        
        "contact": """You can reach our team through:

📧 Email: support@example.com
📞 Phone: +1 (555) 123-4567
💬 Live Chat: Right here!

Our support hours are Mon-Fri, 9 AM - 6 PM EST.""",
        
        "help": """I can help you with:

• Product information
• Pricing details
• Technical support
• Account questions
• General inquiries

What would you like to know?""",
        
        "account": """For account-related queries, I can help with:

• Password reset
• Account settings
• Billing information
• Subscription management

What do you need help with?""",
        
        "password": """To reset your password:

1. Go to the login page
2. Click 'Forgot Password'
3. Enter your email address
4. Check your inbox for reset link

Need more help?""",
        
        "integration": """We offer integrations with:

• Slack
• Microsoft Teams
• Salesforce
• HubSpot
• Zapier
• Custom APIs

Would you like documentation for any specific integration?""",
        
        "api": """Our API documentation is available at docs.example.com. We offer:

• RESTful API
• WebSocket support
• SDKs for major languages

Need help getting started?""",
        
        "hours": """Our business hours are:

🕐 Monday - Friday: 9 AM - 6 PM EST
🕐 Saturday: 10 AM - 4 PM EST
🕐 Sunday: Closed

Our chatbot is available 24/7!""",
        
        "location": """We're headquartered in San Francisco, CA, with offices in:

📍 New York, NY
📍 London, UK
📍 Singapore

Want directions to any specific office?"""
    },
    
    "keywords": {
        "price": "pricing",
        "pricing": "pricing",
        "cost": "pricing",
        "plan": "pricing",
        "subscription": "pricing",
        "feature": "features",
        "features": "features",
        "capabilities": "features",
        "demo": "demo",
        "trial": "demo",
        "contact": "contact",
        "reach": "contact",
        "email": "contact",
        "phone": "contact",
        "help": "help",
        "support": "help",
        "account": "account",
        "profile": "account",
        "password": "password",
        "reset": "password",
        "forgot": "password",
        "integration": "integration",
        "integrate": "integration",
        "api": "api",
        "developer": "api",
        "documentation": "api",
        "hours": "hours",
        "open": "hours",
        "time": "hours",
        "location": "location",
        "address": "location",
        "office": "location",
        "where": "location"
    }
}

# Store conversations (in production, use a database)
conversations = {}

def get_response(message: str, user_id: str = None) -> dict:
    """
    Process a message and return an appropriate response
    """
    message_lower = message.lower().strip()
    
    # Check for greetings
    for greeting in KNOWLEDGE_BASE["greetings"]:
        if greeting in message_lower:
            return {
                "response": KNOWLEDGE_BASE["responses"]["greeting"],
                "quick_replies": [
                    {"text": "❓ I have a question", "value": "help"},
                    {"text": "🔧 Technical Support", "value": "integration"},
                    {"text": "👤 Account Help", "value": "account"}
                ]
            }
    
    # Check for farewells
    for farewell in KNOWLEDGE_BASE["farewells"]:
        if farewell in message_lower:
            return {
                "response": KNOWLEDGE_BASE["responses"]["farewell"],
                "quick_replies": []
            }
    
    # Check for keyword matches
    for keyword, response_key in KNOWLEDGE_BASE["keywords"].items():
        if keyword in message_lower:
            response = KNOWLEDGE_BASE["responses"].get(response_key, KNOWLEDGE_BASE["responses"]["default"])
            
            # Determine appropriate quick replies
            if response_key == "pricing":
                quick_replies = [
                    {"text": "📅 Book a Demo", "value": "demo"},
                    {"text": "✨ See Features", "value": "features"},
                    {"text": "📞 Talk to Sales", "value": "contact"}
                ]
            elif response_key == "demo":
                quick_replies = [
                    {"text": "✅ Yes, schedule demo", "value": "schedule_demo"},
                    {"text": "💰 See Pricing First", "value": "pricing"}
                ]
            else:
                quick_replies = [
                    {"text": "💰 Pricing", "value": "pricing"},
                    {"text": "📞 Contact Support", "value": "contact"},
                    {"text": "🏠 Main Menu", "value": "help"}
                ]
            
            return {
                "response": response,
                "quick_replies": quick_replies
            }
    
    # Default response
    return {
        "response": KNOWLEDGE_BASE["responses"]["default"],
        "quick_replies": [
            {"text": "💰 Pricing", "value": "pricing"},
            {"text": "📞 Contact Support", "value": "contact"},
            {"text": "🏠 Main Menu", "value": "help"}
        ]
    }

def validate_email(email: str) -> bool:
    """Validate email format"""
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return bool(re.match(pattern, email))

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Main chat endpoint
    
    Request body:
    {
        "message": "User's message",
        "user_id": "optional-user-id",
        "context": {} // optional context data
    }
    
    Response:
    {
        "response": "Bot's response",
        "quick_replies": [...],
        "timestamp": "..."
    }
    """
    data = request.get_json()
    
    if not data or 'message' not in data:
        return jsonify({
            "error": "Message is required"
        }), 400
    
    message = data.get('message', '').strip()
    user_id = data.get('user_id', 'anonymous')
    
    if not message:
        return jsonify({
            "error": "Message cannot be empty"
        }), 400
    
    # Get response
    result = get_response(message, user_id)
    
    # Store conversation (simplified)
    if user_id not in conversations:
        conversations[user_id] = []
    
    conversations[user_id].append({
        "type": "user",
        "message": message,
        "timestamp": datetime.now().isoformat()
    })
    
    conversations[user_id].append({
        "type": "bot",
        "message": result["response"],
        "timestamp": datetime.now().isoformat()
    })
    
    return jsonify({
        "response": result["response"],
        "quick_replies": result["quick_replies"],
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/user-info', methods=['POST'])
def save_user_info():
    """
    Save user information collected during conversation
    
    Request body:
    {
        "name": "User's name",
        "email": "user@example.com",
        "phone": "optional phone"
    }
    """
    data = request.get_json()
    
    if not data:
        return jsonify({"error": "Data is required"}), 400
    
    name = data.get('name', '').strip()
    email = data.get('email', '').strip()
    phone = data.get('phone', '').strip()
    
    # Validate email if provided
    if email and not validate_email(email):
        return jsonify({"error": "Invalid email format"}), 400
    
    # In production, save to database
    # For demo, just return success
    return jsonify({
        "success": True,
        "message": "User information saved successfully",
        "data": {
            "name": name,
            "email": email,
            "phone": phone
        }
    })

@app.route('/api/conversation/<user_id>', methods=['GET'])
def get_conversation(user_id):
    """Get conversation history for a user"""
    if user_id not in conversations:
        return jsonify({
            "messages": []
        })
    
    return jsonify({
        "messages": conversations[user_id]
    })

@app.route('/api/conversation/<user_id>', methods=['DELETE'])
def clear_conversation(user_id):
    """Clear conversation history for a user"""
    if user_id in conversations:
        del conversations[user_id]
    
    return jsonify({
        "success": True,
        "message": "Conversation cleared"
    })

if __name__ == '__main__':
    print("🤖 Chatbot Backend Server Starting...")
    print("📍 Endpoints:")
    print("   - POST /api/chat - Send a message")
    print("   - POST /api/user-info - Save user info")
    print("   - GET  /api/conversation/<user_id> - Get history")
    print("   - GET  /api/health - Health check")
    print("")
    app.run(debug=True, port=5000)
