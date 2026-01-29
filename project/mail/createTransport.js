import nodemailer from 'nodemailer'

export const transport = nodemailer.createTransport({
    host:'smtp.gmail.com',
    port:587,
    sequre:false,
    auth:{
        user:"ramakantchaudhari06@gmail.com",
        pass:"qpmiykwepmedusvr"
    }
});



