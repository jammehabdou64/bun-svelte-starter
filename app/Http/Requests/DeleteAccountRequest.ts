import { FormRequest } from "javel-jcc";

export class DeleteAccountRequest extends FormRequest {
  authorize(): boolean {
    return true;
  }

  rules() {
    return {
      password: "required",
    };
  }
}
