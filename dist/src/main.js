"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = require("helmet");
const app_module_1 = require("./app.module");
const config_service_1 = require("./config/config.service");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = app.get(config_service_1.ConfigService);
    app.use((0, helmet_1.default)({
        contentSecurityPolicy: config.isProduction,
        crossOriginEmbedderPolicy: config.isProduction,
    }));
    app.enableCors({
        origin: config.isProduction ? false : true,
        credentials: true,
    });
    const prefix = config.get('API_PREFIX');
    app.setGlobalPrefix(prefix);
    const version = config.get('API_VERSION');
    app.enableVersioning({
        type: common_1.VersioningType.URI,
        defaultVersion: version,
        prefix: 'v',
    });
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('NestJS Enterprise API')
        .setDescription('Enterprise-grade REST API')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup(`${prefix}/docs`, app, document);
    const port = config.get('PORT');
    await app.listen(port);
    console.log(`Application is running on: http://localhost:${port}/${prefix}/v1`);
    console.log(`Swagger docs: http://localhost:${port}/${prefix}/docs`);
}
bootstrap().catch((err) => {
    console.error('Bootstrap failed:', err);
    process.exit(1);
});
//# sourceMappingURL=main.js.map