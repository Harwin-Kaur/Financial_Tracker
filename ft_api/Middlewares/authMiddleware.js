import { getUserByEmail } from "../models/user/UserModel.js";
import { verifyJWT } from "../utils/jwt.js";


export const auth = async(req, res, next) =>{
    try {

       const {authorization} = req.headers;
// 
       const result = verifyJWT(authorization);

        // - validate if token is validate
        if(result?.email){ //if object returning email then it will identify the user
           const user = await getUserByEmail(result.email);
            if(user?._id){   //    if that existed user has id
                //  user is authorized

                //store user info in the request headers
                user.password = undefined;
                req.userInfo = user;
               return next();  //execure the code in userRouter.js
            }   
        }


       console.log(result);

       const isAuth = false;
       
       //2. create auth middleware

      //- get user email from the token

      //-get user by email

       isAuth?next() : res.status(403).json({
        error: "Unauthorized",
       });
        
    } catch (error) {
        res.status(500).json({
         error: error.message,
       })
    }
}