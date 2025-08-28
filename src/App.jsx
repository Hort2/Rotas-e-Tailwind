import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Error from './routes/Error'
import Home from "./routes/Home"
import Produto from "./routes/Produto"
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import Cliente from "./routes/Cliente"


function App() {
  

  return (
    //Habilita a navegação por rotas na aplicação 
    <BrowserRouter>
    <Nav/>
    <main>
      {/* Gerencia a exibição dos componentes com base na URL */}
      <Routes>
        <Route path="*" element ={<Error/>}/>

        {/* Rota para chamar o Home */}
        <Route path="/" element={<Home/>}/>

        {/* Rota para chamar o produto */}
        <Route path="/produto"element={<Produto/>}/>

        {/* Criando Rota para chamar o cliente */}
        <Route path="/cliente" element={<Cliente/>}/>

      </Routes>
    </main>
    {/* Chmando o componente footer */}
    <Footer/>
      
    </BrowserRouter>
  )
}

export default App
