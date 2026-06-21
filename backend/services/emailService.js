const nodemailer = require('nodemailer');


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS 
    }
});


exports.sendOTP = async (email, otp) => {
    const mailOptions = {
        from: `"Ֆինանսական Համակարգ" <${process.env.EMAIL_USER}>`,
        to: email, 
        subject: 'Գրանցման հաստատման կոդ',
        html: `
            <div style="font-family: Arial, sans-serif; border: 1px solid #ddd; padding: 20px; border-radius: 10px;">
                <h2 style="color: #2c3e50;">Բարև ձեզ,</h2>
                <p>Շնորհակալություն մեր համակարգում գրանցվելու համար:</p>
                <p>Ձեր հաստատման կոդն է՝</p>
                <div style="font-size: 24px; font-weight: bold; color: #28a745; letter-spacing: 5px; margin: 20px 0;">
                    ${otp}
                </div>
                <p>Այս կոդը վավեր է 10 րոպե:</p>
                <hr style="border: 0; border-top: 1px solid #eee;" />
                <p style="font-size: 12px; color: #888;">Եթե դուք չեք փորձել գրանցվել, պարզապես անտեսեք այս նամակը:</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email ուղարկվեց ${email} հասցեին`);
        return true;
    } catch (error) {
        console.error("Email ուղարկելու սխալ:", error);
        throw error;
    }
};