export async function request(path, method='GET', data){
 const response=await fetch('/api'+path,{method,...(data===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})});
 if(response.status===204)return;
 const result=await response.json();
 if(!response.ok)throw new Error(result.erro||'Erro na API');
 return result;
}
