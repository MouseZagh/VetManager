import {useEffect,useState} from 'react';
export function useResource(api) {
  const [items,setItems]=useState([]), [loading,setLoading]=useState(true), [error,setError]=useState(''), [revision,setRevision]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    setLoading(true);setError('');
    api.list(controller.signal).then(data=>{if(!controller.signal.aborted)setItems(data);}).catch(e=>{if(!controller.signal.aborted)setError(e.message);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    return ()=>controller.abort();
  },[api,revision]);
  return {items,loading,error,reload:()=>setRevision(n=>n+1)};
}
