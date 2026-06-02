import {BaseEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn} from "typeorm";
import {Book} from "./book.entity.js";


@Entity('authors')
export class Author extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar', length: 32})
    firstName: string;

    @Column({type: 'varchar', length: 32})
    lastName: string;

    @Column({type: 'varchar', length: 32, nullable: true})
    middleName?: string;

    @OneToMany(() => Book, book => book.author)
    books: Book[];
}