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
import { sendEmail } from './emailService.js';
import mongoose from 'mongoose';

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
import userRouter from './routes/userRoutes.js';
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

const watchBassinCollection = () => {
    const indicateursCollection = mongoose.connection.collection('indicateurs'); // Adjust 'indicateurss' to your collection name

    const changeStream = indicateursCollection.watch();

    changeStream.on('change', (change) => {
        if (change.operationType === 'insert') {
            const newDoc = change.fullDocument;
            let text = '';
            if (newDoc.level == 'danger') {
                text += `Le niveau est dangereux \n`
            }
            if (newDoc.temperature > 40) {
                text += `Temperature est trés élevée \n`
            }
            if (newDoc.temperature < 18) {
                text += `Température est trop basse \n`
            }
            if (newDoc.pH > 7.8) {
                text += `pH est élevé \n`
            }
            if (newDoc.nitrate > 40) {
                text += `Nitrate est trés élevée \n`
            }
            if (newDoc.nitrite > 0.2) {
                text += `Nitrite est trés élevée \n`
            }
            if (newDoc.salt > 100) {
                text += `Taux de sel est trés élevée \n`
            }
            if (text != '')
                sendEmail('bt.ahmed.prod@gmail.com', 'Alerte indicéateur', text);
        }
    });

    changeStream.on('error', (error) => {
        console.error('Error in change stream:', error);
    });
};

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB');
    watchBassinCollection();
});

// DONT TOUCH
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

/********************************************* */

