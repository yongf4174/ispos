import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: "http://172.236.131.174:5173",
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000, "0.0.0.0");

  console.log(
    `🚀 ISPOS API running on http://0.0.0.0:${process.env.PORT ?? 3000}`,
  );
}

bootstrap();