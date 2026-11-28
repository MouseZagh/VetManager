export function mysqlAdapter(pool){
 return {driver:'mysql',async query(sql,values=[]){
  const args=[];
  const statement=sql.replace(/\$(\d+)/g,(_,n)=>{args.push(values[Number(n)-1]);return '?';});
  const [result]=await pool.execute(statement,args.length?args:values);
  return Array.isArray(result)?{rows:result,rowCount:result.length}:{rows:[],rowCount:result.affectedRows,insertId:result.insertId};
 },end:()=>pool.end()};
}
