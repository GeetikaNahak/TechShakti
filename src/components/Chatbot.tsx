import React, { useState, useRef, useEffect } from 'react';
import { 
  PaperAirplaneIcon,
  SparklesIcon,
  DocumentTextIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';
import { User, ChatMessage } from '../types';
import { mockChatMessages, aiResponsePatterns } from '../data/mockData';

interface ChatbotProps {
  currentUser: User;
}

export default function Chatbot({ currentUser }: ChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userInput: string): ChatMessage => {
    const input = userInput.toLowerCase();
    let responseData;
    let content = '';
    let suggestions: string[] = [];

    if (input.includes('refund') || input.includes('money back')) {
      responseData = aiResponsePatterns.refund;
      content = responseData.responses[Math.floor(Math.random() * responseData.responses.length)];
      suggestions = responseData.suggestions;
    } else if (input.includes('defective') || input.includes('broken') || input.includes('faulty')) {
      responseData = aiResponsePatterns.defective_product;
      content = responseData.responses[Math.floor(Math.random() * responseData.responses.length)];
      suggestions = responseData.suggestions;
    } else if (input.includes('delay') || input.includes('late') || input.includes('slow')) {
      responseData = aiResponsePatterns.delayed_service;
      content = responseData.responses[Math.floor(Math.random() * responseData.responses.length)];
      suggestions = responseData.suggestions;
    } else if (input.includes('help') || input.includes('support')) {
      content = "I'm here to help you with your consumer protection needs. I can assist with refunds, defective products, delayed services, and guide you through filing complaints. What specific issue are you facing?";
      suggestions = [
        'Product is not working properly',
        'Service was delayed significantly', 
        'Merchant refuses refund',
        'Need help filing complaint'
      ];
    } else if (input.includes('file') || input.includes('complaint')) {
      content = "I can help you file a complaint! Based on your situation, I'll guide you through the process and help you gather the necessary documentation. Would you like me to start the complaint filing process for you?";
      suggestions = [
        'Yes, start complaint process',
        'What documents do I need?',
        'How long does it take?',
        'What are my chances of success?'
      ];
    } else {
      content = "I understand you need assistance. Could you please provide more details about your consumer issue? I'm here to help with refunds, defective products, service delays, and more.";
      suggestions = [
        'I have a defective product',
        'I need help with a refund', 
        'My service was delayed',
        'File a new complaint'
      ];
    }

    return {
      id: Date.now().toString(),
      type: 'ai',
      content,
      timestamp: new Date().toISOString(),
      suggestions
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="lg:pl-72">
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        {/* Header */}
        <div className="border-b border-gray-200 bg-white px-6 py-4">
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <SparklesIcon className="w-6 h-6 text-primary-600" />
                </div>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">AI Assistant</h1>
                <p className="text-sm text-gray-500">Get instant help with your consumer protection queries</p>
              </div>
            </div>
            <div className="ml-auto">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-success-600 font-medium">Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className="text-xs mt-1 opacity-70">
                  {new Date(message.timestamp).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))}

          {/* AI Suggestions */}
          {messages.length > 0 && messages[messages.length - 1].type === 'ai' && messages[messages.length - 1].suggestions && (
            <div className="flex justify-start">
              <div className="max-w-xs lg:max-w-md">
                <p className="text-xs text-gray-500 mb-2">Quick suggestions:</p>
                <div className="flex flex-wrap gap-2">
                  {messages[messages.length - 1].suggestions!.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-3 py-1 bg-primary-50 text-primary-700 text-xs rounded-full hover:bg-primary-100 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-gray-100">
                <div className="flex items-center space-x-1">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-xs text-gray-500 ml-2">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white px-6 py-4">
          <div className="flex items-end space-x-3">
            <div className="flex-1">
              <div className="relative">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your consumer protection question here..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                  rows={1}
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="absolute right-2 top-2 p-2 text-primary-600 hover:text-primary-800 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <PaperAirplaneIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Quick Action Buttons */}
          <div className="flex items-center space-x-2 mt-3">
            <button 
              onClick={() => setInputValue('I have a defective product that needs replacement')}
              className="flex items-center space-x-1 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
            >
              <DocumentTextIcon className="w-4 h-4" />
              <span>Defective Product</span>
            </button>
            <button 
              onClick={() => setInputValue('I need help getting a refund')}
              className="flex items-center space-x-1 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
            >
              <LightBulbIcon className="w-4 h-4" />
              <span>Refund Help</span>
            </button>
            <button 
              onClick={() => setInputValue('My service was delayed and I need compensation')}
              className="flex items-center space-x-1 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
            >
              <SparklesIcon className="w-4 h-4" />
              <span>Service Delay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}