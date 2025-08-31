import React, { useState, useEffect, useRef } from 'react';

// Mock data and utilities for demonstration
const mockUser = { id: 'user123', email: 'test@example.com' };
const mockChats = [
  { id: 'chat1', title: 'General Chat', created_at: '2024-01-01T10:00:00Z' },
  { id: 'chat2', title: 'Tech Discussion', created_at: '2024-01-01T11:00:00Z' }
];

const mockMessages = {
  chat1: [
    { id: 'msg1', content: 'Hello! How can I help you today?', role: 'assistant', created_at: '2024-01-01T10:01:00Z' },
    { id: 'msg2', content: 'I need help with my project', role: 'user', created_at: '2024-01-01T10:02:00Z' },
    { id: 'msg3', content: 'I\'d be happy to help! What kind of project are you working on?', role: 'assistant', created_at: '2024-01-01T10:03:00Z' }
  ],
  chat2: [
    
    { id: 'msg4', content: 'What are the latest trends in web development?', role: 'user', created_at: '2024-01-01T11:01:00Z' },
    { id: 'msg5', content: 'Some key trends include React Server Components, AI integration, and improved developer experience tools. Would you like me to elaborate on any of these?', role: 'assistant', created_at: '2024-01-01T11:02:00Z' }
  ]
};

