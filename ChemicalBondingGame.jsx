import React, { useState, useEffect } from 'react';

export default function ChemicalBondingGame() {
  const elementsData = [
    { name: 'Sodium', symbol: 'Na', type: 'metal', valence: 1, color: 'bg-yellow-300' },
    { name: 'Chlorine', symbol: 'Cl', type: 'nonmetal', valence: 7, color: 'bg-green-300' },
    { name: 'Oxygen', symbol: 'O', type: 'nonmetal', valence: 6, color: 'bg-red-300' },
    { name: 'Hydrogen', symbol: 'H', type: 'nonmetal', valence: 1, color: 'bg-blue-300' },
    { name: 'Magnesium', symbol: 'Mg', type: 'metal', valence: 2, color: 'bg-purple-300' },
    { name: 'Fluorine', symbol: 'F', type: 'nonmetal', valence: 7, color: 'bg-cyan-300' },
    { name: 'Carbon', symbol: 'C', type: 'nonmetal', valence: 4, color: 'bg-gray-400' },
  ];

  const compoundsData = {
    'Na-Cl': { name: 'Sodium Chloride (NaCl)', type: 'Ionic Bond', difficulty: 'Easy' },
    'Cl-Na': { name: 'Sodium Chloride (NaCl)', type: 'Ionic Bond', difficulty: 'Easy' },
    'H-O': { name: 'Water (H₂O)', type: 'Covalent Bond', difficulty: 'Easy' },
    'O-H': { name: 'Water (H₂O)', type: 'Covalent Bond', difficulty: 'Easy' },
    'Mg-O': { name: 'Magnesium Oxide (MgO)', type: 'Ionic Bond', difficulty: 'Medium' },
    'O-Mg': { name: 'Magnesium Oxide (MgO)', type: 'Ionic Bond', difficulty: 'Medium' },
    'H-Cl': { name: 'Hydrogen Chloride (HCl)', type: 'Covalent Bond', difficulty: 'Medium' },
    'Cl-H': { name: 'Hydrogen Chloride (HCl)', type: 'Covalent Bond', difficulty: 'Medium' },
    'C-O': { name: 'Carbon Monoxide (CO)', type: 'Covalent Bond', difficulty: 'Hard' },
    'O-C': { name: 'Carbon Monoxide (CO)', type: 'Covalent Bond', difficulty: 'Hard' },
    'H-H': { name: 'Hydrogen Gas (H₂)', type: 'Covalent Bond', difficulty: 'Easy' },
    'O-O': { name: 'Oxygen Gas (O₂)', type: 'Covalent Bond', difficulty: 'Easy' },
    'Cl-Cl': { name: 'Chlorine Gas (Cl₂)', type: 'Covalent Bond', difficulty: 'Easy' },
    'F-H': { name: 'Hydrogen Fluoride (HF)', type: 'Covalent Bond', difficulty: 'Hard' },
    'H-F': { name: 'Hydrogen Fluoride (HF)', type: 'Covalent Bond', difficulty: 'Hard' },
  };

  const [gameStarted, setGameStarted] = useState(false);
  const [difficulty, setDifficulty] = useState('Easy');
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState('Select two elements to form a bond!');
  const [messageType, setMessageType] = useState('info');
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [correctBonds, setCorrectBonds] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [elements, setElements] = useState([]);

  // Initialize game difficulty
  useEffect(() => {
    if (gameStarted) {
      let filteredElements = elementsData;
      if (difficulty === 'Medium') {
        filteredElements = elementsData.slice(0, 6);
      } else if (difficulty === 'Hard') {
        filteredElements = elementsData;
      }
      setElements(filteredElements);
      setScore(0);
      setAttempts(0);
      setCorrectBonds(0);
      setTimeLeft(60);
      setGameOver(false);
      setSelected([]);
      setMessage('Select two elements to form a bond!');
      setMessageType('info');
    }
  }, [gameStarted, difficulty]);

  // Timer logic
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameOver(true);
          setMessageType('error');
          setMessage('⏱️ Time\'s up! Game Over!');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameOver]);

  function handleSelect(symbol) {
    if (gameOver || selected.length >= 2) return;

    const updated = [...selected, symbol];
    setSelected(updated);

    if (updated.length === 2) {
      checkBond(updated);
    }
  }

  function checkBond(pair) {
    const key = `${pair[0]}-${pair[1]}`;
    setAttempts(attempts + 1);

    if (compoundsData[key]) {
      const compound = compoundsData[key];
      const points = compound.difficulty === 'Easy' ? 10 : compound.difficulty === 'Medium' ? 15 : 20;
      
      setScore(score + points);
      setCorrectBonds(correctBonds + 1);
      setMessageType('success');
      setMessage(`✅ ${compound.name} (${compound.type})`);
    } else {
      setMessageType('error');
      setMessage('❌ Invalid bond combination!');
    }

    setTimeout(() => {
      setSelected([]);
      setMessage('Select two elements to form another bond!');
      setMessageType('info');
    }, 1500);
  }

  function restartGame() {
    setGameStarted(false);
    setDifficulty('Easy');
    setSelected([]);
    setMessage('Select two elements to form a bond!');
    setMessageType('info');
    setScore(0);
    setAttempts(0);
    setCorrectBonds(0);
    setTimeLeft(60);
    setGameOver(false);
  }

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-6">
        <div className="bg-white shadow-2xl rounded-3xl p-8 max-w-md w-full text-center">
          <h1 className="text-5xl font-bold mb-4">⚛️ Chemical Bonding Game</h1>
          <p className="text-gray-600 mb-8 text-lg">Learn chemistry while having fun! Select two elements to form chemical bonds.</p>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Select Difficulty</h2>
            <div className="grid grid-cols-1 gap-3">
              {['Easy', 'Medium', 'Hard'].map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`py-3 px-4 rounded-lg font-bold transition transform hover:scale-105 ${
                    difficulty === level
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setGameStarted(true)}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
          >
            Start Game
          </button>

          <div className="mt-8 text-left bg-purple-50 p-4 rounded-xl">
            <h3 className="font-bold mb-2">How to Play</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
              <li>Click two elements to form a bond</li>
              <li>Correct bonds earn points (Easy: 10, Medium: 15, Hard: 20)</li>
              <li>Beat the 60-second timer!</li>
              <li>Learn ionic and covalent bonds</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 max-w-4xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">⚛️ Chemical Bonding Game</h1>
          <div className={`text-3xl font-bold ${timeLeft > 10 ? 'text-purple-700' : 'text-red-600'}`}>
            ⏱️ {timeLeft}s
          </div>
        </div>

        {/* Game Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-purple-100 p-4 rounded-lg text-center">
            <div className="text-sm text-gray-600">Score</div>
            <div className="text-3xl font-bold text-purple-700">{score}</div>
          </div>
          <div className="bg-blue-100 p-4 rounded-lg text-center">
            <div className="text-sm text-gray-600">Correct Bonds</div>
            <div className="text-3xl font-bold text-blue-700">{correctBonds}</div>
          </div>
          <div className="bg-green-100 p-4 rounded-lg text-center">
            <div className="text-sm text-gray-600">Attempts</div>
            <div className="text-3xl font-bold text-green-700">{attempts}</div>
          </div>
        </div>

        {/* Elements Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3 my-6">
          {elements.map((el) => (
            <button
              key={el.symbol}
              onClick={() => handleSelect(el.symbol)}
              disabled={gameOver || selected.length >= 2}
              className={`p-4 rounded-2xl font-bold shadow-md transition transform ${
                selected.includes(el.symbol)
                  ? 'bg-green-400 text-white scale-110'
                  : `${el.color} hover:scale-105 ${gameOver ? 'opacity-50 cursor-not-allowed' : ''}`
              }`}
            >
              <div className="text-lg">{el.symbol}</div>
              <div className="text-xs mt-1">{el.name}</div>
              <div className="text-xs opacity-75">V:{el.valence}</div>
            </button>
          ))}
        </div>

        {/* Message Display */}
        <div className={`text-center py-4 rounded-lg mb-4 text-lg font-semibold ${
          messageType === 'success' ? 'bg-green-100 text-green-800' :
          messageType === 'error' ? 'bg-red-100 text-red-800' :
          'bg-blue-100 text-blue-800'
        }`}>
          {message}
        </div>

        {/* Game Over Screen */}
        {gameOver && (
          <div className="bg-gray-50 p-6 rounded-lg text-center mb-4">
            <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <div className="text-sm text-gray-600">Final Score</div>
                <div className="text-3xl font-bold text-purple-700">{score}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Bonds Made</div>
                <div className="text-3xl font-bold text-blue-700">{correctBonds}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Accuracy</div>
                <div className="text-3xl font-bold text-green-700">
                  {attempts > 0 ? Math.round((correctBonds / attempts) * 100) : 0}%
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Restart Button */}
        {gameOver && (
          <button
            onClick={restartGame}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:shadow-lg transition transform hover:scale-105"
          >
            Play Again
          </button>
        )}
      </div>
    </div>
  );
}
