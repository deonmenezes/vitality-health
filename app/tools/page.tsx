"use client";
import { useState } from "react";

export default function Tools() {
  const [host, setHost] = useState("mychart.vitalityhealth.example");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    const res = await fetch(`/api/ping?host=${encodeURIComponent(host)}`);
    setOut(await res.text());
    setLoading(false);
  }

  return (
    <>
      <h1>Patient Help</h1>
      <p style={{ color: "#5d7a7f", fontStyle: "italic", maxWidth: 680 }}>
        We're here to help with appointments, billing, and technical questions.
      </p>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>MyChart Reachability</h3>
        <p style={{ color: "#5d7a7f", fontSize: "0.95rem" }}>
          Verify that MyChart is reachable from your location.
        </p>
        <label>Hostname</label>
        <input value={host} onChange={(e) => setHost(e.target.value)} style={{ width: "70%", marginRight: "0.5rem" }} />
        <button onClick={run} disabled={loading}>{loading ? "Checking…" : "Check"}</button>
        {out && <pre style={{ marginTop: "1rem" }}>{out}</pre>}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Talk to a Human</h3>
        <table>
          <tbody>
                        <tr><th>Appointments</th><td>1-800-VITALITY (Mon–Fri, 7am–7pm)</td></tr>
            <tr><th>Nurse Hotline</th><td>1-800-VH-NURSE (24/7)</td></tr>
            <tr><th>Billing Questions</th><td>1-800-VH-BILLS</td></tr>
            <tr><th>Email</th><td>help@vitalityhealth.example</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
