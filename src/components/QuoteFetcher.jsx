import { useState, useEffect } from "react"

const RANDOM_QUOTE_URL = "https://inspo-quotes-api.herokuapp.com/quotes/random"

const QuoteFetcher = () => {
    const [quote, setQuote] = useState({ text: "", author: "" })

    const fetchQuote = async () => {
        try {
            const res = await fetch(RANDOM_QUOTE_URL)
            if (res.ok) {
                const jsonRes = await res.json()
                const randomQuote = jsonRes.quote
                setQuote(randomQuote)
            } else {
                console.log("Response not OK")
            }
        }
        catch (e) {
            console.error("Fetch failed")
        }
    }

    useEffect(() => {
        fetchQuote()
    }, [])

    return (
        <div>
            <button onClick={fetchQuote}>Get Quote Using handler</button>
            <h1>{quote.text}</h1>
            <h2>{quote.author}</h2>
        </div>
    )
}

export default QuoteFetcher