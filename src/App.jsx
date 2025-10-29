
import Home from "./Component/Home/Home"
import Footer from "./Component/SharedFolder/Footer"
import Nav from "./Component/SharedFolder/Nav"
import TopNav from "./Component/SharedFolder/TopNav"


function App() {
  

  return (
     <>
     <TopNav></TopNav>
     <Nav></Nav>
   <div className="mx-auto container px-10 mt-2">
      
       <Home></Home>
     
   </div>
     <Footer></Footer>
   </>
  )
}

export default App
