import 'bootstrap/dist/css/bootstrap.css'
import React, { useState } from 'react';
import { PublicApi } from "../services/api";
import type { Reservation } from '../types/reservation.type';
import type { Filters } from '../types/filter.type';
import { Header } from './Header';
import { LoggedHeader } from './LoggedHeader';

function FilterReservations () {

    const token = localStorage.getItem("token");
    const [filters, setFilters] = useState<Filters>({});
    const [reservation, setReservas] = useState<Reservation[]>([]);

    function handleFormSubmit(e: React.FormEvent){
        e.preventDefault();
        const queryParams = new URLSearchParams();
        if (filters.startTime) queryParams.append('startTime', filters.startTime);
        if (filters.room)      queryParams.append('room', String(filters.room));
        if (filters.host)      queryParams.append('host', filters.host);
        PublicApi.get(`/unlogged/filtered?${queryParams.toString()}`).then(res => {
            setReservas(res.data);
        });
    }

    return (
    <>
    { token ? <LoggedHeader /> : <Header />}
    <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 800 }}>
        <h1>Filtrar Reservas</h1>
        <form onSubmit={handleFormSubmit}>
            <label htmlFor="começo" className='form-label'>Horário de começo:</label>
            <input className="form-control"
                id='começo'
                type="text"
                value={filters.startTime || ''}
                onChange={e => setFilters(prev => ({ ...prev, startTime: e.target.value }))}
                placeholder="Começo"/>

            <label htmlFor="sala" className='form-label'>Sala:</label>
            <input className="form-control" 
                id='sala'
                type="number" 
                value={filters.room ?? ''}
                onChange={e => setFilters(prev => ({ ...prev, room: Number(e.target.value) }))}
            placeholder="Sala"/>

            <label htmlFor="anfitrião" className='form-label'>Anfritrião:</label>
            <input className="form-control"
                id='anfitrião'
                type="text"
                value={filters.host || ''}
                onChange={e => setFilters(prev => ({ ...prev, host: e.target.value }))}
                placeholder="Anfitrião"/>

            <button className="btn btn-success">Buscar</button>
        </form>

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
                {reservation.map((r,i) => (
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

export default FilterReservations;

