'use client';

import { useState } from 'react';
import { createIdGenerator, Message } from 'ai';
import mockData from '@/lib/data/mock-chat.json';

const generateId = createIdGenerator({ prefix: 'msgc' });

export function useMockChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement> | undefined) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: input,
      parts: [{ type: 'text', text: input }],
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const randomResponse = mockData.responses[Math.floor(Math.random() * mockData.responses.length)];
    const aiMessage: Message = {
      id: generateId(),
      role: 'assistant',
      content: randomResponse,
      parts: [{ type: 'text', text: randomResponse }],
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return {
    messages,
    setMessages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    reload: async () => {
      // Simulate reload behavior
      return '';
    },
    error: undefined,
    addToolResult: () => {},
  };
}
