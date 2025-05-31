import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { User } from './User';
import { Booking } from './Booking';

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, user => user.payments)
    user: User;

    @OneToOne(() => Booking, booking => booking.payment)
    @JoinColumn()
    booking: Booking;

    @Column('decimal', { precision: 10, scale: 2 })
    amount: number;

    @Column()
    currency: string;

    @Column()
    status: string; // 'pending', 'completed', 'failed', 'refunded', 'expired'

    @Column()
    paymentMethod: string; // 'credit_card', 'upi', 'paypal'

    @Column({ nullable: true })
    transactionId: string;

    @Column({ nullable: true })
    sessionId: string;

    @Column({ nullable: true })
    flightId: string;

    @Column('jsonb', { nullable: true })
    metadata: any; // Additional payment details

    @Column({ nullable: true })
    expiresAt: Date;  // Session expiry timestamp

    @Column({ nullable: true })
    lastProcessedAt: Date;  // Last payment processing attempt

    @Column({ nullable: true })
    errorMessage: string;  // Store any error messages

    @Column('jsonb', { nullable: true })
    paymentIntentStatus: {
        status: string;
        lastUpdated: Date;
        attempts: number;
        logs: Array<{
            timestamp: Date;
            status: string;
            message: string;
        }>;
    };

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
} 