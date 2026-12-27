import type { CreateUserInterface } from "javel-jcc/Aegis/Interface";
import { Validator } from "javel-jcc/Support/Facades/Validator";
import { User } from "../../Models/User";

export class CreateNewUser implements CreateUserInterface {
  //
  async create(input: Record<string, any>): Promise<any> {
    const data = (await Validator.validate(input, {
      name: "required",
      email: "required|email|unique:users,email",
      password: "required|min:8|confirmed",
    })) as { name: string; email: string; password: string };

    //
    return User.create({
      name: data["name"],
      email: data["email"],
      password: data["password"],
    });
  }
}
