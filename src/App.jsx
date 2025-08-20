import Banner from "./components/Banner/Banner"
import Blog from "./components/Blog/Blog"
import Building from "./components/Building/Building"
import Copyright from "./components/Copyright/Copyright"
import Feature from "./components/Feature/Feature"
import Footer from "./components/Footer/Footer"
import How from "./components/How/How"
import Navbar from "./components/Navbar/Navbar"
import View from "./components/View/View"


function App() {
  

  return (
    <>
      <Navbar />
      <Banner />
      <How></How>
      <View></View>
      <Feature></Feature>
      <Building></Building>
      <Blog></Blog>
      <Footer></Footer>
      <Copyright></Copyright>
      
    </>
    
  )
}

export default App
