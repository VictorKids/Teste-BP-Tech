import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css'

export function LoggedHeader(){
    return (
        <>
        <nav className='navbar'>
            <Link to="/">
            <button type="button" className='btn btn-dark'>Home</button>
            </Link>
            <Link to="/LogIn">
            <button type="button" className='btn btn-dark'>Login</button>
            </Link>
            <Link to="/SignIn">
            <button type="button" className='btn btn-dark'>Sign In</button>
            </Link>
            <Link to="/AllReservations">
            <button type="button" className='btn btn-dark'>Todas as Reservas</button>
            </Link>
            <Link to="/FilterReservations">
            <button type="button" className='btn btn-dark'>Filtrar Reservas</button>
            </Link>
            <Link to="/MyPage">
            <button type="button" className='btn btn-dark'>Minhas Reservas</button>
            </Link>
            <Link to="/CreateReservation">
            <button type="button" className='btn btn-dark'>Criar Reservas</button>
            </Link>
            <Link to="/UpdateReservation">
            <button type="button" className='btn btn-dark'>Atualizar Reservas</button>
            </Link>
            <Link to="/DeleteReservation">
            <button type="button" className='btn btn-dark'>Deletar Reservas</button>
            </Link>
        </nav>
        </>
    )
}