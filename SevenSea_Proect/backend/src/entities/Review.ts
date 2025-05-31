import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToOne } from 'typeorm';

@Entity('reviews')
export class Review {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne('User', 'reviews')
    user: any;

    @OneToOne('Booking', 'review')
    booking: any;

    @Column()
    rating: number;

    @Column('text')
    comment: string;

    @Column('jsonb', { nullable: true })
    metadata: any; // Additional review data

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
} 