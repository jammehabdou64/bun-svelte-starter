import { FormRequest } from "javel-jcc";

export class RegisterRequest extends FormRequest<{
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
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
