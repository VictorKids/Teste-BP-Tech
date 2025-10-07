import 'bootstrap/dist/css/bootstrap.css'
import React, { useState } from 'react';
import { LoggedHeader } from './LoggedHeader';
import axios from 'axios';

function DeleteReservation () {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username") || "";
    const [success, setSuccess] = useState('');
    const [deletedReservation, setDeletedReservation] = useState({
        id: 0,
        host: username
    });

    const handleDelete = async (e: React.FormEvent) =>{
        e.preventDefault();
        const payload: any = {
        id: deletedReservation.id,
        host: deletedReservation.host
        };
        await axios.delete(`http://localhost:3000/logged/delete/${payload.id}/${payload.host}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setSuccess("Reserva deletada com sucesso.")
    }

    return (
    <>
    <LoggedHeader />
    <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 500 }}>
    <h1>Deletar Reservas</h1>
    <div id="advice" className="form-text">Você só pode deletar suas próprias reservas</div>
    <form onSubmit={handleDelete}>
        <label htmlFor="id" className='form-label'>ID:</label>
        <input className="form-control"
               id='id'
               type="number"
               value={deletedReservation.id || ''}
               onChange={e => setDeletedReservation(prev => ({ ...prev, id: Number(e.target.value) }))}
               placeholder="ID"
        />


        <button className="btn btn-danger">Deletar</button>
        {success ? <div className="text-success mt-2">{success}</div> : null}
    </form>
    </div>
    </>
    )
}

export default DeleteReservation;