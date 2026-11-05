const nodemailer = require("nodemailer")


const transporter =
nodemailer.createTransport({
service: "gmail",
auth: {
    user: "missmadinabonuu@gmail.com",
    pass: process.env.APP_PASSWORD
}
})

const sendMail = async (to, subject, text) => {
  await transporter.sendMail({
    from: "missmadinabonuu@gmail.com",
    to,
    subject,
    text
  })
}

module.exports = sendMail 



