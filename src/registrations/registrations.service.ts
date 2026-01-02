import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Registration } from './registration.entity';
import { Event } from '../events/event.entity';
import { User } from '../users/user.entity';

@Injectable()
export class RegistrationsService {
  constructor(
    @InjectRepository(Registration)
    private regRepo: Repository<Registration>,

    @InjectRepository(Event)
    private eventRepo: Repository<Event>,
  ) {}

  async register(user: User, eventId: number) {
    const event = await this.eventRepo.findOne({
      where: { id: eventId },
    });

    if (!event) {
      throw new BadRequestException('Event not found');
    }

    const registration = this.regRepo.create({
      user,
      event,
    });

    return this.regRepo.save(registration);
  }

  async getByEvent(eventId: number) {
    return this.regRepo.find({
      where: { event: { id: eventId } },
      relations: ['user'],
    });
  }
}
