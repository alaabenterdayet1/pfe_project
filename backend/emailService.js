import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "bt.ahmed.prod@gmail.com",
        pass: "tqrxlsywqlflkwrz"
    }
});

export const sendEmail = (to, subject, text) => {
    const mailOptions = {
        from: 'bt.ahmed.prod@gmail.com',
        to: to,
        subject: subject,
        text: text
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('Error sending email:', error);
        } else {
            console.log('Email sent:', info.response);
        }
    });
};