import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  private readonly logger = new Logger(JwtAuthGuard.name);

  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (err) {
      this.logger.error(`JWT Error: ${err.message}`);
      throw err;
    }

    if (info) {
      this.logger.warn(`JWT Info: ${JSON.stringify(info)}`);
      if (info.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Token has expired');
      }
      if (info.name === 'JsonWebTokenError') {
        this.logger.error(
          `JWT Secret used: ${process.env.JWT_SECRET || 'your-secret-key'}`
        );
        throw new UnauthorizedException('Invalid token signature');
      }
      if (info.name === 'NotBeforeError') {
        throw new UnauthorizedException('Token not active yet');
      }
    }

    if (!user) {
      this.logger.warn(
        `No user found. Auth header: ${authHeader ? 'Present' : 'Missing'}`
      );
      throw new UnauthorizedException('Invalid or expired token');
    }

    return user;
  }
}
