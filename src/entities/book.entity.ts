import {BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {Author} from "./author.entity";
import {Category} from "./category.entity";

@Entity('books')
export class Book extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: "varchar", length: 256})
    title: string;

    @Column({type: "int"})
    authorId: number;

    @ManyToOne(() => Author, author => author.books, {onDelete: 'RESTRICT'})
    @JoinColumn({name: 'authorId'})
    author: Author;

    @Column({type: "int"})
    categoryId: number;

    @ManyToOne(() => Category, category => category.books, {onDelete: 'RESTRICT'})
    @JoinColumn({name: 'categoryId'})
    category: Category;
}