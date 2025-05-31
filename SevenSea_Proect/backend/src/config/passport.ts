import passport from 'passport';
import { AppDataSource } from './database';
import { User } from '../entities/User';

export const configurePassport = () => {
    // Serialize user for the session
    passport.serializeUser((user: any, done) => {
        done(null, user.id);
    });

    // Deserialize user from the session
    passport.deserializeUser(async (id: number, done) => {
        try {
            const userRepository = AppDataSource.getRepository(User);
            const user = await userRepository.findOne({ where: { id } });
            done(null, user);
        } catch (error) {
            done(error);
        }
    });
}; 