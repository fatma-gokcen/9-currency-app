
import React from 'react';
import '../css/currency.css';
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import axios from 'axios';

let BASE_URL = "https://api.freecurrencyapi.com/v1/latest";
let API_KEY = "fca_live_YbNjvFmNk8Iu1h7Yjhg0ZylEoEXoYf1KLeTCpXco";

export function Currency({
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    result,
    setResult,
}) {

    const handleExchange = async () => {
        try {
            const response = await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`);
            const rates = response.data.data;
            const rate = rates[toCurrency];

            if (rate) {
                const converted = (amount * rate).toFixed(2);
                setResult(converted);
            } else {
                console.error("Seçilen para birimi geçerli değil.");
            }
        } catch (error) {
            console.error("API HATASI:", error);
        }
    };

    return (
        <div className='currency-div'>
            <div style={{
                marginTop: '-20px',
                fontFamily: 'arial',
                backgroundColor: 'black',
                color: 'white',
                textAlign: 'center',
                width: '100%'
            }}>
                <h3>DÖVİZ KURU UYGULAMASI</h3>
            </div>

            <div style={{ marginTop: '25px' }}>
                <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    type='number'
                    className='amount'
                />

                <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className='from-currency-option'
                >
                    <option value="USD">USD</option>
                    <option value="TRY">TRY</option>
                    <option value="EUR">EUR</option>
                </select>

                <FaRegArrowAltCircleRight style={{
                    fontSize: '20px',
                    backgroundColor: 'white',
                    width: '30px',
                    height: '30px'
                }} />

                <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className='to-currency-option'
                >
                    <option value="USD">USD</option>
                    <option value="TRY">TRY</option>
                    <option value="EUR">EUR</option>
                </select>

                <input
                    value={result}
                    onChange={(e) => setResult(e.target.value)}
                    type='number'
                    className='result'
                />
            </div>

            <button onClick={handleExchange}>Çevir</button>
        </div>
    );
}


