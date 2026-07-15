import { Request, Response, NextFunction } from "express";
import { programFiltersSchema } from "../utils/schemas";
import { listPrograms, getProgramById } from "../services/program.service";

export async function getPrograms(req: Request, res: Response, next: NextFunction) {
  try {
    const filters = programFiltersSchema.parse(req.query);
    const programs = await listPrograms(filters);
    res.json(programs);
  } catch (err) {
    next(err);
  }
}

export async function getProgram(req: Request, res: Response, next: NextFunction) {
  try {
    const program = await getProgramById(req.params.id);
    res.json(program);
  } catch (err) {
    next(err);
  }
}
