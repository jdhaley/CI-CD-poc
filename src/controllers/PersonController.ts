import { Request, Response } from 'express';
import { Person, IPerson } from '../models/Person';

export const getAllPeople = async (req: Request, res: Response): Promise<void> => {
	try {
		const people = await Person.find({});
		res.status(200).json(people);
	} catch (error) {
		res.status(500).json({ message: 'Error fetching people', error });
	}
};

export const createPerson = async (req: Request, res: Response): Promise<void> => {
	try {
		const { name, age } = req.body as IPerson;
		if (!name || !age) {
			res.status(400).json({ message: 'Name and age are required.' });
			return;
		}
		const newPerson = new Person({ name, age });
		await newPerson.save();
		res.status(201).json(newPerson);
	} catch (error) {
		res.status(500).json({ message: 'Error creating person', error });
	}
};