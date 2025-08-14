import NavBar from "./components/NavBar"
import MainPage from "./page/MainPage"

function App() {
  return (
    <div className="min-h-screen min-w-screen flex flex-col bg-[#edeef0]">
      <NavBar />
      <MainPage/>
    </div>
  )
}

export default App