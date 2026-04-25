import { useApp } from "../../store/app";
import { RunWorkflowModal } from "./RunWorkflowModal";
import { ReviewApprovalModal } from "./ReviewApprovalModal";
import { NewAgentModal } from "./NewAgentModal";
import { EditAgentModal } from "./EditAgentModal";
import { AssignWorkflowModal } from "./AssignWorkflowModal";
import { NewWorkflowModal } from "./NewWorkflowModal";
import { AddStepModal } from "./AddStepModal";
import { AddSourceModal } from "./AddSourceModal";
import { AddIntegrationModal } from "./AddIntegrationModal";
import { ManageIntegrationModal } from "./ManageIntegrationModal";
import { AddServerModal } from "./AddServerModal";
import { RotateKeyModal } from "./RotateKeyModal";
import { ManagePermissionsModal } from "./ManagePermissionsModal";
import { ManageRolesModal } from "./ManageRolesModal";
import { ConfigureAlertsModal } from "./ConfigureAlertsModal";
import { CompareOutputModal } from "./CompareOutputModal";
import { PublishPromptModal } from "./PublishPromptModal";
import { RequestApprovalModal } from "./RequestApprovalModal";
import { FiltersModal } from "./FiltersModal";

export function ModalRoot() {
  const modal = useApp((s) => s.modal);
  if (!modal) return null;
  switch (modal.kind) {
    case "run-workflow":
      return <RunWorkflowModal />;
    case "review-approval":
      return <ReviewApprovalModal />;
    case "new-agent":
      return <NewAgentModal />;
    case "edit-agent":
      return <EditAgentModal />;
    case "assign-workflow":
      return <AssignWorkflowModal />;
    case "new-workflow":
      return <NewWorkflowModal />;
    case "add-step":
      return <AddStepModal />;
    case "add-source":
      return <AddSourceModal />;
    case "add-integration":
      return <AddIntegrationModal />;
    case "manage-integration":
      return <ManageIntegrationModal />;
    case "add-server":
      return <AddServerModal />;
    case "rotate-key":
      return <RotateKeyModal />;
    case "manage-permissions":
      return <ManagePermissionsModal />;
    case "manage-roles":
      return <ManageRolesModal />;
    case "configure-alerts":
      return <ConfigureAlertsModal />;
    case "compare-output":
      return <CompareOutputModal />;
    case "publish-prompt":
      return <PublishPromptModal />;
    case "request-approval":
      return <RequestApprovalModal />;
    case "filters":
      return <FiltersModal />;
    default:
      return null;
  }
}
