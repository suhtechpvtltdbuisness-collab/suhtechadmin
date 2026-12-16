"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import { MEDIA_ACCEPT, uploadFiles } from "../../services/media.service";
import { Button } from "../ui";

export function UploadButton({ multiple = true, label = "Upload files", onUploaded, onError }) {
  const input = useRef(null);
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  const upload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    setBusy(true);
    try {
      const uploaded = await uploadFiles(files);
      onUploaded(uploaded);
      toast.success(uploaded.length > 1 ? `${uploaded.length} files uploaded` : "File uploaded");
    } catch (err) {
      (onError || ((x) => toast.error(x.message)))(err);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <>
      <input ref={input} type="file" accept={MEDIA_ACCEPT} multiple={multiple} className="hidden" onChange={upload} />
      <Button type="button" variant="outline" loading={busy} onClick={() => input.current.click()}>
        {!busy && <Upload />} {label}
      </Button>
    </>
  );
}
