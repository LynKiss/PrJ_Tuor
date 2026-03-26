
import dotenv from 'dotenv';
import express, { Express, Request, Response } from "express";

import clientRoutes from './routes/client/index.route';


const app: Express = express();
const port: number = 3000;

dotenv.config();




app.set("views", `${__dirname}/views`);
app.set("view engine", "pug");

app.use(express.static(`${__dirname}/public`));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
clientRoutes(app);
app.get("/", (req: Request, res: Response) => {
  res.send("Trang chủ");
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
