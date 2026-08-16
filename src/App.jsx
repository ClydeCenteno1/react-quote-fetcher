import Counter from "./components/Counter"
import QuoteFetcher from "./components/QuoteFetcher"
import QuoteFetcherLoader from "./components/QuoteFetcherLoader"

function App() {

  return (
    <>
      <Counter/>
      {/* <QuoteFetcher/> */}
      <QuoteFetcherLoader/>
    </>
  )
}

export default App
