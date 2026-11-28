import React,{createContext,useContext,useEffect,useState} from 'react';
import {request} from '../services/api.mjs';
const Context=createContext(null);
export const useAuth=()=>useContext(Context);
export function AuthProvider({children}){const [user,setUser]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('');useEffect(()=>{let active=true;request('/auth/me').then(u=>{if(active)setUser(u)}).catch(e=>{if(active&&e.status!==401)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[]);async function login(email,password){setUser(await request('/auth/login',{method:'POST',data:{email,password}}));setError('');}async function logout(){await request('/auth/logout',{method:'POST'});setUser(null);}return <Context.Provider value={{user,loading,error,login,logout}}>{children}</Context.Provider>}
