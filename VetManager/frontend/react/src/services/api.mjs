export async function request(path, {method='GET', data, signal} = {}) {
  const response = await fetch('/api'+path, {
    method, signal, headers:{'X-VetManager':'1',...(data!==undefined?{'Content-Type':'application/json'}:{})},
    ...(data !== undefined ? {body:JSON.stringify(data)} : {})
  });
  if (response.status === 204) return null;
  const body = await response.json().catch(() => null);
  if (!response.ok) throw Object.assign(new Error(body?.erro || `Erro HTTP ${response.status}`),{status:response.status});
  if (body === null) throw new Error('Resposta JSON inválida');
  return body;
}
export const resource = path => ({list:signal=>request(path,{signal}), create:data=>request(path,{method:'POST',data}), update:(id,data)=>request(`${path}/${id}`,{method:'PUT',data}), remove:id=>request(`${path}/${id}`,{method:'DELETE'})});
export const animaisApi=resource('/animais');
export const tutoresApi=resource('/tutores');
