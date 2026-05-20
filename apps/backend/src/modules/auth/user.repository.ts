import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findById(id: string) {
    return this.prisma.user.findUnique({ where: { id }, include: { farm: true } });
  }

  create(data: {
    email?: string;
    passwordHash?: string;
    displayName: string;
    isGuest?: boolean;
    googleId?: string;
  }) {
    return this.prisma.user.create({ data });
  }

  updateLastLogin(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: { lastLoginAt: new Date() },
    });
  }

  createSession(userId: string, refreshToken: string, expiresAt: Date) {
    return this.prisma.session.create({
      data: { userId, refreshToken, expiresAt },
    });
  }

  findSession(refreshToken: string) {
    return this.prisma.session.findUnique({
      where: { refreshToken },
      include: { user: true },
    });
  }

  deleteSession(refreshToken: string) {
    return this.prisma.session.delete({ where: { refreshToken } });
  }

  deleteSessionsByUser(userId: string) {
    return this.prisma.session.deleteMany({ where: { userId } });
  }
}
