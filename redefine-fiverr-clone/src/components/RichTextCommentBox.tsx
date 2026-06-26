import { useState, useRef, useEffect, useCallback } from "react";
import { useUploadMedia } from "@/features/media/hooks/useMedia";
import { createPortal } from "react-dom";
import type { ShopifyRichTextEditorProps } from "@/types/components";
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignJustify,
  Link,
  Image,
  PlayCircle,
  Code,
  MoreHorizontal,
  ChevronDown,
  Type,
  Check
} from "lucide-react";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

const AlignCenterIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="M2 5.5a.75.75 0 0 0 0 1.5h12a.75.75 0 0 0 0-1.5z"></path>
    <path d="M4 9.75a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1-.75-.75"></path>
  </svg>
);

const AlignRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="M14.25 2a.75.75 0 0 0 0 1.5H1.75a.75.75 0 0 0 0-1.5z"></path>
    <path d="M12 5.5a.75.75 0 0 0 0 1.5H4a.75.75 0 0 0 0-1.5z"></path>
  </svg>
);

const ListBulletedIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="M2 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2"></path>
    <path d="M2 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2"></path>
    <path d="M3 13a1 1 0 1 1-2 0 1 1 0 0 1 2 0"></path>
    <path d="M5.25 2.25a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5z"></path>
    <path d="M4.5 8a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1-.75-.75"></path>
    <path d="M5.25 12.25a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5z"></path>
  </svg>
);

const ListNumberedIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="m1.75 1.38-.2.15a.5.5 0 1 1-.6-.8l.6-.45a.75.75 0 0 1 1.2.6v3h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1h.5z"></path>
    <path d="M5.75 2.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M5.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M5 13a.75.75 0 0 1 .75-.75h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1-.75-.75"></path>
    <path d="M2.25 5.75a1.5 1.5 0 0 0-1.5 1.5.5.5 0 0 0 1 0 .5.5 0 0 1 1 0v.05a.5.5 0 0 1-.168.375l-1.423 1.264c-.515.459-.191 1.311.499 1.311h1.592a.5.5 0 0 0 0-1h-.935l.932-.828c.32-.285.503-.693.503-1.121v-.051a1.5 1.5 0 0 0-1.5-1.5"></path>
    <path d="M1.25 11.13a.5.5 0 0 0 0 1h1.188c.166 0 .312.141.312.32a.51.51 0 0 1-.24.43h-.76a.5.5 0 0 0 0 1h.76c.145.088.24.252.24.43s-.146.32-.312.32h-1.188a.5.5 0 0 0 0 1h1.188a1.32 1.32 0 0 0 1.312-1.32c0-.343-.117-.67-.321-.93a1.5 1.5 0 0 0 .321-.93c0-.718-.581-1.32-1.312-1.32z"></path>
  </svg>
);

const OutdentIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="M1.75 2a.75.75 0 0 0 0 1.5h12.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M8.75 5.5a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M8 9.75a.75.75 0 0 1 .75-.75h5.5a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 1-.75-.75"></path>
    <path d="M1.75 12.5a.75.75 0 0 0 0 1.5h12.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M6 10.407c0 .473-.55.755-.96.493l-3.765-2.408a.578.578 0 0 1 0-.985l3.765-2.407c.41-.262.96.02.96.493z"></path>
  </svg>
);

const IndentIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="M1.75 2a.75.75 0 0 0 0 1.5h12.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M8.75 5.5a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M8 9.75a.75.75 0 0 1 .75-.75h5.5a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 1-.75-.75"></path>
    <path d="M1.75 12.5a.75.75 0 0 0 0 1.5h12.5a.75.75 0 0 0 0-1.5z"></path>
    <path d="M1 10.407c0 .473.55.755.96.493l3.765-2.408a.578.578 0 0 0 0-.985l-3.765-2.407c-.41-.262-.96.02-.96.493z"></path>
  </svg>
);

const TableIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path fillRule="evenodd" d="M3.5 14.5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2zm3.25-11.5h2.5v2h-2.5zm-1.5 0h-1.75a.5.5 0 0 0-.5.5v1.5h2.25zm0 3.5h-2.25v6a.5.5 0 0 0 .5.5h1.75zm1.5 6.5v-6.5h2.5v6.5zm4-8v-2h1.75a.5.5 0 0 1 .5.5v1.5zm0 1.5v6.5h1.75a.5.5 0 0 0 .5-.5v-6z"></path>
  </svg>
);

const ClearFormattingIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path fillRule="evenodd" d="M15 8a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-3.677 4.383a5.5 5.5 0 0 1-7.706-7.706zm1.06-1.06-7.706-7.706a5.5 5.5 0 0 1 7.706 7.706"></path>
  </svg>
);

const HighlightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="currentColor">
    <path d="M6.5 1.75a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H9v8.25l.97.97a.75.75 0 0 1-1.06 1.06L8 11.81l-.91.92a.75.75 0 0 1-1.06-1.06l.97-.97V2.5h-.25a.75.75 0 0 1-.75-.75z"/>
    <path d="M1.5 13.5h13a.75.75 0 0 1 0 1.5h-13a.75.75 0 0 1 0-1.5z"/>
  </svg>
);

