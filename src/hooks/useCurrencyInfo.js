import { useEffect, useState } from "react"

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})

    useEffect(() => {
        if (!currency) {
            return
        }

        const controller = new AbortController()
        const upperCurrency = currency.toUpperCase()

        fetch(`https://api.exchangerate-api.com/v4/latest/${upperCurrency}`, {
            signal: controller.signal,
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`Failed to fetch rates for ${upperCurrency}`)
                }
                return res.json()
            })
            .then((res) => setData(res.rates || {}))
            .catch((error) => {
                if (error.name !== "AbortError") {
                    console.error(error)
                }
                setData({})
            })

        return () => controller.abort()
    }, [currency])

    return data
}

export default useCurrencyInfo