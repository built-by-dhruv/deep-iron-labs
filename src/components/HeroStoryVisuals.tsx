import Image from "next/image";
import mcpDarkImg from "../../public/images/mcp-dark.png";
import privateAiDarkImg from "../../public/images/privateai-dark.jpg";

export function SoftwareIntegrationVisual() {
  return (
    <div className="relative w-full select-none">
      <Image
        src={mcpDarkImg}
        alt="Illustration of a person chatting with Company AI connected via MCP to Database, CRM, Calendar, File Storage, and other business tools"
        priority
        className="h-auto w-full mix-blend-screen [mask-image:radial-gradient(ellipse_94%_94%_at_50%_50%,black_78%,transparent_100%)]"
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
        className="h-auto w-full mix-blend-screen [mask-image:radial-gradient(ellipse_94%_94%_at_50%_50%,black_78%,transparent_100%)]"
      />
    </div>
  );
}
