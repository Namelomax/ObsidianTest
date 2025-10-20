import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { generateText } from 'ai';
import { createInterface } from 'readline';
import dotenv from 'dotenv';

dotenv.config();

// Настройка OpenRouter
const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

// Настройка readline для ввода в консоли
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

// История сообщений
const messages = [];

async function chatBot() {
  console.log('🤖 Чат-бот запущен! Введите "exit" для выхода.\n');
  console.log('📱 Используется модель: openai/gpt-4o-mini\n');
  
  while (true) {
    const userInput = await askQuestion('Вы: ');
    
    if (userInput.toLowerCase() === 'exit') {
      console.log('👋 До свидания!');
      break;
    }
    
    // Добавляем сообщение пользователя в историю
    messages.push({ role: 'user', content: userInput });
    
    try {
      // Генерируем ответ с отслеживанием использования
      const result = await generateText({
        model: openrouter('x-ai/grok-4-fast:free', {
          usage: { include: true }
        }),
        messages: messages,
        maxTokens: 500,
      });
      
      // Добавляем ответ бота в историю
      messages.push({ role: 'assistant', content: result.text });
      
      console.log(`🤖 Бот: ${result.text}`);
      
      // Показываем информацию об использовании токенов
      if (result.providerMetadata?.openrouter?.usage) {
        const usage = result.providerMetadata.openrouter.usage;
        console.log(`💰 Стоимость: ${usage.cost}`);
        console.log(`🔢 Токенов: ${usage.totalTokens}`);
      }
      console.log('');
      
    } catch (error) {
      console.error('Ошибка:', error.message);
    }
  }
  
  rl.close();
}

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

// Запуск бота
chatBot();
