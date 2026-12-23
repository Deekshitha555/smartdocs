import { useState } from "react";
import { CheckCircle2, Save, Trash2, XCircle } from "lucide-react";
import { Button, SimpleGrid, VStack, Text } from "@chakra-ui/react";

interface ReviewActionsProps {
  saving: boolean;
  onSave: () => void;
  onValidate: () => void;
  onReject: () => void;
  onDelete: () => void;
  onReprocess: () => void;
  hasUnsavedChanges: boolean;
  actionError: string | null;
}

export function ReviewActions({
  saving,
  onSave,
  onValidate,
  onReject,
  onDelete,
  onReprocess,
  hasUnsavedChanges,
  actionError,
}: ReviewActionsProps) {
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const runAction = (name: string, action: () => void | Promise<void>) => {
    if (activeAction) return;
    setActiveAction(name);
    void Promise.resolve()
      .then(action)
      .catch(() => undefined)
      .finally(() => setActiveAction(null));
  };

  return (
    <VStack align="stretch" gap={2}>
      {hasUnsavedChanges && (
        <Text fontSize="sm" color="orange.400">
          Save corrections before confirming validation
        </Text>
      )}
      {actionError && (
        <Text role="alert" fontSize="sm" color="red.600">
          {actionError}
        </Text>
      )}
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} gap={3} pt={4}>
        <Button
          type="button"
          w="full"
          minW={0}
          minH="44px"
          whiteSpace="normal"
          colorPalette="green"
          loading={saving || activeAction === "save"}
          disabled={Boolean(activeAction)}
          onClick={() => runAction("save", onSave)}
        >
          <Save size={16} />
          Save Corrections
        </Button>

        <Button
          type="button"
          w="full"
          minW={0}
          minH="44px"
          whiteSpace="normal"
          colorPalette="blue"
          onClick={() => runAction("validate", onValidate)}
          loading={activeAction === "validate"}
          disabled={hasUnsavedChanges || Boolean(activeAction)}
        >
          <CheckCircle2 size={16} />
          Confirm & Validate
        </Button>

        <Button
          type="button"
          w="full"
          minW={0}
          minH="44px"
          whiteSpace="normal"
          variant="outline"
          colorPalette="red"
          onClick={() => runAction("reject", onReject)}
          loading={activeAction === "reject"}
          disabled={Boolean(activeAction)}
        >
          <XCircle size={16} />
          Reject
        </Button>

        <Button
          type="button"
          w="full"
          minW={0}
          minH="44px"
          whiteSpace="normal"
          variant="outline"
          onClick={() => runAction("reprocess", onReprocess)}
          loading={activeAction === "reprocess"}
          disabled={Boolean(activeAction)}
        >
          Reprocess
        </Button>

        <Button
          type="button"
          w="full"
          minW={0}
          minH="44px"
          whiteSpace="normal"
          variant="ghost"
          colorPalette="red"
          onClick={() => runAction("delete", onDelete)}
          loading={activeAction === "delete"}
          disabled={Boolean(activeAction)}
        >
          <Trash2 size={16} />
          Delete
        </Button>
      </SimpleGrid>
    </VStack>
  );
}
