import React from 'react';
import {StatCard} from '../components/StatCard.jsx';
import {useResource} from '../hooks/useResource.js';
import {animaisApi,tutoresApi} from '../services/api.mjs';
export default function Dashboard(){const a=useResource(animaisApi),t=useResource(tutoresApi);return <><h1>Dashboard</h1>{(a.error||t.error)&&<p role="alert">{a.error||t.error}</p>}<div className="row g-3"><div className="col-md-6"><StatCard title="Animais" value={a.loading||a.error?'—':a.items.length}/></div><div className="col-md-6"><StatCard title="Tutores" value={t.loading||t.error?'—':t.items.length}/></div></div><button className="btn btn-outline-secondary mt-3" onClick={()=>{a.reload();t.reload();}}>Atualizar</button></>}
