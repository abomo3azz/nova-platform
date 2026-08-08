import { createBrowserRouter } from "react-router-dom";
import { StudentsPage } from "../features/students/pages/StudentsPage";
import DashboardLayout from "../layouts/DashboardLayout";
import { HomePage } from "../features/dashboard/pages/HomePage";
import { OrganizationsPage } from "../features/organizations/pages/OrganizationsPage";
import { GradesPage } from "@/features/grades/pages/GradesPage";
import { AIBrainPage } from "../features/ai-brain/pages/AIBrainPage";
import ImportCenterPage from "../features/import/pages/ImportCenterPage";
import TeachersPage from "@/features/teachers/pages/TeachersPage";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
  index: true,
  element: <HomePage />,
},
{
  path: "organizations",
  element: <OrganizationsPage />,
},

{
  path: "students",
  element: <StudentsPage />,
},

{
  path: "/teachers",
  element: <TeachersPage />,
},

{
  path: "grades",
  element: <GradesPage />,
},

{
  path: "brain",
  element: <AIBrainPage />,
},

{
  path: "import",
  element: <ImportCenterPage />,
},

    ],
  },
]);

