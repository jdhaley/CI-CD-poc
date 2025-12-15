import { Schema, model, Document } from 'mongoose';

// Interface for the Person document
export interface IPerson extends Document {
	name: string;
	age: number;
}

const PersonSchema = new Schema<IPerson>({
	name: { type: String, required: true },
	age: { type: Number, required: true },
});

export const Person = model<IPerson>('Person', PersonSchema);