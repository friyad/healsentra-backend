import * as dotenv from 'dotenv';
dotenv.config();

export enum Environment {
  Production = 'production',
  Development = 'development',
}

export const keys = {
  jwtSecret: process.env.JWT_SECRET,
  mongoURIListings: process.env.MONGO_URI,
  environment: (process.env.APP_ENV as Environment) || Environment.Production,
};
