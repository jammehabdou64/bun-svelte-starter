import { Route } from "javel-jcc";
import { DashboardController } from "@Controllers/DashboardController";
import { WelcomeController } from "@Controllers/WelcomeController";
import { ProfileController } from "@Controllers/Auth/ProfileController";

Route.get("/", [WelcomeController, "index"]);

Route.get("/dashboard", [DashboardController, "show"]).middleware("verified");

Route.get("/profile", [ProfileController, "edit"]).middleware("verified");
Route.patch("/profile", [ProfileController, "update"]).middleware("verified");
Route.put("/password", [ProfileController, "password"]).middleware("verified");
Route.delete("/profile", [ProfileController, "destroy"]).middleware("verified");
