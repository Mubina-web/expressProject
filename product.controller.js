import Product from '../schemas/product.schemas.js';

class ProductController{
    async create(req, res){
        try {
            const newProduct = await Product.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'success',
                data: newProduct
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Interval server error'
            })
        }
    }
    async findAll(_req, res){
        try {
            const products = await Product.find();
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: products
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }
    async findOne(req, res){
        try {
            const product = await Product.findById(req.params.id);
            if(!product){
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: product
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }
    async update(req, res){
        try {
            const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new: true});
            if(!product){
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                mesage: 'success',
                data: product
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }
    async delete(req, res){
        try {
            const product = await Product.findByIdAndDelete(req.params.id);
            if(!product){
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                mesage: 'success',
                data: {}
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }
}

export default new ProductController();