const RichTextCommentBox = ({
  value,
  onChange,
  placeholder = "",
  outputFormat = "text",
  articleId = "editor",
  folder = "articles",
}: ShopifyRichTextEditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const { mutate: upload } = useUploadMedia();
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [showFormatMenu, setShowFormatMenu] = useState(false);
  const [showColorMenu, setShowColorMenu] = useState(false);
  const [showHighlightMenu, setShowHighlightMenu] = useState(false);
  const [showAlignMenu, setShowAlignMenu] = useState(false);
  const [showMagicMenu, setShowMagicMenu] = useState(false);
  const [showOverflowMenu, setShowOverflowMenu] = useState(false);
  const [showImageGridMenu, setShowImageGridMenu] = useState(false);
  const [selectedImg, setSelectedImg] = useState<HTMLImageElement | null>(null);
  const [imgToolbarPos, setImgToolbarPos] = useState({ top: 0, left: 0 });
  const mediaSlotRef = useRef<HTMLElement | null>(null);
  const [currentFormat, setCurrentFormat] = useState("Paragraph");
  const [currentAlignment, setCurrentAlignment] = useState<"left" | "center" | "right" | "justify">("left");
  const formatButtonRef = useRef<HTMLButtonElement>(null);
  const alignmentButtonRef = useRef<HTMLButtonElement>(null);
  const overflowButtonRef = useRef<HTMLButtonElement>(null);
  const [formatMenuPosition, setFormatMenuPosition] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 0,
  });
  const [alignmentMenuPosition, setAlignmentMenuPosition] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 0,
  });
  const [overflowMenuPosition, setOverflowMenuPosition] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const nextValue = value || "";
    // Don't override the DOM while the user is actively typing in this editor;
    // this prevents the caret from jumping to the start.
    if (document.activeElement === editor) return;
    if (editor.innerHTML !== nextValue) {
      editor.innerHTML = nextValue;
    }
  }, [value]);

  useEffect(() => {
    const handleSelectionChange = () => {
      const editor = editorRef.current;
      if (!editor) return;
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) {
        updateToolbarState();
        return;
      }
      const anchorNode = selection.anchorNode;
      if (!anchorNode) return;
      const withinEditor = editor.contains(anchorNode);
      if (withinEditor) {
        updateToolbarState();
      }
    };

    document.addEventListener("selectionchange", handleSelectionChange);
    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
    };
  }, [value]);

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      const event = new Event("input", { bubbles: true });
      editorRef.current.dispatchEvent(event);
    }
    editorRef.current?.focus();
    updateToolbarState();
    handleContentChange();
  };

  const insertTable = () => {
    if (!editorRef.current) return;
    
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    
    const range = selection.getRangeAt(0);
    const table = document.createElement("table");
    table.style.borderCollapse = "collapse";
    table.style.width = "100%";
    table.style.margin = "8px 0";
    
    // Create a 2x2 table by default
    for (let i = 0; i < 2; i++) {
      const row = document.createElement("tr");
      for (let j = 0; j < 2; j++) {
        const cell = document.createElement("td");
        cell.style.border = "1px solid #d1d5db";
        cell.style.padding = "8px";
        cell.style.minWidth = "100px";
        cell.innerHTML = "&nbsp;";
        row.appendChild(cell);
      }
      table.appendChild(row);
    }
    
    range.deleteContents();
    range.insertNode(table);
    
    // Move cursor to first cell
    const firstCell = table.querySelector("td");
    if (firstCell) {
      const newRange = document.createRange();
      newRange.selectNodeContents(firstCell);
      newRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(newRange);
    }
    
    editorRef.current.focus();
    handleContentChange();
    updateToolbarState();
  };

  const updateToolbarState = () => {
    if (editorRef.current) {
      setIsBold(document.queryCommandState("bold"));
      setIsItalic(document.queryCommandState("italic"));
      setIsUnderline(document.queryCommandState("underline"));
      if (document.queryCommandState("justifyCenter")) {
        setCurrentAlignment("center");
      } else if (document.queryCommandState("justifyRight")) {
        setCurrentAlignment("right");
      } else if (document.queryCommandState("justifyFull")) {
        setCurrentAlignment("justify");
      } else {
        setCurrentAlignment("left");
      }
      const block = (document.queryCommandValue("formatBlock") || "").toUpperCase();
      switch (block) {
        case "H1":
          setCurrentFormat("Heading 1");
          break;
        case "H2":
          setCurrentFormat("Heading 2");
          break;
        case "H3":
          setCurrentFormat("Heading 3");
          break;
        case "H4":
          setCurrentFormat("Heading 4");
          break;
        case "H5":
          setCurrentFormat("Heading 5");
          break;
        case "H6":
          setCurrentFormat("Heading 6");
          break;
        case "BLOCKQUOTE":
          setCurrentFormat("Blockquote");
          break;
        default:
          setCurrentFormat("Paragraph");
      }
    }
  };

  const handleContentChange = () => {
    if (editorRef.current) {
      const nextValue = outputFormat === "html"
        ? editorRef.current.innerHTML
        : (editorRef.current.innerText || editorRef.current.textContent || "");
      onChange(nextValue);
    }
  };
  const makeMediaWrapper = (isBlock: boolean) => {
    const wrapper = document.createElement(isBlock ? "div" : "span");
    wrapper.className = "rte-media-wrapper";
    wrapper.setAttribute("contenteditable", "false");
    const removeBtn = document.createElement("span");
    removeBtn.className = "rte-media-remove";
    removeBtn.setAttribute("data-remove-media", "true");
    removeBtn.textContent = "×";
    wrapper.appendChild(removeBtn);
    return wrapper;
  };

  const insertImageUrl = useCallback((url: string) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    const wrapper = makeMediaWrapper(false);
    const img = document.createElement("img");
    img.src = url;
    img.style.maxWidth = "100%";
    wrapper.insertBefore(img, wrapper.firstChild);
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(wrapper);
      range.setStartAfter(wrapper);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      editorRef.current.appendChild(wrapper);
    }
    handleContentChange();
  }, []);

  const insertVideoUrl = useCallback((url: string) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    const wrapper = makeMediaWrapper(true);
    const video = document.createElement("video");
    video.src = url;
    video.controls = true;
    video.style.maxWidth = "100%";
    wrapper.insertBefore(video, wrapper.firstChild);
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(wrapper);
      range.setStartAfter(wrapper);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      editorRef.current.appendChild(wrapper);
    }
    handleContentChange();
  }, []);

  const insertImageGrid = useCallback((cols: number) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    const grid = document.createElement('div');
    grid.style.cssText = `display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px;margin:8px 0`;
    for (let i = 0; i < cols; i++) {
      const cell = document.createElement('div');
      cell.className = 'rte-grid-cell';
      cell.setAttribute('data-media-slot', 'true');
      cell.setAttribute('contenteditable', 'false');
      cell.style.cssText = 'position:relative;border:2px dashed #d1d5db;border-radius:8px;min-height:110px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;user-select:none;padding:12px';
      cell.innerHTML = `
        <button data-remove-slot="true" class="rte-slot-remove" contenteditable="false">×</button>
        <span style="color:#9ca3af;font-size:11px;font-weight:500">Add media</span>
        <div style="display:flex;gap:6px">
          <button data-slot-type="image" style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border:1px solid #d1d5db;border-radius:6px;background:#fff;font-size:12px;color:#374151;cursor:pointer">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M11.5 3a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM2 2.5A1.5 1.5 0 0 1 3.5 1h9A1.5 1.5 0 0 1 14 2.5v11a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5zm1.5 0a.5.5 0 0 0-.5.5v7.793l3-3a.75.75 0 0 1 1.06 0l1.94 1.94 2.44-3.66a.75.75 0 0 1 1.25.03L14 10.5V2.5a.5.5 0 0 0-.5-.5z"/></svg>
            Photo
          </button>
          <button data-slot-type="video" style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border:1px solid #d1d5db;border-radius:6px;background:#fff;font-size:12px;color:#374151;cursor:pointer">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v7A1.5 1.5 0 0 0 2.5 13h7a1.5 1.5 0 0 0 1.5-1.5v-2.25L14 11V5l-2.5 1.75V4.5A1.5 1.5 0 0 0 9.5 3z"/></svg>
            Video
          </button>
        </div>`;
      grid.appendChild(cell);
    }
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(grid);
      range.setStartAfter(grid);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    } else {
      editorRef.current.appendChild(grid);
    }
    handleContentChange();
  }, []);

  const fillSlot = (slot: HTMLElement, el: HTMLElement) => {
    slot.removeAttribute('data-media-slot');
    slot.className = 'rte-grid-cell';
    slot.style.cssText = 'position:relative;min-width:0;border-radius:8px;overflow:hidden';
    const removeBtn = document.createElement('button');
    removeBtn.setAttribute('data-remove-slot', 'true');
    removeBtn.className = 'rte-slot-remove';
    removeBtn.setAttribute('contenteditable', 'false');
    removeBtn.textContent = '×';
    slot.innerHTML = '';
    slot.appendChild(el);
    slot.appendChild(removeBtn);
    handleContentChange();
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const slot = mediaSlotRef.current;
    mediaSlotRef.current = null;
    upload(
      { file, folder, articleId },
      {
        onSuccess: (asset) => {
          if (slot) {
            const img = document.createElement('img');
            img.src = asset.url;
            img.style.cssText = 'width:100%;display:block';
            fillSlot(slot, img);
          } else {
            insertImageUrl(asset.url);
          }
        },
      },
    );
    e.target.value = "";
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const slot = mediaSlotRef.current;
    mediaSlotRef.current = null;
    upload(
      { file, folder, articleId },
      {
        onSuccess: (asset) => {
          if (slot) {
            const video = document.createElement('video');
            video.src = asset.url;
            video.controls = true;
            video.style.cssText = 'width:100%;display:block';
            fillSlot(slot, video);
          } else {
            insertVideoUrl(asset.url);
          }
        },
      },
    );
    e.target.value = "";
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
    handleContentChange();
  };

  const alignmentOptions = [
    {
      label: "Align left",
      command: "justifyLeft",
      icon: <AlignLeft className="w-4 h-4" />,
      key: "left",
    },
    {
      label: "Align center",
      command: "justifyCenter",
      icon: <AlignCenterIcon />,
      key: "center",
    },
    {
      label: "Align right",
      command: "justifyRight",
      icon: <AlignRightIcon />,
      key: "right",
    },
    {
      label: "Justify",
      command: "justifyFull",
      icon: <AlignJustify className="w-4 h-4" />,
      key: "justify",
    },
  ];

  const ToolbarButton = ({ 
    onClick, 
    isActive = false, 
    disabled = false, 
    children, 
    ariaLabel,
    className = "",
    tooltip
  }: { 
    onClick: () => void; 
    isActive?: boolean; 
    disabled?: boolean; 
    children: React.ReactNode;
    ariaLabel: string;
    className?: string;
    tooltip?: string;
  }) => {
    const button = (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className={`
          inline-flex items-center justify-center h-8 w-8 rounded hover:bg-gray-100 
          transition-colors disabled:opacity-50 disabled:cursor-not-allowed
          ${isActive ? "bg-gray-200" : ""}
          ${className}
        `}
      >
        {children}
      </button>
    );

    if (tooltip) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            {button}
          </TooltipTrigger>
          <TooltipContent>
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      );
    }

    return button;
  };

