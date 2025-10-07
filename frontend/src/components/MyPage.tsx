import { useEffect, useState } from 'react';
import { LoggedHeader } from './LoggedHeader';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.css';
import type { Reservation } from '../types/reservation.type';

function MyPage() {
    const username = localStorage.getItem("username") || "";
    const token = localStorage.getItem("token");

    const [reservations, setReservations] = useState<Reservation[]>([]);

    useEffect(() => {
        if (!token) {
            console.error("Token JWT não encontrado.");
            return;
        }

        axios.get('http://localhost:3000/logged/profile', {
            params: { username },
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then((res) => {
            setReservations(res.data);
        })
    }, []);

    return (
        <>
            <LoggedHeader />
            <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 800 }}>
                <h1>Minhas Reservas</h1>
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
                        {reservations.map((r, i) => (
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
    );
}

export default MyPage;
