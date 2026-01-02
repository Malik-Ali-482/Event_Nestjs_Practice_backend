import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './event.entity';
import { User } from '../users/user.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private eventRepo: Repository<Event>,
  ) {}

  async createEvent(
    title: string,
    description: string,
    eventDate: Date,
    user: User,
  ) {
    const event = this.eventRepo.create({
      title,
      description,
      eventDate,
      createdBy: user,
    });

    return this.eventRepo.save(event);
  }

  async getAllEvents() {
    return this.eventRepo.find({ relations: ['createdBy'] });
  }

  async getEventById(id: number) {
    const event = await this.eventRepo.findOne({
      where: { id },
      relations: ['createdBy'],
    });

    if (!event) throw new NotFoundException('Event not found');
    return event;
  }
}
