import { BrowserRouter, Route, Routes } from "react-router-dom"
import EditorPage from "./pages/Editor"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EditorPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
