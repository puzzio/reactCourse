import { useState } from 'react';
function ClickCounter() {
      const [counter, setCounter] = useState(0);
    
      const increaseValue = () => {
        setCounter(counter + 1);
      }
      const resetValue = () => {
        setCounter(0);
     }
    
      return (
        <>
          <h1>Witaj!</h1>
          <p>Kliknięto {counter} razy</p>
          <button onClick={increaseValue}>Klik</button>
          <button onClick={resetValue}>Resetuj</button>
        </>
      );
}

export default ClickCounter