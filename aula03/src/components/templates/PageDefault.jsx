import Header from "../organisms/Header.jsx"
import Footer from "../organisms/Footer.jsx"

const PageDefault = ({ children }) => {
  return (
    <>
        <Header />
        <main>
            {children}
        </main>
        <Footer />
    </>
  )
}

export default PageDefault