const { useState, useMemo } = React;

// Each rate is the amount of that currency equal to one US dollar.
const rates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7,
};

const currencies = Object.keys(rates);

export function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  const convertedAmounts = useMemo(() => {
    const amountInUsd = Number(amount) / rates[fromCurrency];

    return Object.fromEntries(
      currencies.map((currency) => [currency, amountInUsd * rates[currency]])
    );
  }, [amount, fromCurrency]);

  const result = `${convertedAmounts[toCurrency].toFixed(2)} ${toCurrency}`;

  return (
    <main className="currency-converter">
      <h1>Currency Converter</h1>
      <p className="rate-note">Uses fixed sample exchange rates.</p>

      <label htmlFor="amount">Amount</label>
      <input
        id="amount"
        type="number"
        step="any"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />

      <div className="currency-pair">
        <div>
          <label htmlFor="from-currency">From</label>
          <select
            id="from-currency"
            value={fromCurrency}
            onChange={(event) => setFromCurrency(event.target.value)}
          >
            {currencies.map((currency) => (
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="to-currency">To</label>
          <select
            id="to-currency"
            value={toCurrency}
            onChange={(event) => setToCurrency(event.target.value)}
          >
            {currencies.map((currency) => (
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </div>
      </div>

      <output htmlFor="amount from-currency to-currency" aria-live="polite">
        {result}
      </output>
    </main>
  );
}
