import { FormRequest } from "javel-jcc";

export class ForgotPasswordRequest extends FormRequest {
  authorize(): boolean {
    return true;
  }

  rules() {
    return {
      email: "required|email",
    };
  }
}
