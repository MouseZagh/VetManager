import React from 'react';
import {it,expect,afterEach,vi} from 'vitest';
import {render,screen,fireEvent,cleanup,waitFor} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import App,{StatCard} from '../../frontend/react/src/App.jsx';
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
it('renderiza props',()=>{render(<StatCard title="Animais" value={7}/>);expect(screen.getByText('7')).toBeTruthy();});
it('cadastra tutor via POST e atualiza lista',async()=>{let rows=[];const fetch=vi.fn(async(url,options)=>{if(url==='/api/auth/me')return new Response(JSON.stringify({id:1,email:'test@example.invalid',role:'admin'}));if(options.method==='POST'){rows=[{id:1,...JSON.parse(options.body)}];return new Response(JSON.stringify(rows[0]),{status:201});}return new Response(JSON.stringify(rows));});vi.stubGlobal('fetch',fetch);render(<MemoryRouter initialEntries={['/tutores']}><App/></MemoryRouter>);await screen.findByLabelText('Nome');fireEvent.change(screen.getByLabelText('Nome'),{target:{value:'Ana'}});fireEvent.change(screen.getByLabelText('CPF'),{target:{value:'00000000001'}});fireEvent.click(screen.getByRole('button',{name:'Cadastrar'}));await screen.findByText('Ana');expect(fetch).toHaveBeenCalledWith('/api/tutores',expect.objectContaining({method:'POST',body:expect.stringContaining('Ana')}));});
it('mostra erro HTTP',async()=>{vi.stubGlobal('fetch',vi.fn(async(url)=>url==='/api/auth/me'?new Response(JSON.stringify({id:1,email:'test@example.invalid',role:'admin'})):new Response(JSON.stringify({erro:'Erro interno'}),{status:500})));render(<MemoryRouter initialEntries={['/animais']}><App/></MemoryRouter>);expect(await screen.findByRole('alert')).toBeTruthy();});
