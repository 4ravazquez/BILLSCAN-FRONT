

export const NavBar = () => {
// const { user, logout } = useAuth();
    return (
        // Navbar Privado
        {user? (<div>
            <a /*href="./albaranes"*/>
            <img src="../../assets/images/codigo-de-barras.png" alt="Logo de BillScan, codigo de barras"/>
            <p>BillScan</p>
            </a>
        </div>
        <div>
            <ul>
                <li><a>Albaranes</a></li>
                <li><a>Productos</a></li>
                <li></li>
            </ul>
        </div>) : (
            // Navbar Público
        <div>
        <a /*href = "./home"*/><img src="../../assets/images/codigo-de-barras.png" alt="Logo de BillScan, codigo de barras"/>
            <p>BillScan</p>
        </a>
        </div>
        <div>
            <ul>
                <li></li>
                <li></li>
            </ul>
        </div>
        )}   
    );
}