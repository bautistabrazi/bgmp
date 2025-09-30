import './header.css';
import logo from '../../assets/logo.png';

function Header(){
    return(
        <>
            <div className='header'>
                <a href=""><img src={logo} alt="" className='logo' /></a>
            </div>
        </>
    )
}

export default Header;