import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Public } from './common/decorators/public.decorator';

@ApiTags('app')
@Controller({ version: '1' })
export class AppController {
  @Public()
  @Get()
  @ApiOperation({ summary: 'Root endpoint' })
  getHello() {
    return {
      message: 'NestJS Enterprise API',
      version: '1',
      docs: '/api/docs',
    };
  }
}
