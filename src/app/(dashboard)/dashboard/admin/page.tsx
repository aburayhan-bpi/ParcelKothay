import { redirect } from "next/navigation";

const AdminDashboardPage = () => {
  return redirect("/dashboard/admin/users");
  //   return <Dashboard />;
};

export default AdminDashboardPage;
