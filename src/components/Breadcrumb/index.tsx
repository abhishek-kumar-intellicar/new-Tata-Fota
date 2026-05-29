import { MoveLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BreadcrumbProps {
  items: string[];
}

const Breadcrumb = ({ items }: BreadcrumbProps) => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center gap-2 mb-4">
      <div
        className="cursor-pointer size-6 flex items-center justify-center mr-2"
        onClick={() => navigate(-1)}
      >
        <MoveLeft scale={1.5} />
      </div>
      <h1 className="text-2xl font-bold">
        {items?.map((item: string) => item).join(" / ")}
      </h1>
    </div>
  );
};

export default Breadcrumb;
