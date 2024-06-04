import express from 'express';
import { register, login, verifyUser, generateOTP ,verifyOTP,createResetSession,updateUserPassword,resetPassword , getUserDetails, sendCode, registerFrontend} from '../controllers/authController.js';
import { Auth, localVariables } from '../middlewares/authMiddleware.js';

const router = express.Router();



//post routes
router.route('/register').post(register); // register route
router.route('/registerFrontend').post(registerFrontend); // register route
router.route('/login').post( login); // login route
router.route('/verifyUser').get(verifyUser); // verify user route
router.route('/sendCode').post(sendCode); // verify user route



//get routes
router.route('/generateOTP').get(verifyUser, localVariables, generateOTP); // generate random OTP route
router.route('/verifyOTP').get(verifyUser,  verifyOTP); // verify OTP route
router.route('/createResetSession').get( createResetSession); // create reset session route
router.route('/getUserDetails').get(Auth, getUserDetails); // get user details route


//put routes
router.route('/resetPassword').put(resetPassword); // reset password route
router.route('/updateUser').put(Auth, updateUserPassword); // update user route
export default router;
