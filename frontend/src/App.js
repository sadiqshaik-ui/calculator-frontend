import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/history')
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  const handleClick = (value) => {
    setExpression(expression + value);
  };

  const handleClear = () => {
    setExpression('');
    setResult('');
  };

  const handleCalculate = async () => {
    const res = await fetch('http://localhost:5000/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ expression })
    });
    const data = await res.json();
    if (!data.error) {
      setResult(data.result);
      setHistory([...history, { expression, result: data.result }]);
      setExpression('');
    } else {
      setResult('Error');
    }
  };

  return (
    <div className="calculator-container">
      <div className="display">{expression || result || '0'}</div>
      <div className="buttons">
        {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','C'].map(btn => (
          <button
            key={btn}
            className="button"
            onClick={() => {
              if(btn==='=') handleCalculate();
              else if(btn==='C') handleClear();
              else handleClick(btn);
            }}
          >
            {btn}
          </button>
        ))}
      </div>
      <div className="history">
        <h3>History</h3>
        {history.slice(-10).reverse().map((item, idx) => (
          <div key={idx}>{item.expression} = {item.result}</div>
        ))}
      </div>
    </div>
  );
}

export default App;
