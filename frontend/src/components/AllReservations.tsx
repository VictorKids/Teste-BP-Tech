import 'bootstrap/dist/css/bootstrap.css'
import { useEffect, useState } from 'react';
import { PublicApi } from "../services/api";
import type { Reservation } from '../types/reservation.type';
import { Header } from './Header';
import { LoggedHeader } from './LoggedHeader';

function AllReservations () {

    const token = localStorage.getItem("token");
    const [reservations, setReservations] = useState<Reservation[]>([]);

    useEffect(() => {
        PublicApi.get('/unlogged/all').then((res) => {
            setReservations(res.data);
        });
    }, []);

    return (
    <>
    { token ? <LoggedHeader /> : <Header />}
    <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 800 }}>
        <h1>Todas as Reservas</h1>
        <table className='table'>
            <thead>
                <tr>
                    <th scope='col'>ID</th>
                    <th scope='col'>Anfitrião</th>
                    <th scope='col'>Sala</th>
                    <th scope='col'>Começo</th>
                    <th scope='col'>Fim</th>
                </tr>
            </thead>
            <tbody>
                {reservations.map((r,i) => (
                    <tr key={i}>
                        <td>{r.id}</td>
                        <td>{r.host}</td>
                        <td>{r.room}</td>
                        <td>{r.startTime}</td>
                        <td>{r.endTime}</td>                
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    </>
    )
}

export default AllReservations;