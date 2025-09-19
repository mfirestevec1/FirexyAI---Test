import React, { useState, useRef, useEffect } from 'react';
import { type Chat } from '@google/genai';
import { Message, Sender, Source } from './types';
import { createChat } from './services/geminiService';
import Header from './components/Header';
import ChatBubble from './components/ChatBubble';
import MessageInput from './components/MessageInput';
import LoadingIndicator from './components/LoadingIndicator';

const WelcomeScreen: React.FC = () => (
    <div className="text-center flex-grow flex flex-col justify-center items-center pb-20">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-400 text-transparent bg-clip-text mb-4">Merhaba!</h1>
        <p className="text-xl text-gray-600">Bugün size nasıl yardımcı olabilirim?</p>
    </div>
);


function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const chatSession = useRef<Chat | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      chatSession.current = createChat();
    } catch (e) {
      setError("Yapay zeka oturumu başlatılamadı. Lütfen API anahtarınızı kontrol edin.");
      console.error(e);
    }
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (userMessage: string) => {
    if (userMessage.toLowerCase().trim() === 'indir') {
        const userMessageObj: Message = {
            id: Date.now().toString(),
            text: userMessage,
            sender: Sender.USER,
        };
        
        const installInstructions = `Haklısınız, önceki indirilen dosya bir simülasyondu. Web siteleri güvenlik nedeniyle doğrudan telefonunuza uygulama (.apk) yükleyemez.

Ancak FirexyAI'yi **gerçek bir uygulama gibi** ana ekranınıza ekleyebilirsiniz! İşte nasıl yapılacağı:

**Android (Chrome) için:**
1. Tarayıcınızın sağ üst köşesindeki **üç nokta ⋮** menüsüne dokunun.
2. **"Uygulamayı yükle"** veya **"Ana ekrana ekle"** seçeneğine dokunun.
3. Onaylayın. FirexyAI artık diğer uygulamalarınızın yanında görünecek!

**iOS (Safari) için:**
1. Ekranın altındaki **Paylaş** ikonuna (yukarı ok bulunan kare) dokunun.
2. Listede aşağı kaydırın ve **"Ana Ekrana Ekle"** seçeneğine dokunun.
3. Sağ üstteki **"Ekle"** butonuna dokunun. FirexyAI şimdi ana ekranınızda!

Bu yöntemle uygulamayı tam ekran kullanabilir ve anında erişebilirsiniz.`;

        const aiMessageObj: Message = {
            id: (Date.now() + 1).toString(),
            text: installInstructions,
            sender: Sender.AI,
        };
        setMessages(prev => [...prev, userMessageObj, aiMessageObj]);
        return;
    }
    
    if (!chatSession.current) {
      setError("Yapay zeka oturumu başlatılmadı.");
      return;
    }

    setIsLoading(true);
    setError(null);

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: userMessage,
      sender: Sender.USER,
    };
    setMessages(prev => [...prev, newUserMessage]);

    try {
      const stream = await chatSession.current.sendMessageStream({ message: userMessage });

      let aiResponseText = '';
      const aiMessageId = (Date.now() + 1).toString();
      
      setMessages(prev => [
        ...prev,
        { id: aiMessageId, text: '', sender: Sender.AI, sources: [] },
      ]);
      
      for await (const chunk of stream) {
        aiResponseText += chunk.text;
        
        const groundingChunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const newSources: Source[] | undefined = groundingChunks
          ?.map((chunk: any) => ({
            title: chunk.web?.title,
            uri: chunk.web?.uri,
          }))
          .filter((source: any): source is Source => source.title && source.uri);

        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessageId ? { ...msg, text: aiResponseText, sources: newSources && newSources.length > 0 ? newSources : msg.sources } : msg
          )
        );
      }
    } catch (e) {
      console.error("Error sending message:", e);
      const errorMessage = "Üzgünüm, bir hatayla karşılaştım. Lütfen tekrar deneyin.";
      setError(errorMessage);
       setMessages(prev => {
           const existingMessages = prev.filter(m => m.sender !== Sender.AI || m.text !== '');
           return [
            ...existingMessages,
            { id: (Date.now() + 1).toString(), text: errorMessage, sender: Sender.AI },
           ]
       });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 text-gray-900 font-sans">
      <Header />
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col">
        <div className="max-w-4xl mx-auto w-full flex-grow flex flex-col">
          {messages.length === 0 && !isLoading ? (
            <WelcomeScreen />
          ) : (
            messages.map(msg => (
              <ChatBubble key={msg.id} message={msg} />
            ))
          )}
          {isLoading && <LoadingIndicator />}
          {error && (
            <div className="flex justify-center">
              <div className="bg-red-100 text-red-700 p-3 my-4 rounded-lg border border-red-300">
                {error}
              </div>
            </div>
           )}
        </div>
      </main>
      <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}

export default App;