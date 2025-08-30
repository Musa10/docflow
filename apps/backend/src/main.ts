import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, LogLevel } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose'] // All levels
    // Or for production: logger: ['log', 'error', 'warn']
  });
  app.use(cookieParser());
  app.enableCors({
    origin: process.env.FRONT_END, // Your frontend URL
    credentials: true, // This is important to allow cookies to be sent
  });

  const logger = new Logger('Bootstrap');
  const port = process.env.PORT || 8080;
  await app.listen(port);
  logger.log(`Application running on port ${port}`);
}
bootstrap();