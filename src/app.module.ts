import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { BooksModule } from './books/books.module';
import { BorrowingsModule } from './borrowings/borrowings.module';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}) ,
    TypeOrmModule.forRootAsync({
      imports:[ConfigModule] ,
      inject:[ConfigService] ,
      useFactory:(configService:ConfigService)=>({
        type:'postgres' ,
        host:configService.get("DB_HOST") ,
        port:configService.get("DB_PORT") ,
        username:configService.get("DB_USERNAME"),
        password:configService.get("DB_PASSWORD") ,
        database:configService.get("DB_DATABASE") ,
        autoLoadEntities:true ,
        synchronize:true
      })
    }),
    UsersModule,
    AuthModule,
    CategoriesModule,
    BooksModule,
    BorrowingsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