const ToolbarDropdown = ({
    children,
    button,
    isOpen,
    onToggle,
    showCaret = true,
    tooltip,
  }: {
    children: React.ReactNode;
    button: React.ReactNode;
    isOpen: boolean;
    onToggle: () => void;
    showCaret?: boolean;
    tooltip?: string;
  }) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

    const handleToggle = () => {
      if (!isOpen && wrapperRef.current) {
        const rect = wrapperRef.current.getBoundingClientRect();
        setMenuPos({
          top: rect.bottom + window.scrollY + 4,
          left: rect.left + window.scrollX,
        });
      }
      onToggle();
    };

    const dropdownButton = (
      <button
        type="button"
        onClick={handleToggle}
        className="inline-flex items-center gap-1 h-8 px-2 rounded hover:bg-gray-100 transition-colors text-sm"
      >
        {button}
        {showCaret && <ChevronDown className="w-3 h-3" />}
      </button>
    );

    const buttonWithTooltip = tooltip ? (
      <Tooltip>
        <TooltipTrigger asChild>
          {dropdownButton}
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    ) : dropdownButton;

    return (
      <div ref={wrapperRef} className="relative">
        {buttonWithTooltip}
        {isOpen && createPortal(
          <>
            <div className="fixed inset-0 z-[100]" onClick={handleToggle} />
            <div
              className="z-[101] bg-white border border-gray-200 rounded-lg shadow-lg min-w-[150px] max-h-80 overflow-auto"
              style={{ position: "absolute", top: menuPos.top, left: menuPos.left }}
            >
              {children}
            </div>
          </>,
          document.body
        )}
      </div>
    );
  };

