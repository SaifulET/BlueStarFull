
import nodemailer from "nodemailer";

const SendEmail=async(Email,EmailSubject,EmailText)=>{
    let transporter=nodemailer.createTransport({
        host:process.env.EMAIL_HOST,
        port:Number(process.env.EMAIL_PORT),
         secure: false,
        
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
        },
        
        
    })
    let mailOptions={
        from:Email,
        to:process.env.EMAIL_HOST,
        subject:EmailSubject,
        text:EmailText,
    }
    
    return await transporter.sendMail(mailOptions);
}
export default SendEmail;