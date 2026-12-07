    import express from 'express';
    import { auth } from '../Middlewares/authMiddleware.js';
    import { insertTransaction } from '../models/transaction/TransactionModel.js';
    import { getTransactions} from '../models/transaction/TransactionModel.js';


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

    //Return all the transaction for the specific user
    router.get("/", auth, async (req, res)=>{
        try{
           //get all transaction from database
           
           const { _id } = req.userInfo;
           console.log(req.userInfo);
           const transactions = (await getTransactions(_id)) || [];

           res.json({
                status: "success",
                message: "here are the transactions",
                transactions
            })
        }
        catch(error){
            console.log(error);
            res.json({
                status: "error",
                message: error.message,
            });
        }
    });

    export default router