import { Injectable } from '@nestjs/common';
import { HealthIndicatorResult, HealthIndicatorFunction, PrismaHealthIndicator } from '@nestjs/terminus';

@Injectable()
export class HealthService {
  constructor(private readonly prismaHealthIndicator: PrismaHealthIndicator) {}

  check(): HealthIndicatorFunction {
    return async (): Promise<HealthIndicatorResult> => this.prismaHealthIndicator.pingCheck('database');
  }
}
