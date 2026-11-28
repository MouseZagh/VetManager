import React,{useState} from 'react';
import {AuthProvider,useAuth} from './hooks/Auth.jsx';
import Login from './pages/Login.jsx';
import {NavLink,Routes,Route} from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import ResourcePage from './pages/ResourcePage.jsx';
export {StatCard} from './components/StatCard.jsx';
export default function App(){return <AuthProvider><ProtectedApp/></AuthProvider>}
export function ProtectedApp(){const {user,loading,logout}=useAuth();const [error,setError]=useState('');if(loading)return <p>Carregando sessão...</p>;if(!user)return <Login/>;return <div className="d-lg-flex min-vh-100"><aside className="sidebar p-3"><h2 className="h4">VetManager</h2><nav className="nav flex-column"><NavLink end className="nav-link" to="/">Dashboard</NavLink><NavLink className="nav-link" to="/animais">Animais</NavLink><NavLink className="nav-link" to="/tutores">Tutores</NavLink></nav><p>{user.email} ({user.role})</p><button className="btn btn-outline-light" onClick={()=>logout().catch(e=>setError(e.message))}>Sair</button>{error&&<p role="alert">{error}</p>}</aside><main className="container-fluid p-4"><Routes><Route path="/" element={<Dashboard/>}/><Route path="/animais" element={<ResourcePage key="animal" animal/>}/><Route path="/tutores" element={<ResourcePage key="tutor"/>}/><Route path="*" element={<h1>Página não encontrada</h1>}/></Routes></main></div>}
