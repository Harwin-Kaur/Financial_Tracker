    import express from 'express';
    import { auth } from '../Middlewares/authMiddleware.js';
    import { insertTransaction } from '../models/transaction/TransactionModel.js';

    const router = express.Router();


    //insert transaction
    router.post("/", auth, async(req,res, next)=>{
        try {
            const {_id} = req.userInfo;
            console.log("User ID:", _id);
            req.body.userId = _id;
            const result = await insertTransaction(req.body);
            console.log("Transaction result:", result);
            result?._id ?
            res.json({
                status: "success",
                message: "New transaction added successfully",
            }) :

            res.json({
                status: "success",
                message: "Unable to add transaction, please try again",
            })
        } catch (error) {
            console.log(error);
            res.json({
                status: "error",
                message: error.message,
            })
        }
    })

    export default router