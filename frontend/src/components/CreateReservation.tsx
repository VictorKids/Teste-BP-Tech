import 'bootstrap/dist/css/bootstrap.css'
import React, { useState } from 'react';
import { LoggedHeader } from './LoggedHeader';
import axios from 'axios';

function CreateReservation() {

    const username = localStorage.getItem("username");

    let [reservation, setReservation] = useState({
        startTime: "",
        endTime: "",
        host: username,
        room: 0,

    });
    const [success, setSuccess] = useState('');

    const handleNewReservation = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        await axios.post(
            "http://localhost:3000/logged/create/", 
            reservation,
            {headers: {Authorization: `Bearer ${token}`}}
        );
        setSuccess("Reserva criada com sucesso.");
    }

    return (
        <>
        <LoggedHeader />
        <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 500 }}>
            <h1>Criar Reserva</h1>
            <form onSubmit={handleNewReservation}>

                <label htmlFor="sala" className='form-label'>Sala:</label>
                <input className="form-control" 
                    id='sala'
                    type="number" 
                    value={reservation.room || ""}
                    onChange={e => setReservation(form => ({ ...form, room: Number(e.target.value) }))}
                />

                <label htmlFor="começo" className='form-label'>Início da Reunião:</label>
                <input className="form-control" 
                    id='começo'
                    type="text" 
                    value={reservation.startTime}
                    onChange={e => setReservation(form => ({ ...form, startTime: e.target.value }))}
                />
                <div id="iso8601help1" className="form-text">Use a anotação: aaaa-mm-ddThh:mm:ssZ</div>


                <label htmlFor="fim" className='form-label'>Termino da Reunião:</label>
                <input className="form-control" 
                    id='fim'
                    type="text" 
                    value={reservation.endTime}
                    onChange={e => setReservation(form => ({ ...form, endTime: e.target.value }))}
                />
                <div id="iso8601help2" className="form-text">Use a anotação: aaaa-mm-ddThh:mm:ssZ</div>


                <button className="btn btn-success">Reservar</button>
                {success ? <div className="text-success mt-2">{success}</div> : null}
            </form>
        </div>
        </>
    )
}

export default CreateReservation;