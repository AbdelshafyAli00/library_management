import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ClassSerializerInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { SwaggerModule,DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true ,
    forbidNonWhitelisted:true ,
    transform:true
  }))
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)))

  const config = new DocumentBuilder() 
              .setTitle('Library Management API')
              .setDescription('API for managing books, categories, users, and borrowings') 
              .setVersion('1.0')
              .addBearerAuth().build()

  const document = SwaggerModule.createDocument(app,config)
   SwaggerModule.setup('api' ,app,document)

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
