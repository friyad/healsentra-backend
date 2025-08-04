import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PatientsModule } from './patients/patients.module';
import { MongooseModule } from '@nestjs/mongoose';
import { keys } from './configs/keys';

@Module({
  imports: [PatientsModule, MongooseModule.forRoot(keys.mongoURIListings!)],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
