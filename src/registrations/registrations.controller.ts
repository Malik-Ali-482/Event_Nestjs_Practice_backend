import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Param,
} from '@nestjs/common';
import { RegistrationsService } from './registrations.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('registrations')
export class RegistrationsController {
  constructor(
    private regService: RegistrationsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  register(@Req() req, @Body('eventId') eventId: number) {
    return this.regService.register(req.user, eventId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get('event/:id')
  getRegistrations(@Param('id') id: number) {
    return this.regService.getByEvent(+id);
  }
}
