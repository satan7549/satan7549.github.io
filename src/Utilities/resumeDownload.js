import { links } from "../config/site";

export function startResumeDownload() {
  let downloadFrame = document.getElementById("resume-download-frame");

  if (!downloadFrame) {
    downloadFrame = document.createElement("iframe");
    downloadFrame.id = "resume-download-frame";
    downloadFrame.title = "Resume download";
    downloadFrame.hidden = true;
    downloadFrame.setAttribute("aria-hidden", "true");
    document.body.appendChild(downloadFrame);
  }

  downloadFrame.src = links.resumeDownload;
}
