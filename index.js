import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import proveedor  from './src/models/proveedor.js';

const app = express();

app.use(express.json());
app.use(cors());

app.use("/", proveedor);

const puerto = process.env.APP_PORT || 4100
app.listen(puerto, () => {

    console.log("puerto ejecutandose en "+ puerto);

})