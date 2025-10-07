import 'bootstrap/dist/css/bootstrap.css'
import React, { useState } from 'react';
import { LoggedHeader } from './LoggedHeader';
import axios from 'axios';

function UpdateReservation () {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username") || "";
    const [success, setSuccess] = useState('');
    const [updatedReservation, setUpdatedReservation] = useState({
        id: 0,
        host:username,
        room: 0,
        startTime: "",
        endTime: ""
    });

    const handleUpdate = async (e: React.FormEvent) =>{
        e.preventDefault();
        const payload: any = {
        id: updatedReservation.id,
        host: updatedReservation.host
        };

        if (updatedReservation.startTime !== '') {
        payload.startTime = updatedReservation.startTime;
        }

        if (updatedReservation.endTime !== '') {
        payload.endTime = updatedReservation.endTime;
        }

        if (updatedReservation.room > 0) {
        payload.room = updatedReservation.room;
        }
        await axios.patch(
            "http://localhost:3000/logged/update/", 
            payload,
            {headers: {Authorization: `Bearer ${token}`}}
        )
        setSuccess("Reserva atualizada com sucesso.")
    }

    return (
    <>
    <LoggedHeader />
    <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 500 }}>
        <h1>Atualizar Reservas</h1>
        <div id="advice" className="form-text">Você só pode atualizar suas próprias reservas</div>
        <form onSubmit={handleUpdate}>
            <label htmlFor="id" className='form-label'>ID:</label>
            <input className="form-control"
                id='id'
                type="number"
                value={updatedReservation.id || ''}
                onChange={e => setUpdatedReservation(prev => ({ ...prev, id: Number(e.target.value) }))}
                placeholder="ID"
            />

            <label htmlFor="começo" className='form-label'>Início da Reunião:</label>
            <input className="form-control"
                id='começo'
                type="text"
                value={updatedReservation.startTime || ''}
                onChange={e => setUpdatedReservation(prev => ({ ...prev, startTime: e.target.value }))}
                placeholder="Começo"
            />

            <label htmlFor="fim" className='form-label'>Termino da Reunião:</label>
            <input className="form-control"
                id='fim'
                type="text"
                value={updatedReservation.endTime || ''}
                onChange={e => setUpdatedReservation(prev => ({ ...prev, endTime: e.target.value }))}
                placeholder="Fim"
            />

            <label htmlFor="sala" className='form-label'>Sala:</label>
            <input className="form-control" 
                id='sala'
                type="number" 
                value={updatedReservation.room || ''}
                onChange={e => setUpdatedReservation(prev => ({ ...prev, room: Number(e.target.value) }))}
            placeholder="Sala"
            />

            <button className="btn btn-success">Atualizar</button>
            {success ? <div className="text-success mt-2">{success}</div> : null}
        </form>
    </div>
    </>
    )
}

export default UpdateReservation;