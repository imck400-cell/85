
import React from 'react';
import { ARABIC_ALPHABET } from './constants';

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 selection:bg-teal-500 selection:text-white">
      <main className="w-full max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
          الحروف العربية
        </h1>
        <p className="text-gray-400 mb-10 text-lg">
          كل حرف في مربع خاص به
        </p>

        <div 
          className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-4"
          role="list"
          aria-label="Arabic Alphabet"
        >
          {ARABIC_ALPHABET.map((letter) => (
            <div
              key={letter}
              className="group aspect-square w-24 h-24 flex items-center justify-center bg-gray-800 border-2 border-gray-700 rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-110 hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-500/30 cursor-pointer"
              role="listitem"
            >
              <span className="text-5xl font-semibold text-gray-300 transition-colors duration-300 group-hover:text-teal-400">
                {letter}
              </span>
            </div>
          ))}
        </div>

        <footer className="mt-12 text-center text-gray-500">
          <p>
            صُنع بحب باستخدام React و Tailwind CSS
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
