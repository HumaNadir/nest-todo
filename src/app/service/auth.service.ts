import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../domain/entities/user/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async validateOAuthLogin(profile: any, provider: 'google' | 'facebook') {
    const email = profile.emails?.[0]?.value;
    let user = await this.userRepo.findOne({ where: { email } });

    if (!user) {
      user = this.userRepo.create({
        email,
        password: '',         
      });
      user = await this.userRepo.save(user);
    }
   
    return { id: user.id, email: user.email };
  }
}
