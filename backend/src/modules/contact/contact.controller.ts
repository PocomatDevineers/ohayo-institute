import { Request, Response } from 'express';
import { contactService } from './contact.service.js';
import { validateContact } from './contact.validation.js';
import { ContactResponse, ContactQueryParams } from './contact.types.js';
import { ApiError } from '../../middleware/error.middleware.js';
import { asyncHandler } from '../../shared/BaseController.js';


export const createContact = asyncHandler(async (req: Request, res: Response) => {
  const { name, service, ...rest } = req.body;

  // Split full name
  const nameParts = typeof name === 'string'
    ? name.trim().split(/\s+/).filter(Boolean)
    : [];

  const parsedFirstName = nameParts[0] || '';
  const parsedLastName = nameParts.slice(1).join(' ') || 'N/A';

  // Transform frontend payload into backend format
  const payload = {
    ...rest,
    firstName: parsedFirstName,
    lastName: parsedLastName,
    topic: service,
  };

  // Validate
  const validationResult = validateContact(payload);

  if (!validationResult.success) {
    console.log('Validation errors:', validationResult.error.flatten());

    const errors: Record<string, string> = {};

    validationResult.error.errors.forEach((err) => {
      const path = err.path.join('.');
      errors[path] = err.message;
    });

    // Build a user-friendly message from the field errors
    let message = 'Validation failed. Please check your input.';
    if (errors.firstName) {
      message = errors.firstName;
    } else if (errors.lastName) {
      message = errors.lastName;
    } else if (errors.email) {
      message = errors.email;
    } else if (errors.topic) {
      message = errors.topic;
    } else if (errors.message) {
      message = errors.message;
    }

    const response: ContactResponse = {
      success: false,
      message,
      errors,
    };

    res.status(400).json(response);
    return;
  }

  // Extract validated data
  const {
    firstName,
    lastName,
    email,
    phone,
    topic,
    message,
  } = validationResult.data;

  // Submit contact
  const result = await contactService.submitContact({
    firstName,
    lastName,
    email,
    phone: phone || '',
    topic,
    message,
  });

  res.status(result.success ? 201 : 400).json(result);
});







export const getContacts = asyncHandler(async (req: Request, res: Response) => {
  const params: ContactQueryParams = {
    page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
    limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
    search: req.query.search as string,
    sortBy: req.query.sortBy as string,
    sortOrder: req.query.sortOrder as 'asc' | 'desc',
  };

  // Validation
  if (params.page && (params.page < 1 || !Number.isInteger(params.page))) {
    throw ApiError.badRequest('Page must be a positive integer');
  }
  if (params.limit && (params.limit < 1 || params.limit > 100 || !Number.isInteger(params.limit))) {
    throw ApiError.badRequest('Limit must be between 1 and 100');
  }
  if (params.sortOrder && !['asc', 'desc'].includes(params.sortOrder)) {
    throw ApiError.badRequest('Sort order must be asc or desc');
  }

  const result = await contactService.getAllContacts(params);
  res.json(result);
});

export const deleteContact = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await contactService.deleteContact(id as string);
  res.json(result);
});