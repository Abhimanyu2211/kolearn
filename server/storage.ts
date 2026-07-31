import { emailService } from "./db";
import { type InsertLead, type InsertContactRequest, type InsertCallBooking } from "@shared/schema";

export interface IStorage {
  createLead(lead: InsertLead): Promise<{ id: string; success: boolean }>;
  createContactRequest(contactRequest: InsertContactRequest): Promise<{ id: string; success: boolean }>;
  createCallBooking(callBooking: InsertCallBooking): Promise<{ id: string; success: boolean }>;
}

export class EmailStorage implements IStorage {
  async createLead(insertLead: InsertLead): Promise<{ id: string; success: boolean }> {
    const result = await emailService.sendFormSubmission('consultation', {
      type: 'Consultation Request',
      ...insertLead
    });
    return { id: Date.now().toString(), success: result.success };
  }

  async createContactRequest(insertContactRequest: InsertContactRequest): Promise<{ id: string; success: boolean }> {
    const result = await emailService.sendFormSubmission('contact', {
      type: 'Contact Request',
      ...insertContactRequest
    });
    return { id: Date.now().toString(), success: result.success };
  }

  async createCallBooking(insertCallBooking: InsertCallBooking): Promise<{ id: string; success: boolean }> {
    const result = await emailService.sendFormSubmission('call-booking', {
      type: 'Call Booking Request',
      ...insertCallBooking
    });
    return { id: Date.now().toString(), success: result.success };
  }
}

export const storage = new EmailStorage();
