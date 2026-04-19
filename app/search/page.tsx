export default function Search({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q ?? "";
  const products = [
        { name: "Primary Care", desc: "Annual physicals, preventive screening, vaccinations, and chronic disease management." },
    { name: "Cardiology", desc: "Echocardiography, stress testing, cath lab, and electrophysiology services." },
    { name: "Orthopedic Surgery", desc: "Joint replacement, sports medicine, and complex spine surgery." },
    { name: "Women's Health", desc: "Obstetrics, gynecology, maternal-fetal medicine, and menopause management." },
    { name: "Behavioral Health", desc: "Therapy, psychiatry, and substance-use treatment — in-person and virtual." },
    { name: "Pediatrics", desc: "Well-child visits, pediatric specialty care, and adolescent medicine." }
  ];
  const filtered = q ? products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.desc.toLowerCase().includes(q.toLowerCase())) : products;

  return (
    <>
      <h1>Our Services</h1>
      <p style={{ color: "#5d7a7f", fontStyle: "italic", maxWidth: 680 }}>
        Primary, specialty, and urgent care from one connected network.
      </p>

      <form method="get" style={{ margin: "2rem 0" }}>
        <input name="q" defaultValue={q} placeholder="Search specialties, conditions, and locations..." style={{ width: "70%", marginRight: "0.5rem" }} />
        <button type="submit">Search</button>
      </form>

      {q && (
        <div className="card" style={{ background: "#dcecef", borderTop: "3px solid #e29578" }}>
          <p style={{ margin: 0, color: "#5d7a7f" }}>
            Showing results for: <strong><span dangerouslySetInnerHTML={{ __html: q }} /></strong>
          </p>
        </div>
      )}

      <div>
        {filtered.map((p) => (
          <div key={p.name} className="card">
            <h3 style={{ margin: "0 0 0.5rem" }}>{p.name}</h3>
            <p style={{ margin: 0, color: "#5d7a7f" }}>{p.desc}</p>
            <p style={{ marginTop: "0.75rem", marginBottom: 0 }}>
              <a href="#">Learn more →</a>
            </p>
          </div>
        ))}
        {filtered.length === 0 && <p style={{ color: "#5d7a7f", fontStyle: "italic" }}>No results matched your search.</p>}
      </div>
    </>
  );
}
