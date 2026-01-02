import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('events')
export class EventsController {
  constructor(private eventsService: EventsService) {}

  @Get()
  getAll() {
    return this.eventsService.getAllEvents();
  }

  @Get(':id')
  getOne(@Param('id') id: number) {
    return this.eventsService.getEventById(+id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  create(
    @Body() body,
    @Req() req,
  ) {
    return this.eventsService.createEvent(
      body.title,
      body.description,
      body.eventDate,
      req.user,
    );
  }
}
