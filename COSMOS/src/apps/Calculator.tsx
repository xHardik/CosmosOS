import React, { useState, useEffect, useCallback } from 'react';

type CalcOp = '+' | '-' | '×' | '÷' | null;

export const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState<string | null>(null);
  const [op, setOp] = useState<CalcOp>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const calculate = useCallback((a: string, b: string, operator: CalcOp): string => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    let result: number;
    switch (operator) {
      case '+': result = numA + numB; break;
      case '-': result = numA - numB; break;
      case '×': result = numA * numB; break;
      case '÷': result = numB !== 0 ? numA / numB : 0; break;
      default: return b;
    }
    // Limit precision to avoid floating point noise
    return parseFloat(result.toPrecision(10)).toString();
  }, []);

  const handleDigit = useCallback((digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  }, [display, waitingForOperand]);

  const handleDecimal = useCallback(() => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) setDisplay(display + '.');
  }, [display, waitingForOperand]);

  const handleOperator = useCallback((operator: CalcOp) => {
    if (op && !waitingForOperand && prev !== null) {
      const result = calculate(prev, display, op);
      setDisplay(result);
      setPrev(result);
    } else {
      setPrev(display);
    }
    setOp(operator);
    setWaitingForOperand(true);
  }, [display, op, prev, waitingForOperand, calculate]);

  const handleEquals = useCallback(() => {
    if (op && prev !== null && !waitingForOperand) {
      const result = calculate(prev, display, op);
      const entry = `${prev} ${op} ${display} = ${result}`;
      setHistory((h) => [entry, ...h].slice(0, 5));
      setDisplay(result);
      setPrev(null);
      setOp(null);
      setWaitingForOperand(true);
    }
  }, [display, op, prev, waitingForOperand, calculate]);

  const handleClear = () => {
    setDisplay('0');
    setPrev(null);
    setOp(null);
    setWaitingForOperand(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) setDisplay(display.slice(0, -1));
    else setDisplay('0');
  };

  const handleToggleSign = () => {
    setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
  };

  const handlePercent = () => {
    setDisplay((parseFloat(display) / 100).toString());
  };

  // Keyboard support
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') handleDigit(e.key);
      else if (e.key === '.') handleDecimal();
      else if (e.key === '+') handleOperator('+');
      else if (e.key === '-') handleOperator('-');
      else if (e.key === '*') handleOperator('×');
      else if (e.key === '/') { e.preventDefault(); handleOperator('÷'); }
      else if (e.key === 'Enter' || e.key === '=') handleEquals();
      else if (e.key === 'Backspace') handleBackspace();
      else if (e.key === 'Escape') handleClear();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleDigit, handleDecimal, handleOperator, handleEquals]);

  const BTN = 'flex items-center justify-center rounded-2xl text-lg font-medium h-14 cursor-pointer transition-all active:scale-95 select-none';

  return (
    <div className="flex-1 flex flex-col bg-[#1c1c1e] text-white overflow-hidden">
      {/* Display */}
      <div className="flex-1 flex flex-col justify-end px-6 py-4 min-h-0">
        {/* History */}
        <div className="flex flex-col gap-0.5 mb-2">
          {history.slice(0, 3).map((entry, i) => (
            <p key={i} className={`text-right text-xs ${i === 0 ? 'text-slate-400' : 'text-slate-600'}`}>
              {entry}
            </p>
          ))}
        </div>
        {/* Sub-expression */}
        <p className="text-right text-slate-500 text-base h-6">
          {prev !== null ? `${prev} ${op ?? ''}` : ''}
        </p>
        {/* Main display */}
        <p
          className="text-right font-light leading-none"
          style={{ fontSize: display.length > 9 ? '2rem' : '3.5rem' }}
        >
          {parseFloat(display).toLocaleString(undefined, { maximumFractionDigits: 10 })}
          {display.endsWith('.') ? '.' : ''}
        </p>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-2 p-4 pt-2">
        {/* Row 1 */}
        <button onClick={handleClear}    className={`${BTN} bg-[#505050] hover:bg-[#636363] col-span-1`}>AC</button>
        <button onClick={handleToggleSign} className={`${BTN} bg-[#505050] hover:bg-[#636363]`}>+/-</button>
        <button onClick={handlePercent}  className={`${BTN} bg-[#505050] hover:bg-[#636363]`}>%</button>
        <button onClick={() => handleOperator('÷')} className={`${BTN} ${op === '÷' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400'}`}>÷</button>

        {/* Row 2 */}
        {['7','8','9'].map(d => <button key={d} onClick={() => handleDigit(d)} className={`${BTN} bg-[#333333] hover:bg-[#444444]`}>{d}</button>)}
        <button onClick={() => handleOperator('×')} className={`${BTN} ${op === '×' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400'}`}>×</button>

        {/* Row 3 */}
        {['4','5','6'].map(d => <button key={d} onClick={() => handleDigit(d)} className={`${BTN} bg-[#333333] hover:bg-[#444444]`}>{d}</button>)}
        <button onClick={() => handleOperator('-')} className={`${BTN} ${op === '-' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400'}`}>−</button>

        {/* Row 4 */}
        {['1','2','3'].map(d => <button key={d} onClick={() => handleDigit(d)} className={`${BTN} bg-[#333333] hover:bg-[#444444]`}>{d}</button>)}
        <button onClick={() => handleOperator('+')} className={`${BTN} ${op === '+' && waitingForOperand ? 'bg-white text-orange-500' : 'bg-orange-500 hover:bg-orange-400'}`}>+</button>

        {/* Row 5 */}
        <button onClick={() => handleDigit('0')} className={`${BTN} bg-[#333333] hover:bg-[#444444] col-span-2 justify-start pl-6`}>0</button>
        <button onClick={handleDecimal}   className={`${BTN} bg-[#333333] hover:bg-[#444444]`}>.</button>
        <button onClick={handleEquals}    className={`${BTN} bg-orange-500 hover:bg-orange-400`}>=</button>
      </div>
    </div>
  );
};
