export function createController(service,resource="animais"){return {
 async list(req,res){const q=req.query.q??'';if(typeof q!=='string')return res.status(400).json({erro:'Pesquisa inválida'});res.json(await service.list(q));},
 async get(req,res){res.json(await service.get(req.params.id));},
 async create(req,res){const a=await service.create(req.body);res.location('/api/'+resource+'/'+a.id).status(201).json(a);},
 async update(req,res){res.json(await service.update(req.params.id,req.body));},
 async remove(req,res){await service.remove(req.params.id);res.status(204).end();}
};}
