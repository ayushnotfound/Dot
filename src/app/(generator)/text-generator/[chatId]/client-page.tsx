'use client';

import GeneratorInput from '@/components/generator/generator-input';
import { RenderMessage } from '@/components/generator/render-message';
import { GradientBlob } from '@/components/gradient-blob';
import { useMockChat } from '@/hooks/use-mock-chat';

export default function ClientPage() {
  const chatHandler = useMockChat();

  return (
    <div className="contents">
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <RenderMessage useChat={chatHandler as any} isThinking={chatHandler.isLoading} />

      <div className="px-5 md:px-12">
        <form
          onSubmit={chatHandler.handleSubmit}
        >
          <GeneratorInput
            value={chatHandler.input}
            onChange={chatHandler.handleInputChange}
          />
        </form>

        <GradientBlob />
      </div>
    </div>
  );
}
