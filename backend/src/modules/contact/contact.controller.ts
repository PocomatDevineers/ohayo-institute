import { Request, Response, NextFunction } from 'express';
import { contactService } from './contact.service.js';
import { validateContact } from './contact.validation.js';
import { ContactResponse, ContactListResponse } from './contact.types.js';
import { ApiError } from '../../middleware/error.middleware.js';

export const createContact = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const validationResult = validateContact(req.body);

    if (!validationResult.success) {
      const errors: Record<string, string> = {};
      validationResult.error.errors.forEach((err) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });

      const response: ContactResponse = {
        success: false,
        message: 'Validation failed. Please check your input.',
        errors,
      };

      res.status(400).json(response);
      return;
    }

    const { firstName, lastName, email, phone, topic, message } = validationResult.data;

    const result = await contactService.submitContact({
      firstName,
      lastName,
      email,
      phone: phone || '',
      topic,
      message,
    });

    const statusCode = result.success ? 201 : 400;
    res.status(statusCode).json(result);
  } catch (error) {
    next(error);
  }
};

export const getContacts = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await contactService.getAllContacts();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteContact = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const result = await contactService.deleteContact(id as string);
    res.json(result);
  } catch (error) {
    next(error);
  }
};