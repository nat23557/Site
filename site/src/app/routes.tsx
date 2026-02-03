import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/app/layouts/root-layout";
import { HomePage } from "@/app/pages/home";
import { ProductPage } from "@/app/pages/product";
import { ECXModulePage } from "@/app/pages/modules/ecx";
import { CashModulePage } from "@/app/pages/modules/cash";
import { WarehouseModulePage } from "@/app/pages/modules/warehouse";
import { FleetModulePage } from "@/app/pages/modules/fleet";
import { ReportsPage } from "@/app/pages/reports";
import { AboutPage } from "@/app/pages/about";
import { ContactPage } from "@/app/pages/contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "product", Component: ProductPage },
      { path: "modules/ecx", Component: ECXModulePage },
      { path: "modules/cash", Component: CashModulePage },
      { path: "modules/warehouse", Component: WarehouseModulePage },
      { path: "modules/fleet", Component: FleetModulePage },
      { path: "reports", Component: ReportsPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
    ],
  },
]);
