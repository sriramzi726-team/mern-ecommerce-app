
// const orderModel = require('../models/orderModels');


// //Create Order - /api/v1/order
// exports.createOrder = async (req, res, next) => {

//     const cartItems = req.body;

//     const amount =Number(cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0).toFixed());

//     const status = "pending";

//    const order = await orderModel.create({cartItems, amount, status})

//     console.log(amount, "AMOUNT");


    

   
    
//     res.json(
//         {
//             success:true,
//             order
//         }
//     )
// }



const orderModel = require('../models/orderModels');

// Create Order - /api/v1/order
exports.createOrder = async (req, res) => {

    try {

        console.log(req.body);

        const { cartItems } = req.body;

        // Validation
        if (!cartItems || !Array.isArray(cartItems)) {
            return res.status(400).json({
                success: false,
                message: "cartItems must be an array"
            });
        }

        // Calculate amount
        const amount = Number(
            cartItems.reduce(
                (acc, item) =>
                    acc + item.product.price * item.qty,
                0
            ).toFixed(2)
        );

        const status = "pending";

        // Create order
        const order = await orderModel.create({
            cartItems,
            amount,
            status
        });


        // updating product stock

        cartItems.forEach(async (item) => {
            const product = await ProductModel.findById(item.product._id);
            product.stock = product.stock - item.qty;
            await product.save();
        })

        res.status(201).json({
            success: true,
            order
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};