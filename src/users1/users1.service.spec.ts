import { Test, TestingModule } from '@nestjs/testing';
import { Users1Service } from './users1.service';

describe('Users1Service', () => {
  let service: Users1Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Users1Service],
    }).compile();

    service = module.get<Users1Service>(Users1Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
