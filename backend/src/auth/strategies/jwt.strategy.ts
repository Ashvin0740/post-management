import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserService } from '../../user/user.service';

const jwtSecret = process.env.JWT_SECRET || 'your-secret-key';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor(private userService: UserService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
    this.logger.log(
      `JWT Strategy initialized. Secret configured: ${jwtSecret ? 'Yes' : 'No'}`
    );
  }

  async validate(payload: any) {
    if (!payload || !payload.sub) {
      console.log(
        process.env.JWT_SECRET,
        'Invalid JWT payload: missing sub field'
      );
      this.logger.warn('Invalid JWT payload: missing sub field');
      throw new UnauthorizedException('Invalid token');
    }

    try {
      const user = await this.userService.findOne(payload.sub);
      if (!user) {
        this.logger.warn(`User not found for ID: ${payload.sub}`);
        throw new UnauthorizedException('User not found');
      }
      return user;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      this.logger.error(`Error validating user: ${error.message}`);
      throw new UnauthorizedException('Authentication failed');
    }
  }
}
