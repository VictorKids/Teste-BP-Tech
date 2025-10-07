import 'bootstrap/dist/css/bootstrap.css'
import React, { useState } from 'react';
import { PublicApi } from "../services/api";
import { Header } from './Header';
import { LoggedHeader } from './LoggedHeader';

function SignIn () {

    const token = localStorage.getItem("token");
    const [newUser, setNewUser] = useState({username: "", password:""});
    const [success, setSuccess] = useState('');

    const handleSignIn = async (e: React.FormEvent) =>{
        e.preventDefault();
        PublicApi.post("/unlogged", newUser).then(res => {
            setSuccess("Cadastro efetivado. Siga para a página de Login.");
        });
    }

    return (
    <>
    { token ? <LoggedHeader /> : <Header />}
    <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 500 }}>
        <h1>Cadastrar Usuário</h1>
        <form onSubmit={handleSignIn}>
            <label htmlFor="usuario" className='form-label'>Nome de usuário:</label>
            <input className="form-control"
                id='usuario'
                type="text"
                value={newUser.username}
                onChange={e => setNewUser(form => ({ ...form, username: e.target.value }))}
            />

            <label htmlFor="senha" className='form-label'>Senha:</label>
            <input className="form-control" 
                id='senha'
                type="text" 
                value={newUser.password}
                onChange={e => setNewUser(form => ({ ...form, password: e.target.value }))}
            />

            <button className="btn btn-success">Cadastrar</button>
            {success ? <div className="text-success mt-2">{success}</div> : null}
        </form>
    </div>
    </>
)
}

export default SignIn;