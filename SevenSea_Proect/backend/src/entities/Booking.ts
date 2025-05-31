import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { Payment } from './Payment';
import { User } from './User';

@Entity('bookings')
export class Booking {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, user => user.bookings)
    user: User;

    @Column()
    type: string; // 'flight', 'hotel', 'tour'

    @Column('jsonb')
    details: object; // Booking specific details

    @Column('decimal', { precision: 10, scale: 2 })
    amount: number;

    @Column()
    currency: string;

    @Column()
    status: string; // 'pending', 'confirmed', 'cancelled', 'completed'

    @Column({ nullable: true })
    reference: string; // External booking reference

    @OneToOne(() => Payment, payment => payment.booking, { nullable: true })
    @JoinColumn()
    payment: Payment;

    @OneToOne('Review', 'booking')
    review: any;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
} 