import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

interface DeleteConfirmationProps {
  productToDelete: number | null;
  setProductToDelete: (id: number | null) => void;
  confirmDelete: () => void;
}

const DeleteConfirmation = (props: DeleteConfirmationProps) => {
  const { productToDelete, setProductToDelete, confirmDelete } = props;
  const t = useTranslations("DeleteConfirmation");
  return (
    <Dialog
      open={!!productToDelete}
      onOpenChange={(open: boolean) => !open && setProductToDelete(null)}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setProductToDelete(null)}>
            {t("cancel")}
          </Button>
          <Button variant="destructive" onClick={confirmDelete}>
            {t("delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteConfirmation;
