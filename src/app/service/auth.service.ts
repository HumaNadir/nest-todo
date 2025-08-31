import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../domain/entities/user/user.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  // ========== Validate Email/Password ==========
  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.userRepo.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  // ========== Normal Login ==========
  async login(user: User) {
    return this.generateToken(user);
  }

  // ========== Register ==========
  async register(email: string, password: string) {
    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) throw new ConflictException('User already exists');

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = this.userRepo.create({ email, password: hashedPassword });
    const savedUser = await this.userRepo.save(newUser);

    return this.generateToken(savedUser);
  }

  // ========== OAuth Login (Google / Facebook) ==========
  async validateOAuthLogin(profile: any, provider: string) {
    const { email } = profile;

    // Check if user already exists
    let user = await this.userRepo.findOne({ where: { email } });

    if (!user) {
      // Create new user if doesn't exist
      user = this.userRepo.create({
        email,
        password: '', // OAuth users won't have password
      });
      user = await this.userRepo.save(user);
    }

    return this.generateToken(user, provider);
  }

  // ========== Token Generator ==========
  private generateToken(user: User, provider: string = 'local') {
    const payload = { sub: user.id, email: user.email, provider };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }
}



