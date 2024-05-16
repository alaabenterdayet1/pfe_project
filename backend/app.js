import dotenv from 'dotenv';
dotenv.config();

/************************************ */
// DONT TOUCH
import express from 'express';
import dbConnection from './config/db.conn.js';
import bodyParser from 'body-parser';
import cors from 'cors';
import morgan from 'morgan';
import { errorHandlerMiddleware } from './middlewares/errorHandlerMiddleware.js'; 
import passport from 'passport';
import './config/passport.js';

const app = express();

// EXPRESS MIDDLEWARES
app.use(express.json());
app.use(bodyParser.json());
app.use(cors());
app.use(morgan('dev'));
app.use(errorHandlerMiddleware);
app.disable('x-powered-by');     // disable the x-powered-by header

/******************************************** */

// IMPORT ROUTES
import  userRouter from './routes/userRoutes.js';
import authRouter from './routes/authRoutes.js';
import googleAuthRouter from './routes/googleAuthRoutes.js';
import indicateurRouter from './routes/indicateurRoutes.js';
import bassinRouter from './routes/bassinRoutes.js';
import notificationRouter from './routes/notficationsRoutes.js';

// ROUTES
app.use("/users", userRouter);
app.use("/auth", authRouter);
app.use("/authgoogle", googleAuthRouter);
app.use("/indicateurs", indicateurRouter);
app.use("/bassins", bassinRouter);
app.use("/notifications", notificationRouter);

/******************************************** */


// DONT TOUCH
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

/********************************************* */

