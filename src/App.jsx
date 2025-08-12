import { useState } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'
import { Currency } from './components/currency'
function App() {

  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState('');
  const [toCurrency, setToCurrency] = useState('');
  const [result, setResult] = useState(0);


  const exchange = () => {
    console.log(amount)
    console.log(fromCurrency)
    console.log(toCurrency)


  }
  return (


    <div style={{ display: 'flex', flexDirection: 'column', justifyItems: 'center', alignItems: 'center' }}>

      <Currency
        amount={amount}
        setAmount={setAmount}
        fromCurrency={fromCurrency}
        setFromCurrency={setFromCurrency}
        toCurrency={toCurrency}
        setToCurrency={setToCurrency}
        result={result}
        setResult={setResult}
        exchange={exchange}

      />

    </div>
  )
}

export default App
