import { Inertia } from "javel-jcc/Support/Facades/Inertia";
import { Aegis } from "javel-jcc/Aegis";
import { ServiceProvider } from "javel-jcc/Providers/ServiceProvider";
import { CreateNewUser } from "app/Actions/Aegis/CreateNewUser";
import { AuthenticateUser } from "app/Actions/Aegis/AuthenticateUser";

export class AegisServiceProvider extends ServiceProvider {
  async register(): Promise<void> {}

  async boot(): Promise<void> {
    this.configureActions();
    this.configureViews();
    await Aegis.initialize();
  }

  private configureActions() {
    //
    Aegis.createUsersUsing(CreateNewUser);

    //
    Aegis.authenticateUsing((req) => {
      return app(AuthenticateUser)!.forRequest(req);
    });
  }

  private configureViews() {
    //

    Aegis.loginView(() => Inertia.render("Auth/Login"));

    Aegis.registerView(() => Inertia.render("Auth/Register"));

    Aegis.passwordResetLinkView(() => Inertia.render("Auth/ForgotPassword"));

    Aegis.resetPasswordView((req) =>
      Inertia.render("Auth/ResetPassword", {
        token: String(req.param("token") ?? ""),
        email: String(req.query("email", "")),
      }),
    );

    Aegis.confirmPasswordView(() => Inertia.render("Auth/ConfirmPassword"));

    Aegis.emailVerifyView(() => Inertia.render("Auth/VerifyEmail"));
  }
}
