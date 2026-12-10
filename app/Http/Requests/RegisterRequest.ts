import { FormRequest } from "javel-jcc";

export class RegisterRequest extends FormRequest<{
  email: string;
  name: string;
  password: string;
}> {
  authorize(): boolean {
    return true;
  }

  rules() {
    return {
      name: "required",
      email: "required|email|unique:users,email",
      password: "required|min:8|confirmed",
    };
  }
}
