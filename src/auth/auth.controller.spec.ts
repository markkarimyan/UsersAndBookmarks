/// <reference types="jest" />

import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: {
    signup: jest.Mock;
    signin: jest.Mock;
  };

  beforeEach(async () => {
    authService = {
      signup: jest.fn(),
      signin: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: authService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call signup service', async () => {
    const dto = {
      email: 'test@example.com',
      password: 'password123',
    };

    const result = {
      access_token: 'test-token',
    };

    authService.signup.mockResolvedValue(result);

    await expect(controller.signup(dto)).resolves.toEqual(result);
    expect(authService.signup).toHaveBeenCalledWith(dto);
  });

  it('should call signin service', async () => {
    const dto = {
      email: 'test@example.com',
      password: 'password123',
    };

    const result = {
      access_token: 'test-token',
    };

    authService.signin.mockResolvedValue(result);

    await expect(controller.signin(dto)).resolves.toEqual(result);
    expect(authService.signin).toHaveBeenCalledWith(dto);
  });
});
