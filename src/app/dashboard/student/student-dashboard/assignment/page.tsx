import SidebarMenu from "../components/SidebarMenu";
import PendingAssignmentSubmission from "./components/PendingAssignmentSubmission";

export default function AssignmentPage() {
  return (
    <div className="flex">
      <SidebarMenu />

      <div className="flex-1 p-4">
        <PendingAssignmentSubmission />
      </div>
    </div>
  );
}
