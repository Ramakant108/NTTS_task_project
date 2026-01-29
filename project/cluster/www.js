import dotenv from 'dotenv';
import app from '../server.js';
import http from 'http';
import clusters from './clusters.js';

dotenv.config()
const port=process.env.PORT||5000

app.set('port',port);
const servers=http.createServer(app);

const server=()=>{
    servers.listen(port,()=>{
        console.log(`server running on ${port}`)
    })
}

 
// if(process.env.IS_CLUSTER){
//     clusters(server);
// }else{
    server()
// } 


