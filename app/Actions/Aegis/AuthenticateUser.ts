import type { Request } from "javel-jcc";

export class AuthenticateUser {
  async forRequest(request: Request): Promise<any> {
    await request.validate({
      email: "required|email",
      password: "required",
    });

    return auth().attempt({
      email: await request.input("email"),
      password: await request.input("password"),
    });
  }
}
