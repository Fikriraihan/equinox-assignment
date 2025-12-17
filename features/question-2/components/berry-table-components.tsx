import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { Eye, Loader2 } from "lucide-react";
import { Berry } from "../types";

interface BerryProps {
  isLoading: boolean;
  currentPage: number;
  paginatedBerries: Berry[];
  selectedBerryUrl: string | null;
  handleDetailClick: (url: string) => void;
  pageSize: number;
}
const BerryTableComponents = (props: BerryProps) => {
  const {
    isLoading,
    paginatedBerries,
    currentPage,
    handleDetailClick,
    pageSize,
    selectedBerryUrl,
  } = props;
  const tTable = useTranslations("Table");

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">{tTable("no")}</TableHead>
          <TableHead>{tTable("name")}</TableHead>
          <TableHead className="text-right">{tTable("action")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell colSpan={3} className="h-24 text-center">
              <div className="flex justify-center items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                {tTable("loading")}
              </div>
            </TableCell>
          </TableRow>
        ) : paginatedBerries.length === 0 ? (
          <TableRow>
            <TableCell colSpan={3} className="h-24 text-center">
              {tTable("no_results")}
            </TableCell>
          </TableRow>
        ) : (
          paginatedBerries.map((berry, index) => (
            <TableRow key={berry.name}>
              <TableCell className="font-medium">
                {(currentPage - 1) * pageSize + index + 1}
              </TableCell>
              <TableCell className="capitalize">{berry.name}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant={
                    selectedBerryUrl === berry.url ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => handleDetailClick(berry.url)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  {tTable("detail")}
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};

export default BerryTableComponents;
