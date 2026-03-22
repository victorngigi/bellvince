"use client";

import { useRef, useState } from "react";
import { FileText, Upload } from "lucide-react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { InputField, SelectField, TextareaField } from "@/components/ui/field";
import { cn } from "@/lib/utils";

export interface QuoteFormProps {
  action: (formData: FormData) => void | Promise<void>;
  categories: string[];
}

function SubmitButton(): React.JSX.Element {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={pending}>
      {pending ? "Submitting..." : "Request a Quote"}
    </Button>
  );
}

export function QuoteForm({ action, categories }: QuoteFormProps): React.JSX.Element {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  const syncFiles = (files: FileList | null) => {
    if (!files) {
      setSelectedFiles([]);
      return;
    }

    setSelectedFiles(Array.from(files).map((file) => file.name));
  };

  const handleFileSelection = (files: FileList | null) => {
    if (!files || !fileInputRef.current) {
      syncFiles(files);
      return;
    }

    const transfer = new DataTransfer();
    Array.from(files).forEach((file) => transfer.items.add(file));
    fileInputRef.current.files = transfer.files;
    syncFiles(transfer.files);
  };

  return (
    <form action={action} encType="multipart/form-data" className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <InputField id="name" name="name" label="Name" autoComplete="name" required />
        <InputField
          id="companyName"
          name="companyName"
          label="Company Name"
          autoComplete="organization"
          required
        />
        <InputField
          id="email"
          name="email"
          type="email"
          label="Official Email"
          autoComplete="email"
          required
        />
        <InputField
          id="phone"
          name="phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          required
        />
      </div>

      <SelectField id="category" name="category" label="Supply Category" defaultValue="" required>
        <option value="" disabled className="bg-slate-900 text-stone-400">
          Select a supply category
        </option>
        {categories.map((category) => (
          <option key={category} value={category} className="bg-slate-900 text-white">
            {category}
          </option>
        ))}
      </SelectField>

      <TextareaField
        id="request"
        name="request"
        label="Request Details"
        placeholder="Share the items, quantities, delivery timelines, and any procurement requirements."
        required
      />

      <div className="space-y-2">
        <label htmlFor="attachment" className="block text-sm font-medium text-stone-100">
          File Upload
        </label>
        <div
          className={cn(
            "panel-muted rounded-[28px] border border-dashed p-6 transition sm:p-8",
            dragActive ? "border-amber-400/60 bg-amber-400/10" : "border-white/10"
          )}
          onDragOver={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setDragActive(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            setDragActive(false);
            handleFileSelection(event.dataTransfer.files);
          }}
        >
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-3 text-amber-300">
                <Upload className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <p className="text-base font-semibold text-white">
                  Drag and drop official LPOs here
                </p>
                <p className="text-sm leading-7 text-stone-300">
                  Upload procurement documents for faster review. Supported formats: PDF, DOC,
                  DOCX, JPG, PNG.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              Choose file
            </Button>
          </div>

          <input
            ref={fileInputRef}
            id="attachment"
            name="attachment"
            type="file"
            className="sr-only"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={(event) => handleFileSelection(event.target.files)}
          />

          <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 text-amber-300" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-stone-100">Selected file</p>
                <p className="text-sm text-stone-400" aria-live="polite">
                  {selectedFiles.length > 0
                    ? selectedFiles.join(", ")
                    : "No file selected yet. This field is optional."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone-400">
          Your RFQ is routed to a demo Server Action for this frontend build.
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}

