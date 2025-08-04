import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PatientDocument = HydratedDocument<Patient>;

type Gender = 'male' | 'female' | 'other';
type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
type PatientStatus = 'admitted' | 'discharged' | 'outpatient' | 'emergency';

@Schema({ _id: false })
export class ContactInfo {
  @Prop({ required: true })
  phone: string;

  @Prop()
  email?: string;

  @Prop({ required: true })
  address: string;

  @Prop({ required: true })
  city: string;

  @Prop()
  state?: string;

  @Prop()
  zipCode?: string;
}

const ContactInfoSchema = SchemaFactory.createForClass(ContactInfo);

@Schema({ _id: false })
export class MedicalRecord {
  @Prop({ required: true })
  recordId: string;

  @Prop({ required: true })
  date: string; // ISO date string

  @Prop({ required: true })
  diagnosis: string;

  @Prop({ required: true })
  treatment: string;

  @Prop({ required: true })
  prescribedBy: string; // Doctor's ID or name

  @Prop()
  notes?: string;
}

const MedicalRecordSchema = SchemaFactory.createForClass(MedicalRecord);

@Schema({ timestamps: true })
export class Patient {
  @Prop({ required: true })
  firstName: string;

  @Prop({ required: true })
  lastName: string;

  @Prop({ required: true, enum: ['male', 'female', 'other'] })
  gender: Gender;

  @Prop({ required: true })
  dateOfBirth: string; // ISO date string

  @Prop({ required: true })
  age: number;

  @Prop({ enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] })
  bloodGroup?: BloodGroup;

  @Prop({ type: ContactInfoSchema, required: true })
  contact: ContactInfo;

  @Prop({
    required: true,
    enum: ['admitted', 'discharged', 'outpatient', 'emergency'],
  })
  status: PatientStatus;

  @Prop()
  admissionDate?: string; // ISO date if admitted

  @Prop()
  dischargeDate?: string; // ISO date if discharged

  @Prop()
  assignedDoctorId?: string;

  @Prop({ type: [MedicalRecordSchema], default: [] })
  medicalRecords: MedicalRecord[];

  @Prop({ required: true })
  treatment: string;

  @Prop({ required: true })
  createdAt: string; // ISO date

  @Prop({ required: true })
  updatedAt: string; // ISO date
}

export const PatientSchema = SchemaFactory.createForClass(Patient);

PatientSchema.index({
  firstName: 'text',
  lastName: 'text',
});
