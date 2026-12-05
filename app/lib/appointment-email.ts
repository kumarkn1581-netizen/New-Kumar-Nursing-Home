import { clinic, type AppointmentDetails } from "./visits";

export async function sendAppointmentEmail(id: string, details: AppointmentDetails) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return false;

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New appointment request ${id}`,
      from_name: clinic.name,
      "Appointment ID": id,
      "Patient name": details.name,
      "Mobile number": `+91 ${details.phone}`,
      "Visit type": details.visitType,
      "Preferred date": details.date,
      "Preferred time (IST)": details.time,
    }),
  });

  return response.ok && (await response.json())?.success === true;
}
