import { useCallback, useState } from "react";
import { Upload, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
  error?: string;
}

export default function FileUpload({ onFileSelect, selectedFile, error }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string>("");

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      validateAndSetFile(file);
    }
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      validateAndSetFile(files[0]);
    }
  }, []);

  const validateAndSetFile = (file: File) => {
    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!validTypes.includes(file.type)) {
      setValidationError("Invalid file type. Only PDF, DOC, and DOCX files are allowed.");
      onFileSelect(null);
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setValidationError("File size exceeds 5MB limit. Please choose a smaller file.");
      onFileSelect(null);
      return;
    }

    setValidationError("");
    onFileSelect(file);
  };

  const handleRemove = () => {
    setValidationError("");
    onFileSelect(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const displayError = error || validationError;

  return (
    <div className="space-y-2">
      <input
        type="file"
        id="resume-upload"
        className="hidden"
        accept=".pdf,.doc,.docx"
        onChange={handleFileInput}
        data-testid="input-file-hidden"
      />
      
      {!selectedFile ? (
        <label
          htmlFor="resume-upload"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            flex flex-col items-center justify-center min-h-32 px-6 py-8
            border-2 border-dashed rounded-lg cursor-pointer
            transition-colors
            ${isDragging 
              ? 'border-primary bg-primary/5' 
              : displayError
                ? 'border-destructive'
                : 'border-input hover:border-primary/50 hover-elevate'
            }
          `}
          data-testid="label-file-upload"
        >
          <Upload className={`h-10 w-10 mb-3 ${isDragging ? 'text-primary' : displayError ? 'text-destructive' : 'text-muted-foreground'}`} />
          <p className="text-base font-medium mb-1" data-testid="text-upload-instruction">
            Drop your resume here or click to browse
          </p>
          <p className="text-sm text-muted-foreground" data-testid="text-file-types">
            PDF, DOC, DOCX (Max 5MB)
          </p>
        </label>
      ) : (
        <div 
          className="flex items-center justify-between p-4 border rounded-lg bg-muted/30"
          data-testid="div-selected-file"
        >
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <FileText className="h-5 w-5 text-primary shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate" data-testid="text-filename">
                {selectedFile.name}
              </p>
              <p className="text-xs text-muted-foreground" data-testid="text-filesize">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleRemove}
            className="shrink-0"
            data-testid="button-remove-file"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}
      
      {displayError && (
        <p className="text-sm text-destructive" data-testid="text-error">
          {displayError}
        </p>
      )}
    </div>
  );
}
