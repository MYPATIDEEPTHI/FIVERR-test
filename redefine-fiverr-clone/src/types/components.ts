export interface ShopifyRichTextEditorProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  outputFormat?: "html" | "text";
  articleId?: string;
  folder?: string;
}
