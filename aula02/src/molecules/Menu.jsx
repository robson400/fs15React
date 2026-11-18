import ItemMenu from "../atoms/ItemMenu.jsx"
import "./Menu.css"

const Menu = ()=>{
    return(
        <nav>
            <ul>
                <ItemMenu item="Home" style="item" />
                <ItemMenu item="Contato" style="item"  />
                <ItemMenu item="Sobre" style="item"  />
            </ul>
        </nav>
    )
}

export default Menu