import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
   app.useGlobalPipes(new ValidationPipe({
    whitelist: true,        // removes extra fields (like id, email)
    forbidNonWhitelisted: true, // throws error when extra fields sent
    transform: true,        // converts string → number
   }))
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
