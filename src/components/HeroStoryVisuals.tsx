import Image from "next/image";
import mcpDarkImg from "../../public/images/mcp-dark.png";
import privateAiDarkImg from "../../public/images/privateai-dark.png";

export function SoftwareIntegrationVisual() {
  return (
    <div className="relative w-full select-none">
      <Image
        src={mcpDarkImg}
        alt="Illustration of a person chatting with Company AI connected via MCP to Database, CRM, Calendar, File Storage, and other business tools"
        priority
        className="h-auto w-full"
      />
    </div>
  );
}

export function PrivateAiBuildingVisual() {
  return (
    <div className="relative w-full select-none">
      <Image
        src={privateAiDarkImg}
        alt="Illustration of employees working on laptops connected to a secure, locked private AI server with internal databases and files"
        className="h-auto w-full"
      />
    </div>
  );
}
