import { useState } from 'react'
import useGetinfo from './hookcurrinfo';
import Inputbox from './inputbox';

function App() {
  const [from, setfrom] = useState("USD");
  const [to, setto] = useState("INR");
  const [amount, setamount] = useState(1);
  const [convamt, setconvamt] = useState(1);
  const currinfo = useGetinfo(from);
  const options = Object.keys(currinfo);

  const swap = () => {
    setfrom(to);
    setto(from);
    setamount(convamt);
    setconvamt(amount);
  }

  const convert = () => {
    const rate = currinfo[to];
    if (!rate) return;
    setconvamt(Number(amount) * rate)
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Currency Converter</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">Bluish Night Converter</h1>
          <p className="max-w-2xl text-slate-400">Convert currencies in a modern dark theme with subtle blue glow and glassy panels.</p>
        </div>

        <section className="rounded-[2rem] border border-slate-700/80 bg-slate-900/90 p-6 shadow-[0_30px_100px_-40px_rgba(56,189,248,0.45)] backdrop-blur-xl">
          <form className="space-y-6" onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}>
            <Inputbox
              label={from}
              amount={amount}
              oncurrencychange={setfrom}
              onamountchange={setamount}
              currencyoptions={options}
              selectcurrency={from}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={swap}
                className="inline-flex items-center justify-center rounded-3xl border border-slate-700 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-400 hover:bg-blue-500/10"
              >
                Swap
              </button>
              <p className="text-sm text-slate-400">Swap the from/to currency values.</p>
            </div>

            <Inputbox
              label={to}
              amount={convamt}
              oncurrencychange={setto}
              currencyoptions={options}
              selectcurrency={to}
              amountdisable={true}
            />

            <button
              type="submit"
              className="w-full rounded-3xl bg-blue-500 px-5 py-3 text-base font-semibold text-slate-950 transition hover:bg-blue-400"
            >
              Convert
            </button>
          </form>
        </section>
      </div>
    </main>
  )
}

export default App
