import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'How can I improve my Web3 privacy?',
      sender: 'user',
      timestamp: new Date(Date.now() - 300000)
    },
    {
      id: '2',
      text: 'Use SentriVPN for anonymous browsing\nEnable SentriAuth for secure identity management\nStore sensitive data in SentriVault',
      sender: 'ai',
      timestamp: new Date(Date.now() - 240000)
    },
    {
      id: '3',
      text: 'What are the latest security threats I should know about?',
      sender: 'user',
      timestamp: new Date(Date.now() - 120000)
    },
    {
      id: '4',
      text: 'Current threats include phishing attacks on DeFi protocols. Enable 2FA and use hardware wallets for maximum security.',
      sender: 'ai',
      timestamp: new Date(Date.now() - 60000)
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Analyzing your privacy setup... I recommend enabling SentriVPN and reviewing your SentriAuth security settings for enhanced protection.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="neumorphic-inset rounded-xl p-4 space-y-4 max-h-64 overflow-y-auto" data-testid="chat-interface">
      {/* Chat Messages */}
      <div className="space-y-3">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              className={`chat-bubble ${
                message.sender === 'user' 
                  ? 'bg-primary/10 rounded-lg p-3 ml-8' 
                  : 'bg-muted rounded-lg p-3 mr-8'
              }`}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ 
                duration: 0.3,
                delay: index * 0.1
              }}
              style={{
                animationDelay: `${index * -1}s`
              }}
              data-testid={`message-${message.sender}-${message.id}`}
            >
              <div className="text-xs text-muted-foreground mb-1">
                {message.sender === 'user' ? 'You' : 'SentriOS Assistant'}
              </div>
              <div className="text-sm whitespace-pre-line">{message.text}</div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              className="bg-muted rounded-lg p-3 mr-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              data-testid="typing-indicator"
            >
              <div className="text-xs text-muted-foreground mb-1">SentriOS Assistant</div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Input */}
      <div className="flex space-x-2 pt-2 border-t border-border">
        <input 
          type="text" 
          placeholder="Ask about privacy & security..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 neumorphic-inset rounded-lg px-3 py-2 text-sm outline-none bg-background text-foreground"
          data-testid="chat-input"
        />
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button 
            onClick={handleSendMessage}
            className="bg-primary text-primary-foreground p-2 rounded-lg"
            data-testid="send-message-button"
          >
            <Send size={16} />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
