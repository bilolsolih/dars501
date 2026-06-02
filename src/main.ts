import {DataSource} from "typeorm";
import {Author} from "./entities/author.entity.js";
import {Category} from "./entities/category.entity.js";
import {Book} from "./entities/book.entity.js";
import express from 'express';

const AppDataSource = new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '123',
    database: 'dars501',
    synchronize: true,
    entities: [Author, Category, Book]
});

await AppDataSource.initialize();

const app = express();
app.use(express.json());

app.listen(8000, () => console.log('Server is listening at: http://localhost:8000'));