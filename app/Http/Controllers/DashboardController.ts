import { Action, Controller, Inject, Inertia } from "javel-jcc";

@Inject()
export class DashboardController extends Controller {
  //
  show() {
    return Inertia.render("Dashboard");
  }
}