const formatOptions = [
  { label: "Paragraph", command: "P", className: "text-sm text-gray-900 whitespace-nowrap" },
  { label: "Heading 1", command: "H1", className: "text-2xl font-semibold whitespace-nowrap" },
  { label: "Heading 2", command: "H2", className: "text-xl font-semibold whitespace-nowrap" },
  { label: "Heading 3", command: "H3", className: "text-lg font-semibold whitespace-nowrap" },
  { label: "Heading 4", command: "H4", className: "text-base font-semibold whitespace-nowrap" },
  { label: "Heading 5", command: "H5", className: "text-sm font-semibold uppercase tracking-wide whitespace-nowrap" },
  { label: "Heading 6", command: "H6", className: "text-xs font-semibold uppercase tracking-wide whitespace-nowrap" },
  { label: "Blockquote", command: "BLOCKQUOTE", className: "text-sm italic text-gray-600 whitespace-nowrap" }
];

  return (
    <div className="border border-gray-300 rounded-md bg-white relative overflow-visible">
      {/* Toolbar */}
      <TooltipProvider>
        <div className="border-b border-gray-200 bg-gray-50 py-2 flex items-center gap-2 flex-nowrap overflow-x-auto overflow-y-visible hide-scrollbar relative z-10" style={{ paddingLeft: 20, paddingRight: 20 }}>
        {/* Magic Button */}
        <ToolbarDropdown
          button={
            <>
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3.702 2.253a.624.624 0 0 1 1.096 0l.196.358c.207.378.517.688.895.895l.358.196a.625.625 0 0 1 0 1.097l-.358.196a2.25 2.25 0 0 0-.895.894l-.196.359a.625.625 0 0 1-1.096 0l-.196-.359a2.25 2.25 0 0 0-.895-.894l-.358-.196a.625.625 0 0 1 0-1.097l.358-.196c.378-.207.688-.517.895-.895z"></path>
                <path fillRule="evenodd" d="M10.948 5.89c-.18-1.167-1.852-1.19-2.064-.029l-.03.164a3.755 3.755 0 0 1-3.088 3.031c-1.15.188-1.173 1.833-.03 2.054l.105.02a3.83 3.83 0 0 1 3.029 3.029l.032.165c.233 1.208 1.963 1.208 2.196 0l.025-.129a3.84 3.84 0 0 1 3.077-3.045c1.184-.216 1.12-1.928-.071-2.107a3.79 3.79 0 0 1-3.18-3.154Zm-.944 6.887a5.34 5.34 0 0 1 2.542-2.647 5.3 5.3 0 0 1-2.628-2.548 5.26 5.26 0 0 1-2.488 2.508 5.33 5.33 0 0 1 2.574 2.687"></path>
              </svg>
            </>
          }
          isOpen={showMagicMenu}
          onToggle={() => setShowMagicMenu(!showMagicMenu)}
          tooltip="Generate text"
        >
          <div className="p-2">
            <div className="text-sm text-gray-700">Generate text</div>
          </div>
        </ToolbarDropdown>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        {/* Format Dropdown */}
        <div className="relative min-w-[115px]">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                ref={formatButtonRef}
                onClick={() => {
                  if (!formatButtonRef.current) return;
                  if (!showFormatMenu) {
                    const rect = formatButtonRef.current.getBoundingClientRect();
                    setFormatMenuPosition({
                      top: rect.bottom + window.scrollY + 4,
                      left: rect.left + window.scrollX,
                      width: rect.width,
                    });
                  }
                  setShowFormatMenu((prev) => !prev);
                }}
                className="inline-flex items-center justify-between w-full h-8 px-3 rounded bg-transparent hover:bg-gray-100 text-xs font-medium text-gray-900"
              >
                <span className="truncate">{currentFormat}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Text format</p>
            </TooltipContent>
          </Tooltip>
          {showFormatMenu &&
            createPortal(
              <>
                <div
                  className="fixed inset-0 z-[100]"
                  onClick={() => setShowFormatMenu(false)}
                />
                <div
                  className="absolute z-[101] bg-white border border-gray-200 rounded-lg shadow-lg min-w-[220px] max-h-72 overflow-auto"
                  style={{
                    top: formatMenuPosition.top,
                    left: formatMenuPosition.left,
                    width: Math.max(220, formatMenuPosition.width),
                    position: "absolute",
                  }}
                >
                  <ul className="_FormattingList_ys9tq_4">
                    {formatOptions.map((option) => (
                      <li key={option.label} className="_Option_ys9tq_10">
                        <button
                          type="button"
                          className={`flex items-center justify-between w-full px-4 py-2 text-left hover:bg-gray-100 ${
                            currentFormat === option.label ? "_OptionButton-selected_ys9tq_59" : ""
                          }`}
                          onClick={() => {
                            execCommand("formatBlock", option.command);
                            setCurrentFormat(option.label);
                            setShowFormatMenu(false);
                          }}
                          aria-pressed={currentFormat === option.label}
                        >
                          <span className={`flex-1 ${option.className}`}>{option.label}</span>
                          {currentFormat === option.label && (
                            <Check className="w-4 h-4 text-blue-600" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </>,
              document.body
            )}
        </div>

        {/* Bold, Italic, Underline */}
        <ToolbarButton
          onClick={() => execCommand("bold")}
          isActive={isBold}
          ariaLabel="Bold"
          tooltip="Bold"
        >
          <Bold className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => execCommand("italic")}
          isActive={isItalic}
          ariaLabel="Italic"
          tooltip="Italic"
        >
          <Italic className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => execCommand("underline")}
          isActive={isUnderline}
          ariaLabel="Underline"
          tooltip="Underline"
        >
          <Underline className="w-4 h-4" />
        </ToolbarButton>

        {/* Text Color Picker */}
        <ToolbarDropdown
          button={
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
              <path fillRule="evenodd" d="M8 1a.75.75 0 0 1 .686.447l4.2 9.5a.75.75 0 1 1-1.372.606l-1.35-3.053h-4.328l-1.35 3.053a.75.75 0 1 1-1.372-.607l4.2-9.5a.75.75 0 0 1 .686-.446m0 2.605 1.501 3.395h-3.002z"></path>
              <path d="M1.825 13.5a.75.75 0 0 0 0 1.5h12.35a.75.75 0 0 0 0-1.5z"></path>
            </svg>
          }
          isOpen={showColorMenu}
          onToggle={() => { setShowColorMenu(!showColorMenu); setShowHighlightMenu(false); }}
          tooltip="Text color"
        >
          <div className="p-2 space-y-1.5">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Text color</p>
            <div className="grid grid-cols-8 gap-1">
              {[
                "#000000","#374151","#6B7280","#9CA3AF",
                "#EF4444","#F97316","#EAB308","#22C55E",
                "#3B82F6","#8B5CF6","#EC4899","#FFFFFF",
              ].map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { execCommand("foreColor", color); setShowColorMenu(false); }}
                  className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => { execCommand("removeFormat"); setShowColorMenu(false); }}
              className="w-full text-[11px] text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded px-2 py-1 text-left transition-colors"
            >
              Remove color
            </button>
          </div>
        </ToolbarDropdown>

        {/* Highlight Color Picker */}
        <ToolbarDropdown
          button={<HighlightIcon />}
          isOpen={showHighlightMenu}
          onToggle={() => { setShowHighlightMenu(!showHighlightMenu); setShowColorMenu(false); }}
          tooltip="Highlight color"
        >
          <div className="p-2 space-y-1.5">
            <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Highlight</p>
            <div className="grid grid-cols-5 gap-1">
              {[
                { color: "#FEF08A", label: "Yellow" },
                { color: "#BBF7D0", label: "Green" },
                { color: "#BAE6FD", label: "Blue" },
                { color: "#FBCFE8", label: "Pink" },
                { color: "#FED7AA", label: "Orange" },
                { color: "#E9D5FF", label: "Purple" },
                { color: "#FECACA", label: "Red" },
                { color: "#D1FAE5", label: "Mint" },
                { color: "#CFFAFE", label: "Cyan" },
                { color: "#F3F4F6", label: "Gray" },
              ].map(({ color, label }) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { execCommand("hiliteColor", color); setShowHighlightMenu(false); }}
                  className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={label}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => { execCommand("hiliteColor", "transparent"); setShowHighlightMenu(false); }}
              className="w-full text-[11px] text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded px-2 py-1 text-left transition-colors"
            >
              Remove highlight
            </button>
          </div>
        </ToolbarDropdown>

        {/* Alignment */}
        <div className="relative">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                ref={alignmentButtonRef}
                onClick={() => {
                  if (!alignmentButtonRef.current) return;
                  if (!showAlignMenu) {
                    const rect = alignmentButtonRef.current.getBoundingClientRect();
                    setAlignmentMenuPosition({
                      top: rect.bottom + window.scrollY + 4,
                      left: rect.left + window.scrollX,
                      width: rect.width,
                    });
                  }
                  setShowAlignMenu((prev) => !prev);
                }}
                className="inline-flex items-center h-8 pl-1.5 pr-0 rounded hover:bg-gray-100 text-xs font-medium text-gray-900 gap-[2px]"
              >
            <span className="flex items-center gap-[2px]">
              {currentAlignment === "center" ? (
                <AlignCenterIcon />
              ) : currentAlignment === "right" ? (
                <AlignRightIcon />
              ) : currentAlignment === "justify" ? (
                <AlignJustify className="w-4 h-4" />
              ) : (
                <AlignLeft className="w-4 h-4" />
              )}
              <span className="sr-only">
                {alignmentOptions.find((opt) => opt.key === currentAlignment)?.label ?? "Align"}
              </span>
            </span>
            <ChevronDown className="w-3 h-3 flex-shrink-0" />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Text alignment</p>
            </TooltipContent>
          </Tooltip>
          {showAlignMenu &&
            createPortal(
              <>
                <div
                  className="fixed inset-0 z-[100]"
                  onClick={() => setShowAlignMenu(false)}
                />
                <div
                  className="absolute z-[101] bg-white border border-gray-200 rounded-lg shadow-lg min-w-[90px]"
                  style={{
                    top: alignmentMenuPosition.top,
                    left: alignmentMenuPosition.left,
                    width: Math.max(90, alignmentMenuPosition.width),
                    position: "absolute",
                  }}
                >
                  <div className="py-1 flex flex-col gap-0.5">
                    {alignmentOptions.map((option) => {
                      const isActive = currentAlignment === option.key;
                      return (
                        <button
                          key={option.label}
                          type="button"
                          aria-label={option.label}
                          className={`w-full px-4 py-1.5 hover:bg-gray-100 flex items-center justify-between ${
                            isActive ? "bg-gray-100" : ""
                          }`}
                          onClick={() => {
                            execCommand(option.command);
                            setCurrentAlignment(option.key as typeof currentAlignment);
                            setShowAlignMenu(false);
                          }}
                        >
                          <span className="flex items-center gap-2">
                            {option.icon}
                            <span className="sr-only">{option.label}</span>
                          </span>
                          {isActive && <Check className="w-4 h-4 text-blue-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>,
              document.body
            )}
        </div>

        <div className="w-px h-6 bg-gray-300 mx-1" />

        {/* Link, Image, Video */}
        <ToolbarButton
          onClick={() => {
            const url = prompt("Enter URL:");
            if (url) execCommand("createLink", url);
          }}
          disabled={true}
          ariaLabel="Link"
          tooltip="Link"
        >
          <Link className="w-4 h-4" />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => imageInputRef.current?.click()}
          ariaLabel="Insert image"
          tooltip="Insert image"
        >
          <Image className="w-4 h-4" />
        </ToolbarButton>

        {/* Image grid dropdown */}
        <ToolbarDropdown
          button={
            <svg viewBox="0 0 16 16" className="w-4 h-4" fill="currentColor">
              <rect x="1" y="1" width="6" height="6" rx="1" />
              <rect x="9" y="1" width="6" height="6" rx="1" />
              <rect x="1" y="9" width="6" height="6" rx="1" />
              <rect x="9" y="9" width="6" height="6" rx="1" />
            </svg>
          }
          isOpen={showImageGridMenu}
          onToggle={() => setShowImageGridMenu(!showImageGridMenu)}
          showCaret={false}
          tooltip="Image grid"
        >
          <div className="p-1.5 space-y-0.5 min-w-[130px]">
            <button
              type="button"
              onClick={() => { insertImageGrid(2); setShowImageGridMenu(false); }}
              className="w-full flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded"
            >
              <svg viewBox="0 0 20 12" className="w-4 h-3" fill="currentColor">
                <rect x="0" y="0" width="9" height="12" rx="1.5" />
                <rect x="11" y="0" width="9" height="12" rx="1.5" />
              </svg>
              2 columns
            </button>
            <button
              type="button"
              onClick={() => { insertImageGrid(3); setShowImageGridMenu(false); }}
              className="w-full flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded"
            >
              <svg viewBox="0 0 20 12" className="w-4 h-3" fill="currentColor">
                <rect x="0" y="0" width="5.5" height="12" rx="1.5" />
                <rect x="7.25" y="0" width="5.5" height="12" rx="1.5" />
                <rect x="14.5" y="0" width="5.5" height="12" rx="1.5" />
              </svg>
              3 columns
            </button>
            <button
              type="button"
              onClick={() => { insertImageGrid(4); setShowImageGridMenu(false); }}
              className="w-full flex items-center gap-2 px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded"
            >
              <svg viewBox="0 0 20 12" className="w-4 h-3" fill="currentColor">
                <rect x="0" y="0" width="3.5" height="12" rx="1.5" />
                <rect x="5.5" y="0" width="3.5" height="12" rx="1.5" />
                <rect x="11" y="0" width="3.5" height="12" rx="1.5" />
                <rect x="16.5" y="0" width="3.5" height="12" rx="1.5" />
              </svg>
              4 columns
            </button>
          </div>
        </ToolbarDropdown>

        <ToolbarButton
          onClick={() => videoInputRef.current?.click()}
          ariaLabel="Insert video"
          tooltip="Insert video"
        >
          <PlayCircle className="w-4 h-4" />
        </ToolbarButton>

          <div className="w-px h-6 bg-gray-300 mx-1" />

        {/* Overflow Menu */}
        <div className="relative">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                ref={overflowButtonRef}
                onClick={() => {
                  if (!overflowButtonRef.current) return;
                  if (!showOverflowMenu) {
                    const rect = overflowButtonRef.current.getBoundingClientRect();
                    setOverflowMenuPosition({
                      top: rect.bottom + window.scrollY + 4,
                      left: rect.left + window.scrollX,
                    });
                  }
                  setShowOverflowMenu((prev) => !prev);
                }}
                className={`inline-flex items-center justify-center h-8 w-8 rounded hover:bg-gray-100 transition-colors ${
                  showOverflowMenu ? "bg-gray-200" : ""
                }`}
                aria-label="More options"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p>More options</p>
            </TooltipContent>
          </Tooltip>
          {showOverflowMenu &&
            createPortal(
              <>
                <div
                  className="fixed inset-0 z-[100]"
                  onClick={() => setShowOverflowMenu(false)}
                />
                <div
                  className="absolute z-[101] bg-white border border-gray-200 rounded-lg shadow-lg px-1 py-1 flex items-center gap-0.5 h-10"
                  style={{
                    top: overflowMenuPosition.top,
                    left: overflowMenuPosition.left - 120,
                    position: "absolute",
                  }}
                >
                  {/* Bulleted List */}
                  <ToolbarButton
                    onClick={() => {
                      execCommand("insertUnorderedList");
                      setShowOverflowMenu(false);
                    }}
                    ariaLabel="Bulleted list"
                    tooltip="Bulleted list"
                  >
                    <ListBulletedIcon />
                  </ToolbarButton>

                  {/* Numbered List */}
                  <ToolbarButton
                    onClick={() => {
                      execCommand("insertOrderedList");
                      setShowOverflowMenu(false);
                    }}
                    ariaLabel="Numbered list"
                    tooltip="Numbered list"
                  >
                    <ListNumberedIcon />
                  </ToolbarButton>

                  {/* Outdent */}
                  <ToolbarButton
                    onClick={() => {
                      if (document.queryCommandEnabled("outdent")) {
                        execCommand("outdent");
                      } else {
                        // Fallback: try to decrease margin/padding
                        const selection = window.getSelection();
                        if (selection && selection.rangeCount > 0) {
                          const range = selection.getRangeAt(0);
                          const container = range.commonAncestorContainer;
                          const element = container.nodeType === 3 ? container.parentElement : container;
                          if (element && element instanceof HTMLElement) {
                            const currentMargin = parseInt(window.getComputedStyle(element).marginLeft) || 0;
                            if (currentMargin > 0) {
                              element.style.marginLeft = `${Math.max(0, currentMargin - 40)}px`;
                              handleContentChange();
                            }
                          }
                        }
                      }
                      setShowOverflowMenu(false);
                    }}
                    ariaLabel="Outdent"
                    tooltip="Outdent"
                  >
                    <OutdentIcon />
                  </ToolbarButton>

                  {/* Indent */}
                  <ToolbarButton
                    onClick={() => {
                      if (document.queryCommandEnabled("indent")) {
                        execCommand("indent");
                      } else {
                        // Fallback: try to increase margin
                        const selection = window.getSelection();
                        if (selection && selection.rangeCount > 0) {
                          const range = selection.getRangeAt(0);
                          const container = range.commonAncestorContainer;
                          const element = container.nodeType === 3 ? container.parentElement : container;
                          if (element && element instanceof HTMLElement) {
                            const currentMargin = parseInt(window.getComputedStyle(element).marginLeft) || 0;
                            element.style.marginLeft = `${currentMargin + 40}px`;
                            handleContentChange();
                          }
                        }
                      }
                      setShowOverflowMenu(false);
                    }}
                    ariaLabel="Indent"
                    tooltip="Indent"
                  >
                    <IndentIcon />
                  </ToolbarButton>

                  {/* Table */}
                  <div className="relative inline-flex items-center">
                    <ToolbarButton
                      onClick={() => {
                        insertTable();
                        setShowOverflowMenu(false);
                      }}
                      ariaLabel="Insert table"
                      className="pr-1"
                      tooltip="Insert table"
                    >
                      <TableIcon />
                    </ToolbarButton>
                    <ChevronDown className="w-3 h-3 text-gray-500 pointer-events-none -ml-1" />
                  </div>

                  {/* Vertical Separator */}
                  <div className="w-px h-8 bg-gray-300 mx-0.5" />

                  {/* Clear Formatting */}
                  <ToolbarButton
                    onClick={() => {
                      // Remove all formatting
                      execCommand("removeFormat");
                      execCommand("unlink"); // Remove links
                      // Also remove inline styles from selection
                      const selection = window.getSelection();
                      if (selection && selection.rangeCount > 0) {
                        const range = selection.getRangeAt(0);
                        if (!range.collapsed) {
                          const contents = range.extractContents();
                          const textNode = document.createTextNode(contents.textContent || "");
                          range.insertNode(textNode);
                          selection.removeAllRanges();
                          const newRange = document.createRange();
                          newRange.selectNodeContents(textNode);
                          newRange.collapse(false);
                          selection.addRange(newRange);
                        }
                      }
                      setShowOverflowMenu(false);
                    }}
                    ariaLabel="Clear formatting"
                    tooltip="Clear formatting"
                  >
                    <ClearFormattingIcon />
                  </ToolbarButton>
                </div>
              </>,
              document.body
            )}
        </div>

        {/* Code View */}
        <div className="ml-auto">
          <ToolbarButton
            onClick={() => {
              if (editorRef.current) {
                const text = editorRef.current.innerText || editorRef.current.textContent || "";
                alert("HTML Code:\n\n" + editorRef.current.innerHTML);
              }
            }}
            ariaLabel="Show HTML"
            tooltip="Show HTML"
          >
            <Code className="w-4 h-4" />
          </ToolbarButton>
        </div>
        </div>
      </TooltipProvider>

      {/* Editor Area */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleContentChange}
        onPaste={handlePaste}
        onMouseUp={updateToolbarState}
        onKeyUp={updateToolbarState}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            if (e.shiftKey) {
              document.execCommand('outdent');
            } else {
              document.execCommand('indent');
            }
            handleContentChange();
            updateToolbarState();
          }
        }}
        onMouseDown={(e) => {
          const target = e.target as HTMLElement;
          if (target.getAttribute("data-remove-media") === "true") {
            e.preventDefault();
            e.stopPropagation();
            const wrapper = target.closest(".rte-media-wrapper");
            if (wrapper) {
              wrapper.parentNode?.removeChild(wrapper);
              setTimeout(() => handleContentChange(), 0);
            }
            return;
          }
          if (target.getAttribute("data-remove-slot") === "true") {
            e.preventDefault();
            e.stopPropagation();
            const cell = target.closest(".rte-grid-cell") as HTMLElement | null;
            const grid = cell?.parentElement;
            if (cell && grid) {
              grid.removeChild(cell);
              const remaining = grid.children.length;
              if (remaining === 0) {
                grid.parentNode?.removeChild(grid);
              } else {
                grid.style.gridTemplateColumns = `repeat(${remaining}, 1fr)`;
              }
              setTimeout(() => handleContentChange(), 0);
            }
            return;
          }
          const slotType = target.getAttribute("data-slot-type");
          if (slotType) {
            e.preventDefault();
            const cell = target.closest("[data-media-slot]") as HTMLElement | null;
            if (cell) {
              mediaSlotRef.current = cell;
              if (slotType === "video") {
                videoInputRef.current?.click();
              } else {
                imageInputRef.current?.click();
              }
            }
            return;
          }
          if (target.tagName === "IMG") {
            const img = target as HTMLImageElement;
            const rect = img.getBoundingClientRect();
            setSelectedImg(img);
            setImgToolbarPos({
              top: rect.top < 55 ? rect.bottom + 6 : rect.top - 46,
              left: rect.left,
            });
            return;
          }
          setSelectedImg(null);
        }}
        className="rich-text-editor min-h-[150px] p-6 focus:outline-none text-sm"
        style={{
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
          lineHeight: "1.5",
          padding: 24,
        }}
        data-placeholder={placeholder}
        suppressContentEditableWarning
      />
      
      {/* Floating image toolbar */}
      {selectedImg && createPortal(
        <div
          data-img-toolbar="true"
          className="z-[200] bg-white border border-gray-200 rounded-lg shadow-lg flex items-center gap-1 px-2 py-1"
          style={{ position: 'fixed', top: imgToolbarPos.top, left: imgToolbarPos.left }}
          onMouseDown={(e) => e.preventDefault()}
        >
          <span className="text-[10px] text-gray-400 pr-1">Size:</span>
          {(['25%', '50%', '75%', '100%'] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => { selectedImg.style.width = w; handleContentChange(); }}
              className={`text-[11px] px-1.5 py-0.5 rounded border transition-colors ${selectedImg.style.width === w ? 'bg-gray-200 border-gray-400 font-semibold' : 'border-gray-200 hover:bg-gray-100'}`}
            >
              {w === '100%' ? 'Full' : w}
            </button>
          ))}
          <div className="w-px h-5 bg-gray-200 mx-1" />
          <button type="button" title="Align left" onClick={() => { selectedImg.style.float = 'none'; selectedImg.style.display = 'block'; selectedImg.style.margin = '4px 0'; handleContentChange(); }} className="h-6 w-6 flex items-center justify-center rounded hover:bg-gray-100">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor"><path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75zm0 5A.75.75 0 0 1 1.75 7h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 1 7.75zM1.75 12a.75.75 0 0 0 0 1.5h12.5a.75.75 0 0 0 0-1.5z"/></svg>
          </button>
          <button type="button" title="Center" onClick={() => { selectedImg.style.float = 'none'; selectedImg.style.display = 'block'; selectedImg.style.margin = '4px auto'; handleContentChange(); }} className="h-6 w-6 flex items-center justify-center rounded hover:bg-gray-100">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor"><path d="M2 2.75A.75.75 0 0 1 2.75 2h10.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 2.75zm2 5A.75.75 0 0 1 4.75 7h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 4 7.75zM2.75 12a.75.75 0 0 0 0 1.5h10.5a.75.75 0 0 0 0-1.5z"/></svg>
          </button>
          <button type="button" title="Float right" onClick={() => { selectedImg.style.float = 'right'; selectedImg.style.display = 'inline'; selectedImg.style.margin = '0 0 8px 8px'; handleContentChange(); }} className="h-6 w-6 flex items-center justify-center rounded hover:bg-gray-100">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor"><path d="M14 2.75A.75.75 0 0 0 13.25 2H.75a.75.75 0 0 0 0 1.5h12.5A.75.75 0 0 0 14 2.75zm0 5A.75.75 0 0 0 13.25 7h-6.5a.75.75 0 0 0 0 1.5h6.5A.75.75 0 0 0 14 7.75zM13.25 12a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1 0-1.5z"/></svg>
          </button>
        </div>,
        document.body
      )}

      {/* Hidden file inputs for media upload */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageFileChange}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleVideoFileChange}
      />

      <style>{`
        [contenteditable][data-placeholder]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
        .hide-scrollbar {
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .rte-media-wrapper {
          position: relative;
          display: inline-block;
          margin: 8px 0;
        }
        .rte-media-wrapper img,
        .rte-media-wrapper video {
          display: block;
          max-width: 100%;
        }
        .rte-media-remove {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: rgba(0,0,0,0.65);
          color: white;
          font-size: 16px;
          font-weight: bold;
          line-height: 22px;
          text-align: center;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.15s;
          z-index: 10;
          pointer-events: all;
          user-select: none;
        }
        .rte-media-wrapper:hover .rte-media-remove {
          opacity: 1;
        }
        .rte-media-remove:hover {
          background: rgba(220,38,38,0.85);
        }
        .rte-slot-remove {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: rgba(0,0,0,0.55);
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          line-height: 1;
          z-index: 10;
          opacity: 0;
          transition: opacity 0.15s;
          pointer-events: all;
          user-select: none;
        }
        .rte-grid-cell:hover .rte-slot-remove {
          opacity: 1;
        }
        .rte-slot-remove:hover {
          background: rgba(220,38,38,0.85);
        }
        .rich-text-editor h1 {
          font-size: 1.75rem;
          font-weight: 600;
          margin: 0.5rem 0;
        }
        .rich-text-editor h2 {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0.5rem 0;
        }
        .rich-text-editor h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0.5rem 0;
        }
        .rich-text-editor h4 {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0.5rem 0;
        }
        .rich-text-editor h5 {
          font-size: 1rem;
          font-weight: 600;
          margin: 0.5rem 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .rich-text-editor h6 {
          font-size: 0.9rem;
          font-weight: 600;
          margin: 0.5rem 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .rich-text-editor blockquote {
          border-left: 2px solid #d1d5db;
          padding-left: 1rem;
          color: #4b5563;
          margin: 0.75rem 0;
          font-style: italic;
        }
        .rich-text-editor table {
          border-collapse: collapse;
          width: 100%;
          margin: 8px 0;
        }
        .rich-text-editor table td,
        .rich-text-editor table th {
          border: 1px solid #d1d5db;
          padding: 8px;
          min-width: 100px;
        }
        .rich-text-editor table th {
          background-color: #f9fafb;
          font-weight: 600;
        }
        .rich-text-editor ul,
        .rich-text-editor ol {
          margin: 0.5rem 0;
          padding-left: 1.5rem;
        }
        .rich-text-editor ul {
          list-style-type: disc;
        }
        .rich-text-editor ol {
          list-style-type: decimal;
        }
        .rich-text-editor li {
          margin: 0.25rem 0;
        }
      `}</style>
    </div>
  );
};

export default RichTextCommentBox;
