import { Router } from 'express';
import controller from '../controllers/product.controller.js'
const router = Router();

router 
     .post('/', controller.create)
     .get('/', controller.findAll)
     .get('/:id', controller.findOne)
     .put('/:id', controller.update)
     .delete('/:id', controller.delete)
    


export default router;