import { FormRequest } from "javel-jcc";

export class LoginRequest extends FormRequest {
  authorize(): boolean {
    return true;
  }

  rules() {
    return {
      email: "required|email",
      password: "required",
    };
  }
}
