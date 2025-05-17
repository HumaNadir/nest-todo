import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-facebook';
import { AuthService } from '../../service/auth.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class FacebookStrategy extends PassportStrategy(Strategy, 'facebook') {
  constructor(private authService: AuthService) {
   super({
  clientID: process.env.FACEBOOK_APP_ID || '',
  clientSecret: process.env.FACEBOOK_APP_SECRET || '',
  callbackURL: 'https://humora19-65592.firebaseapp.com/__/auth/handler',
  scope: 'email',
  profileFields: ['id', 'emails', 'name'],
  passReqToCallback: false,
});
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: Profile,
    done: (err: any, user?: any) => void,
  ) {
    const user = await this.authService.validateOAuthLogin(profile, 'facebook');
    done(null, user);
  }
}
