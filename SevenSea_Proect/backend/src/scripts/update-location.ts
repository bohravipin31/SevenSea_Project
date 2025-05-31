import { AppDataSource } from '../config/database';
import { User } from '../entities/User';

async function updateUserLocation() {
  try {
    // Initialize the database connection
    await AppDataSource.initialize();
    console.log('✅ Database connected successfully');
    
    // Get the user repository
    const userRepository = AppDataSource.getRepository(User);
    
    // Find the user
    const user = await userRepository.findOne({ where: { id: 5 } });
    
    if (!user) {
      console.error('❌ User with ID 5 not found');
      return;
    }
    
    // Update the location
    user.latitude = 31.3260;
    user.longitude = 75.5762;
    user.lastLocationUpdate = new Date();
    user.isOnline = true;
    
    // Save the changes
    await userRepository.save(user);
    
    console.log('✅ User location updated successfully:', {
      id: user.id,
      name: user.name,
      latitude: user.latitude,
      longitude: user.longitude,
      lastLocationUpdate: user.lastLocationUpdate
    });
  } catch (error) {
    console.error('❌ Error updating user location:', error);
  } finally {
    // Close the connection
    await AppDataSource.destroy();
  }
}

// Run the function
updateUserLocation(); 