import Logo from "../atoms/Logo.jsx"
import Menu from "../molecules/Menu.jsx"


const Header = () => {
    const itens = [
        {id: 1, item: "Home", href: "/home"},
        {id: 2, item: "Produtos", href: "/produtos"},
        {id: 3, item: "Tarefas", href: "/tarefas"},
        {id: 4, item: "Contato", href: "/contatos"},
    ]

  return (
    <header>
        <div className="container">
            <Logo />
            <Menu itens={itens} />
        </div>
    </header>
  )
}

export default Header