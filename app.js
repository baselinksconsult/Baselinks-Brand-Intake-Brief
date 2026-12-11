const form = document.querySelector("#brief");
const confirmation = document.querySelector("#ok");

document.querySelector("#download-answers").addEventListener("click", downloadAnswers);
document.querySelector("#print-answers").addEventListener("click", () => window.print());

function downloadAnswers() {
  const formData = new FormData(form);
  const lines = ["BASELINKS BRAND INTAKE BRIEF", ""];

  form.querySelectorAll(".s").forEach((section) => {
    const heading = section.querySelector("h2").textContent.trim().toUpperCase();
    lines.push(`== ${heading} ==`);

    section.querySelectorAll("label.f").forEach((label) => {
      const field = label.querySelector("input, textarea");
      const name = label.querySelector(".l").textContent.trim();
      lines.push(`${name}: ${field.value || "-"}`);
    });

    if (section.querySelector(".cbs")) {
      const selected = [...section.querySelectorAll('input[type="checkbox"]:checked')].map(
        (checkbox) => checkbox.value,
      );
      lines.push(`Selected: ${selected.join(", ") || "-"}`);
    }

    lines.push("");
  });

  const signer = formData.get("sig_name") || "-";
  const signedDate = formData.get("sig_date") || "-";
  const businessName = formData.get("name") || "Brief";
  lines.push(`Signed: ${signer}  Date: ${signedDate}`, "");

  const downloadUrl = URL.createObjectURL(
    new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }),
  );
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = `Brand-Intake-${businessName.replace(/\W+/g, "-")}.txt`;
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);

  confirmation.style.display = "block";
}
