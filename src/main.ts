import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { ConfigService } from './config/config.service';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  app.use(
    helmet({
      contentSecurityPolicy: config.isProduction,
      crossOriginEmbedderPolicy: config.isProduction,
    }),
  );

  app.enableCors({
    origin: config.isProduction ? false : true,
    credentials: true,
  });

  // Global filter and pipe are registered in AppModule

  const prefix = config.get('API_PREFIX');
  app.setGlobalPrefix(prefix);

  const version = config.get('API_VERSION');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: version,
    prefix: 'v',
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('NestJS Enterprise API')
    .setDescription('Enterprise-grade REST API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(`${prefix}/docs`, app, document);

  const port = config.get('PORT');
  await app.listen(port);

  console.log(`Application is running on: http://localhost:${port}/${prefix}/v1`);
  console.log(`Swagger docs: http://localhost:${port}/${prefix}/docs`);
}

bootstrap().catch((err) => {
  console.error('Bootstrap failed:', err);
  process.exit(1);
});
