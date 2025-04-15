import { DepartmentController } from '../src/modules/v1/department/department.controller';
import { DepartmentService } from '../src/modules/v1/department/department.service';
import { HttpResponse } from '../src/common//HttpResponse';
import { Request, Response } from 'express';
import { CreateDepartmentDto } from '../src/modules/v1/department/dtos/create.dto';

// Mock the DepartmentService
// Mock the DepartmentService and Yup validation schema
jest.mock('../src/modules/v1/department/department.service');
jest.mock('../src/modules/v1/department/validators/create.validators.ts', () => ({
  createDepartmentSchema: {
    validate: jest.fn().mockResolvedValue(true)  // Bypass validation logic
  }
}));
jest.mock('../src/modules/v1/department/department.service');

jest.mock('../src/modules/v1/department/department.entity', () => ({
  DepartmentEntity: jest.fn()
}));

global.getRepository = jest.fn().mockReturnValue({
  findOne: jest.fn().mockResolvedValue(null)  // Mock repository query
});

describe('DepartmentController - createDepartment', () => {
  let controller: DepartmentController;
  let service: DepartmentService;
  let httpResponse: HttpResponse;

  beforeEach(() => {
    service = new DepartmentService();
    (service.createDepartment as jest.Mock) = jest.fn(); // Mock service method

    httpResponse = new HttpResponse({ name: 'Department' });
    controller = new DepartmentController();

    // Inject mocked services into the controller
    controller['departmentService'] = service;
    controller['httpResponse'] = httpResponse;
  });

  it('should create a new department successfully', async () => {
    const mockDepartmentDto = new CreateDepartmentDto();
    mockDepartmentDto.depName = 'Test Department';
  
    const mockCreatedDepartment = { depName: 'Test Department'};
  
    // Mock the service call to return a new department
    (service.createDepartment as jest.Mock).mockResolvedValue(mockCreatedDepartment);
  
    // Mock the request and response objects
    const req = { body: mockDepartmentDto } as Request;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as unknown as Response;
  
    await controller.createDepartment(req, res);
  
    // Ensure the service's createDepartment method was called with correct arguments
    expect(service.createDepartment).toHaveBeenCalledWith(mockDepartmentDto);
  
    // Ensure the response was a 200 with the expected created department object
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      data: mockCreatedDepartment,
    }));
  });

});