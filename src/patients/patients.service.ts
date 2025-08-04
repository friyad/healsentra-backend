import { Injectable } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { Patient } from 'src/schemas/patient.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class PatientsService {
  constructor(
    @InjectModel(Patient.name) private patientModel: Model<Patient>,
  ) {}

  create(createPatientDto: CreatePatientDto) {
    return 'This action adds a new patient';
  }

  async findAll(page: number = 1, limit: number = 10, search: string) {
    const isTextHas = search && search.trim().length > 0;
    const textQuery = isTextHas ? { $text: { $search: search } } : {};

    const totalPatients = await this.patientModel
      .countDocuments(textQuery)
      .exec();

    // If limit is not positive, default to 10
    const validLimit = limit > 0 ? limit : 10;

    const totalPages = Math.ceil(totalPatients / validLimit);

    // If page is out of bounds, default to the first page
    const validPage = page > 0 && page <= totalPages ? page : 1;

    const patients = await this.patientModel
      .find(textQuery, undefined, {
        limit: validLimit,
        skip: (validPage - 1) * validLimit,
      })
      .exec();

    return { patients, totalPages };
  }

  async findOne(id: string) {
    return this.patientModel
      .findById(id)
      .exec()
      .then((patient) => {
        if (!patient) {
          throw new Error(`Patient with ID ${id} not found`);
        }
        return patient;
      });
  }

  async update(id: string, updatePatientDto: UpdatePatientDto) {
    return this.patientModel
      .findByIdAndUpdate(id, updatePatientDto, {
        new: true,
        runValidators: true,
      })
      .exec()
      .then((updatedPatient) => {
        if (!updatedPatient) {
          throw new Error(`Patient with ID ${id} not found`);
        }
        return updatedPatient;
      });
  }

  remove(id: string) {
    return this.patientModel.findByIdAndDelete(id);
  }
}
