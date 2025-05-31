import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('admin_logs')
export class AdminLog {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User)
    admin: User;

    @Column()
    action: string;

    @Column('jsonb')
    details: any;

    @Column({ nullable: true })
    ipAddress: string;

    @Column({ nullable: true })
    userAgent: string;

    @CreateDateColumn()
    createdAt: Date;
} 