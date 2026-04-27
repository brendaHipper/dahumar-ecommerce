import { ChevronDown, ShoppingCart } from 'lucide-react'
import './Header.css'
import BrandImg from '../../../assets/img-dahumar.png'

export const Header = () => {
    return (
        <header className='main-header'>
            <div className='main-header__top'>
                <figure className='main-header__logo'>
                    <img src={BrandImg} className='main-header__img' alt="Dahumar Tabaquería" />
                </figure>

                <nav className='main-header__navigation'>
                    <ul className='main-header__main-menu'>
                        <li>
                            <a href="/">INICIO</a>
                        </li>

                        {/* ITEM WITH MEGA MENU */}
                        <li className='has-mega-menu'>
                            <a href="#" className='products-link'>
                                Productos <ChevronDown className='arrow-icon' size={18} />
                            </a>
                            <div className='mega-menu'>
                                <div className='mega-menu__container'>

                                </div>
                            </div>
                        </li>

                        <li>
                            <a href="#">Contacto</a>
                        </li>

                        <li className='cart-item'>
                            <a href="#"><ShoppingCart size={26} strokeWidth={1.5} /></a>
                        </li>
                    </ul>
                </nav>

            </div>
        </header>
    )
}