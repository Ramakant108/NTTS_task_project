import { transport } from "./createTransport.js"


export const sendmail = async (data) => {
    await transport.sendMail({
        from: 'ramakantchaudhari06@gmail.com',
        to: data.to,
        subject: data.subject,
        text: data.message,
    })
}