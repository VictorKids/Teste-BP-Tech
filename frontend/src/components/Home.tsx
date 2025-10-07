import 'bootstrap/dist/css/bootstrap.css'
import { Header } from './Header';
import { LoggedHeader } from './LoggedHeader';

function Home() {

    const token = localStorage.getItem("token");

    return (
    <>
        { token ? <LoggedHeader /> : <Header />}
        <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 500 }}>
            <h1>Reservas de Salas</h1>
        </div>
    </>
);
}

export default Home;