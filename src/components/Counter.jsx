import { useEffect, useState } from "react"

const Counter = () => {
    const [count, setCount] = useState(0)
    const [name, setName] = useState("")

    useEffect(() => {
        console.log("Effect Called")
    }, [])

    const increment = () => {
        setCount(current => current + 1)
    }

    const handleChange = (e) => {
        setName(current => e.target.value)
    }

    return (
        <div>
            <h2>Number: {count}</h2>
            <button onClick={increment}>+1</button>

            <input type="text"
                value={name}
                onChange={handleChange}
            />
            <p>Name: {name}</p>
        </div>
    )
}

export default Counter