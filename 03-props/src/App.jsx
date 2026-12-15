import Card from "./components/Card"


const App = () => {
  return (
    <>
    <Card user="anime" age= {55} img="https://images.unsplash.com/photo-1563387852576-964bc31b73af?q=80&w=1207&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    <Card user="alt" age={22} img= "https://plus.unsplash.com/premium_vector-1719620842250-b34dd201220b?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    </>
  )
}

export default App
