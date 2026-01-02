import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { EventsModule } from './events/events.module';
import { RegistrationsModule } from './registrations/registrations.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'Ali',
      password: '123482',
      database: 'eventdb',
      autoLoadEntities: true,
      synchronize: true,
      dropSchema: true,
    }),
    UsersModule,
    EventsModule,
    RegistrationsModule,
    AuthModule,
  ],
})
export class AppModule {}
