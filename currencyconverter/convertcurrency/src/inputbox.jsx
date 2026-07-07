function Inputbox({
    label,
    amount,
    onamountchange,
    oncurrencychange,
    selectcurrency = "USD",
    currencydisable = false,
    amountdisable = false,
    currencyoptions = []
}) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <label className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">{label}</label>
            </div>

            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <input
                    type="number"
                    onChange={(e) => onamountchange && onamountchange(Number(e.target.value))}
                    value={amount}
                    disabled={amountdisable}
                    className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none ring-1 ring-slate-800 transition duration-200 focus:border-blue-400 focus:ring-blue-500/30"
                />

                <select
                    onChange={(e) => oncurrencychange && oncurrencychange(e.target.value)}
                    value={selectcurrency}
                    disabled={currencydisable}
                    className="min-w-[9rem] rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none ring-1 ring-slate-800 transition duration-200 focus:border-blue-400 focus:ring-blue-500/30"
                >
                    {currencyoptions.map((currency) => (
                        <option key={currency} value={currency}>{currency}</option>
                    ))}
                </select>
            </div>
        </div>
    )
}
export default Inputbox;