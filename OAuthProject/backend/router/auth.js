import express from 'express';
import { OAuth2client } from '../utils/config.js';
import { google } from 'googleapis';

const router=express.Router();


router.get('/google',async(req,res)=>{

    const url=OAuth2client.generateAuthUrl({
        access_type:'offline',
        prompt:'consent',
        scope:[
            "email","profile","https://www.googleapis.com/auth/gmail.send"
        ]
    })

    res.redirect(url);
})

router.get('/google/callback',async(req,res)=>{
    const {code}=req.query;

    const { tokens }= await OAuth2client.getToken(code);

    OAuth2client.setCredentials(tokens)

    const oauth=google.oauth2({
        version:'v2',
        auth:OAuth2client
    })

    const gmail=google.gmail({version:'v1',auth:OAuth2client});
    const htmlBody = `
  <h2>Hello Ramakant 👋</h2>
  <p>This email was sent using <b>Gmail API</b>.</p>
  <p style="color: green;">HTML works perfectly 🎉</p>
`;

const message = [
  `From: ${data.email}`,
  `To: ramakant.chaudhari@nimapinfotech.com`,
  `Subject: HTML Email Test`,
  `MIME-Version: 1.0`,
  `Content-Type: text/html; charset="UTF-8"`,
  ``,
  htmlBody
].join("\n");

const encodedMessage = Buffer
  .from(message)
  .toString("base64")
  .replace(/\+/g, "-")
  .replace(/\//g, "_")
  .replace(/=+$/, "");

    await gmail.users.messages.send({
        userId:'me',
        requestBody:{
            raw:encodedMessage
        }
    }) 

    const {data} =await oauth.userinfo.get()

    res.json({
        data,
        tokens
    })
})

export default router;