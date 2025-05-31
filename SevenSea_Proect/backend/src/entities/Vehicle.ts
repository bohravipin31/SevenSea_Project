import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('vehicles')
export class Vehicle {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    type: 'car' | 'bike';

    @Column()
    name: string;

    @Column('jsonb')
    details: {
        image: string;
        location: string;
        price: number;
        currency: string;
        engineCC?: number;
        transmission: string;
        fuelType: string;
        features: string[];
        seats?: number;
        mileageLimit: string;
        availableWithDriver?: boolean;
        selfDrive: boolean;
        minDays: number;
        securityDeposit: number;
    };

    @Column('simple-array')
    availableLocations: string[];

    @Column('simple-array')
    popularRoutes: string[];

    @Column({
        type: 'enum',
        enum: ['available', 'maintenance', 'booked'],
        default: 'available'
    })
    status: 'available' | 'maintenance' | 'booked';

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
} 