// Authentication Component
const Auth = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // testting pull request
    
    // Simulate API call
    setTimeout(() => {
      onLogin(mockUser);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2 className="auth-title">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="auth-subtitle">
          {isSignUp ? 'Sign up to start chatting' : 'Sign in to continue'}
        </p>
        
        <form onSubmit={handleSubmit} className="form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="input"
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="input"
          />
          <button type="submit" disabled={isLoading} className="primary-btn">
            {isLoading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </form>
        
        <button 
          type="button" 
          onClick={() => setIsSignUp(!isSignUp)}
          className="link-btn"
        >
          {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
        </button>
        
        <div className="demo-note">
          <p>🔹 This is a demo - use any email/password</p>
        </div>
      </div>
    </div>
  );
};

// Chat List Component
const ChatList = ({ chats, selectedChatId, onSelectChat, onCreateChat }) => {
  return (
    <div className="chat-list">
      <button onClick={onCreateChat} className="new-chat-btn">
        <span className="plus-icon">+</span>
        New Chat
      </button>
      
      <div className="chats-scroll">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${selectedChatId === chat.id ? 'selected' : ''}`}
            onClick={() => onSelectChat(chat.id)}
          >
            <div className="chat-title">{chat.title}</div>
            <div className="chat-date">
              {new Date(chat.created_at).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Message Component
const Message = ({ message }) => {
  return (
    <div className={`message ${message.role}`}>
      <div className="message-content">{message.content}</div>
      <div className="message-time">
        {new Date(message.created_at).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })}
      </div>
    </div>
  );
};

// Message View Component
const MessageView = ({ chatId, messages, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Focus input when chat changes
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [chatId]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || isLoading) return;

    const messageContent = newMessage.trim();
    setNewMessage('');
    setIsLoading(true);

    // Simulate sending message and getting AI response
    await onSendMessage(chatId, messageContent);
    setIsLoading(false);
  };

  const currentMessages = messages[chatId] || [];

  return (
    <div className="message-view">
      <div className="chat-header">
        <h3>Chat Conversation</h3>
        <div className="chat-status">
          {isLoading ? '🤖 AI is typing...' : '✅ Ready to chat'}
        </div>
      </div>
      
      <div className="messages-container">
        {currentMessages.length === 0 ? (
          <div className="empty-chat">
            <div className="empty-icon">💬</div>
            <h3>Start a conversation</h3>
            <p>Send a message to begin chatting with the AI assistant.</p>
          </div>
        ) : (
          currentMessages.map((message) => (
            <Message key={message.id} message={message} />
          ))
        )}
        
        {isLoading && (
          <div className="typing-indicator">
            <div className="typing-bubble">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSendMessage} className="message-input-form">
        <input
          ref={inputRef}
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message here..."
          disabled={isLoading}
          className="message-input"
        />
        <button type="submit" disabled={isLoading || !newMessage.trim()} className="send-btn">
          <span className="send-icon">📤</span>
        </button>
      </form>
    </div>
  );
};

// Main Chat Interface
const ChatInterface = ({ user, onLogout }) => {
  const [chats, setChats] = useState(mockChats);
  const [messages, setMessages] = useState(mockMessages);
  const [selectedChatId, setSelectedChatId] = useState('chat1');

  const handleCreateChat = () => {
    const newChatId = `chat${Date.now()}`;
    const newChat = {
      id: newChatId,
      title: `Chat ${chats.length + 1}`,
      created_at: new Date().toISOString()
    };
    
    setChats([newChat, ...chats]);
    setMessages(prev => ({ ...prev, [newChatId]: [] }));
    setSelectedChatId(newChatId);
  };

  const handleSendMessage = async (chatId, content) => {
    const userMessage = {
      id: `msg${Date.now()}`,
      content,
      role: 'user',
      created_at: new Date().toISOString()
    };

    // Add user message immediately
    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), userMessage]
    }));

    // Simulate AI response after delay
    setTimeout(() => {
      const aiResponse = {
        id: `msg${Date.now() + 1}`,
        content: `I understand you said: "${content}". This is a demo response from the AI assistant. In the real implementation, this would be powered by n8n workflow calling OpenRouter API.`,
        role: 'assistant',
        created_at: new Date().toISOString()
      };

      setMessages(prev => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), aiResponse]
      }));
    }, 1500);
  };

  return (
    <div className="chat-interface">
      <div className="sidebar">
        <div className="user-info">
          <div className="user-avatar">👤</div>
          <div className="user-details">
            <div className="user-email">{user.email}</div>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        </div>
        
        <ChatList
          chats={chats}
          selectedChatId={selectedChatId}
          onSelectChat={setSelectedChatId}
          onCreateChat={handleCreateChat}
        />
      </div>
      
      <div className="main-chat">
        {selectedChatId ? (
          <MessageView
            chatId={selectedChatId}
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <div className="welcome-screen">
            <div className="welcome-content">
              <h2>🤖 AI Chatbot Assistant</h2>
              <p>Select a chat from the sidebar or create a new one to get started.</p>
              <button onClick={handleCreateChat} className="primary-btn">
                Start New Chat
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
const ChatbotApp = () => {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return <ChatInterface user={user} onLogout={handleLogout} />;
};

export default function App() {
  return (
    <div className="app">
      <ChatbotApp />
      
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          background: #f8fafc;
        }

        .app {
          height: 100vh;
          overflow: hidden;
        }

        /* Authentication Styles */
        .auth-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 1rem;
        }

        .auth-form {
          background: white;
          padding: 2.5rem;
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 400px;
          text-align: center;
        }

        .auth-title {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #1a202c;
        }

        .auth-subtitle {
          color: #718096;
          margin-bottom: 2rem;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .input {
          padding: 0.875rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.2s;
          outline: none;
        }

        .input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .primary-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 0.875rem 1.5rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          outline: none;
        }

        .primary-btn:hover:not(:disabled) {
          background: #5a67d8;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }

        .primary-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .link-btn {
          background: none;
          border: none;
          color: #667eea;
          cursor: pointer;
          font-size: 0.875rem;
          text-decoration: underline;
          padding: 0.5rem;
        }

        .demo-note {
          margin-top: 1.5rem;
          padding: 1rem;
          background: #f7fafc;
          border-radius: 8px;
          font-size: 0.875rem;
          color: #4a5568;
        }

        /* Chat Interface Styles */
        .chat-interface {
          display: flex;
          height: 100vh;
          background: #ffffff;
        }

        .sidebar {
          width: 320px;
          background: #f8fafc;
          border-right: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .user-info {
          display: flex;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid #e2e8f0;
          background: white;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          background: #667eea;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 0.75rem;
          font-size: 1.25rem;
        }

        .user-details {
          flex: 1;
        }

        .user-email {
          font-size: 0.875rem;
          font-weight: 500;
          color: #1a202c;
          margin-bottom: 0.25rem;
        }

        .logout-btn {
          background: none;
          border: none;
          color: #718096;
          cursor: pointer;
          font-size: 0.75rem;
          padding: 0;
        }

        .logout-btn:hover {
          color: #e53e3e;
        }

        .chat-list {
          flex: 1;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .new-chat-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 1rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border-bottom: 1px solid #e2e8f0;
          transition: background 0.2s;
        }

        .new-chat-btn:hover {
          background: #5a67d8;
        }

        .plus-icon {
          font-size: 1.25rem;
          font-weight: bold;
        }

        .chats-scroll {
          flex: 1;
          overflow-y: auto;
        }

        .chat-item {
          padding: 1rem;
          border-bottom: 1px solid #e2e8f0;
          cursor: pointer;
          transition: background 0.2s;
        }

        .chat-item:hover {
          background: #edf2f7;
        }

        .chat-item.selected {
          background: #e6fffa;
          border-right: 3px solid #38b2ac;
        }

        .chat-title {
          font-weight: 500;
          color: #1a202c;
          margin-bottom: 0.25rem;
        }

        .chat-date {
          font-size: 0.75rem;
          color: #718096;
        }

        .main-chat {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .welcome-screen {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        }

        .welcome-content {
          max-width: 400px;
          padding: 2rem;
        }

        .welcome-content h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #1a202c;
        }

        .welcome-content p {
          color: #718096;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        /* Message View Styles */
        .message-view {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .chat-header {
          padding: 1rem;
          border-bottom: 1px solid #e2e8f0;
          background: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chat-header h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: #1a202c;
        }

        .chat-status {
          font-size: 0.875rem;
          color: #718096;
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
          background: #f8fafc;
        }

        .empty-chat {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          color: #718096;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .empty-chat h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #4a5568;
        }

        .message {
          margin-bottom: 1rem;
          display: flex;
          flex-direction: column;
          max-width: 75%;
          animation: fadeIn 0.3s ease-out;
        }

        .message.user {
          align-self: flex-end;
          align-items: flex-end;
        }

        .message.assistant {
          align-self: flex-start;
          align-items: flex-start;
        }

        .message-content {
          padding: 0.75rem 1rem;
          border-radius: 12px;
          line-height: 1.5;
          word-wrap: break-word;
        }

        .message.user .message-content {
          background: #667eea;
          color: white;
          border-bottom-right-radius: 4px;
        }

        .message.assistant .message-content {
          background: white;
          color: #1a202c;
          border: 1px solid #e2e8f0;
          border-bottom-left-radius: 4px;
        }

        .message-time {
          font-size: 0.75rem;
          color: #a0aec0;
          margin-top: 0.25rem;
          padding: 0 0.25rem;
        }

        .typing-indicator {
          display: flex;
          justify-content: flex-start;
          margin-bottom: 1rem;
        }

        .typing-bubble {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          border-bottom-left-radius: 4px;
          padding: 0.75rem 1rem;
          display: flex;
          gap: 0.25rem;
          align-items: center;
        }

        .typing-dot {
          width: 6px;
          height: 6px;
          background: #cbd5e0;
          border-radius: 50%;
          animation: typingDot 1.4s infinite;
        }

        .typing-dot:nth-child(2) {
          animation-delay: 0.2s;
        }

        .typing-dot:nth-child(3) {
          animation-delay: 0.4s;
        }

        .message-input-form {
          display: flex;
          padding: 1rem;
          background: white;
          border-top: 1px solid #e2e8f0;
          gap: 0.75rem;
        }

        .message-input {
          flex: 1;
          padding: 0.75rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 24px;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .message-input:focus {
          border-color: #667eea;
        }

        .send-btn {
          background: #667eea;
          color: white;
          border: none;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          outline: none;
        }

        .send-btn:hover:not(:disabled) {
          background: #5a67d8;
          transform: scale(1.05);
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .send-icon {
          font-size: 1rem;
        }

        /* Animations */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes typingDot {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          30% {
            transform: translateY(-10px);
            opacity: 1;
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .chat-interface {
            flex-direction: column;
          }
          
          .sidebar {
            width: 100%;
            height: 200px;
          }
          
          .chats-scroll {
            display: flex;
            overflow-x: auto;
            overflow-y: hidden;
          }
          
          .chat-item {
            min-width: 200px;
            border-right: 1px solid #e2e8f0;
            border-bottom: none;
          }
          
          .message {
            max-width: 90%;
          }
        }
      `}</style>
    </div>
  );
}
