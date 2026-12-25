import { apiUrl } from "@/lib/api";
import { useEffect } from "react";

export interface Applicant {
  id: string;
  name: string;
  cv_name?: string;
}

/** A full screen view of one applicant's CV. */
export function CvPreview({ applicant, onClose }: { applicant: Applicant; onClose: () => void }) {
  const url = apiUrl(`/api/admin/applications/${applicant.id}/cv`);
  const isPdf = /\.pdf$/i.test(applicant.cv_name ?? "");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div className="admin-modal admin-cv" role="dialog" aria-modal="true" aria-label={`CV of ${applicant.name}`} onClick={(event) => event.stopPropagation()}>
        <div className="admin-modal-header">
          <h2>{applicant.name}</h2>
          <button type="button" className="admin-modal-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="admin-modal-body" data-lenis-prevent>
          {isPdf ? (
            <iframe src={`${url}?inline=1#navpanes=0&view=FitH`} title={`CV of ${applicant.name}`} />
          ) : (
            <p className="admin-empty">Word files cannot be previewed in the browser. Please download the file.</p>
          )}
        </div>
        <div className="admin-modal-footer">
          <a className="admin-primary" href={url}>
            Download CV
          </a>
        </div>
      </div>
    </div>
  );
}
