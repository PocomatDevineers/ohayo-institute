import { contactService } from './contact.service.js';
import { validateContact } from './contact.validation.js';
export const createContact = async (req, res, next) => {
    try {
        const validationResult = validateContact(req.body);
        if (!validationResult.success) {
            const errors = {};
            validationResult.error.errors.forEach((err) => {
                const path = err.path.join('.');
                errors[path] = err.message;
            });
            const response = {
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
    }
    catch (error) {
        next(error);
    }
};
export const getContacts = async (_req, res, next) => {
    try {
        const result = await contactService.getAllContacts();
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
export const deleteContact = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await contactService.deleteContact(id);
        res.json(result);
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=contact.controller.js.map