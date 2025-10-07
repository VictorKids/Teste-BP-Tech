import 'bootstrap/dist/css/bootstrap.css'
import React, { useState } from 'react';
import { PublicApi } from "../services/api";
import { Header } from './Header';
import { LoggedHeader } from './LoggedHeader';
import { useNavigate } from 'react-router-dom';

function LogIn () {

    const token = localStorage.getItem("token");
    const [user, setUser] = useState({username: "", password: ""});
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        PublicApi.post("/auth/login", user).then(res => {
            localStorage.setItem("username", user.username);
            localStorage.setItem("token", res.data);
            navigate('/MyPage');
        })
    }
    return (
    <>
    { token ? <LoggedHeader /> : <Header />}
    <div className="container mt-4 text-center d-flex flex-column gap-3" style={{ maxWidth: 500 }}>
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
            <label htmlFor="usuario" className='form-label'>Nome de Usuário:</label>
            <input className="form-control"
                id='usuario'
                type="text"
                value={user.username}
                onChange={e => setUser(user => ({ ...user, username: e.target.value }))}
            />

            <label htmlFor="senha" className='form-label'>Senha:</label>
            <input className="form-control" 
                id='senha'
                type="text" 
                value={user.password}
                onChange={e => setUser(user => ({ ...user, password: e.target.value }))}
            />

            <button className="btn btn-success">Login</button>
        </form>
    </div>
    </>
    );
}

export default LogIn;