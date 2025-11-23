import express,{Request,Response} from 'express';
import bodyParser from 'body-parser';
import { title } from 'process';
import { date } from 'zod';
import bookRoutes from './routes/book.route'

const app = express()
const port = 5000;

app.use(bodyParser.json());

app.get('/',(req,res) => {
    res.send('Hello world');
})

app.use('/api/books',bookRoutes)




app.listen(
    port,
    () => {
        console.log(`Server: https://localhost?:${port}`);
    }
)

