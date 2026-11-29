import mongoose from 'mongoose';
import { env, isProduction } from './env.js';
let isConnected = false;
export const connectDB = async () => {
    if (isConnected) {
        console.log('[MongoDB] Already connected');
        return;
    }
    try {
        const conn = await mongoose.connect(env.mongoUri, {
            serverSelectionTimeoutMS: 5000,
            maxPoolSize: 10,
        });
        isConnected = true;
        console.log(`[MongoDB Connected]: ${conn.connection.host}`);
        console.log(`[MongoDB Database]: ${conn.connection.name}`);
    }
    catch (error) {
        isConnected = false;
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error(`[MongoDB Error]: ${message}`);
        if (isProduction) {
            process.exit(1);
        }
    }
};
export const disconnectDB = async () => {
    if (isConnected) {
        await mongoose.disconnect();
        isConnected = false;
        console.log('[MongoDB] Disconnected');
    }
};
export const isDbConnected = () => isConnected;
// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n[Server] SIGINT received. Closing MongoDB connection...');
    await disconnectDB();
    process.exit(0);
});
process.on('SIGTERM', async () => {
    console.log('\n[Server] SIGTERM received. Closing MongoDB connection...');
    await disconnectDB();
    process.exit(0);
});
//# sourceMappingURL=database.js.map