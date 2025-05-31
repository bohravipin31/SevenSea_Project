import { Request, Response, NextFunction } from 'express';
import { User } from '../entities/User';
import { LocationService } from '../services/location.service';

/**
 * Middleware that automatically updates user location if available in request
 * 
 * It checks for location data in:
 * 1. Request headers (X-Latitude, X-Longitude)
 * 2. Request body (latitude, longitude)
 * 3. Query parameters (latitude, longitude)
 */
export const locationTrackingMiddleware = async (
    req: Request, 
    res: Response, 
    next: NextFunction
) => {
    try {
        // Only process if user is authenticated and has locationTrackingEnabled
        const user = req.user as User | undefined;
        if (!user || !user.locationTrackingEnabled) {
            return next();
        }

        // Get latitude and longitude from various possible sources
        const latitude = 
            req.headers['x-latitude'] || 
            (req.body?.latitude as string | undefined) || 
            (req.query?.latitude as string | undefined);
            
        const longitude = 
            req.headers['x-longitude'] || 
            (req.body?.longitude as string | undefined) || 
            (req.query?.longitude as string | undefined);

        // Only update if we have valid coordinates
        if (latitude && longitude) {
            const lat = parseFloat(latitude as string);
            const lng = parseFloat(longitude as string);
            
            // Validate coordinates
            if (!isNaN(lat) && !isNaN(lng) && 
                lat >= -90 && lat <= 90 && 
                lng >= -180 && lng <= 180) {
                
                // Update location in background without awaiting
                // to avoid slowing down the API response
                LocationService.updateLocation(
                    user.id,
                    lat,
                    lng,
                    req.ip
                ).catch(err => {
                    console.error('Background location update failed:', err);
                });
            }
        }

        next();
    } catch (error) {
        // Don't block the request if location tracking fails
        console.error('Location tracking middleware error:', error);
        next();
    }
}; 