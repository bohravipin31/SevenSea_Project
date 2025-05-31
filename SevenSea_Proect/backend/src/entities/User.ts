import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Payment } from './Payment';
import { Booking } from './Booking';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column({ nullable: true })
    password: string;

    @Column({ nullable: true })
    profileImage: string;

    @Column({ default: false })
    isVerified: boolean;

    @Column({ default: false })
    isAdmin: boolean;

    @Column({
        type: 'enum',
        enum: ['active', 'suspended', 'banned'],
        default: 'active'
    })
    status: 'active' | 'suspended' | 'banned';

    @Column({ nullable: true })
    adminId: string;

    @Column({ nullable: true })
    lastLogin: Date;

    @Column({ nullable: true })
    phone: string;

    @Column({ nullable: true })
    address: string;

    @Column({ nullable: true })
    googleId: string;
    
    @Column({ 
        nullable: true,
        type: 'enum',
        enum: ['google'],
    })
    socialProvider: 'google';

    @Column({ nullable: true })
    resetPasswordToken: string;

    @Column({ nullable: true })
    resetPasswordExpires: Date;

    // Location tracking fields
    @Column({ type: 'float', nullable: true })
    latitude: number;

    @Column({ type: 'float', nullable: true })
    longitude: number;

    @Column({ nullable: true })
    lastLocationUpdate: Date;

    @Column({ default: false })
    isOnline: boolean;

    @Column({ default: true })
    locationTrackingEnabled: boolean;

    @OneToMany(() => Payment, payment => payment.user)
    payments: Payment[];

    @OneToMany(() => Booking, booking => booking.user)
    bookings: Booking[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
} 