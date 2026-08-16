import { useState, useEffect } from "react"

const RANDOM_QUOTE_URL = "https://inspo-quotes-api.herokuapp.com/quotes/random"

const QuoteFetcherLoader = () => {
    const [quote, setQuote] = useState({ text: "", author: "" })
    const [isLoading, setIsLoading] = useState(true)

    const fetchQuote = async () => {
        try {
            const res = await fetch(RANDOM_QUOTE_URL)
            if (res.ok) {
                const jsonRes = await res.json()
                const randomQuote = jsonRes.quote
                setQuote(randomQuote)
                setIsLoading(false)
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
            {isLoading && <img style={{ width: "10rem" }}
                src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="Loading...">
            </img>}

            <h1>{quote.text}</h1>
            <h2>{quote.author}</h2>
        </div>
    )
}

export default QuoteFetcherLoader