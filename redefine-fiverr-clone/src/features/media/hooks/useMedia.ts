import { useCallback } from "react";

interface UploadMediaParams {
  file: File;
  folder?: string;
  articleId?: string;
}

interface Asset {
  url: string;
}

export function useUploadMedia() {
  const upload = useCallback(
    (
      { file }: UploadMediaParams,
      callbacks?: { onSuccess?: (asset: Asset) => void; onError?: (error: Error) => void }
    ) => {
      const url = URL.createObjectURL(file);
      if (callbacks?.onSuccess) {
        callbacks.onSuccess({ url });
      }
    },
    []
  );

  return { mutate: upload };
}
