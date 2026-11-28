import {Router} from 'express';
import {createController} from '../controllers/animalController.mjs';
export function animalRoutes(service,resource="animais"){const router=Router();const c=createController(service,resource);router.route('/').get(c.list).post(c.create).all((req,res)=>res.set('Allow','GET, HEAD, POST').status(405).json({erro:'Método não permitido'}));router.route('/:id').get(c.get).put(c.update).delete(c.remove).all((req,res)=>res.set('Allow','GET, HEAD, PUT, DELETE').status(405).json({erro:'Método não permitido'}));return router;}
