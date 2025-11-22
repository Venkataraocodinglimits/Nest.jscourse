import { Test, TestingModule } from '@nestjs/testing';
import { Users1Controller } from './users1.controller';

describe('Users1Controller', () => {
  let controller: Users1Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Users1Controller],
    }).compile();

    controller = module.get<Users1Controller>(Users1Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
