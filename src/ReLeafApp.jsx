import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search, Leaf, Plus, BookOpen, Recycle, HeartHandshake, ShieldCheck, SlidersHorizontal, ShoppingBag } from "lucide-react";

const starterListings = [
  {
    id: 1,
    title: "Barron's AP Human Geography Premium",
    subject: "AP Human Geography",
    type: "AP Prep",
    condition: "Like New",
    price: 14,
    school: "Herricks High School",
    seller: "H.K.",
    mode: "Sell",
    note: "Used for one exam season. No major writing inside.",
  },
  {
    id: 2,
    title: "Geometry Regents Review Guide",
    subject: "Geometry",
    type: "Regents Prep",
    condition: "Good",
    price: 8,
    school: "Herricks High School",
    seller: "M.L.",
    mode: "Sell",
    note: "Great for final review and practice questions.",
  },
  {
    id: 3,
    title: "Princeton Review SAT Premium Prep",
    subject: "SAT",
    type: "SAT/ACT",
    condition: "Fair",
    price: 10,
    school: "Manhasset Area",
    seller: "A.S.",
    mode: "Sell",
    note: "Some highlighted pages, still very useful.",
  },
  {
    id: 4,
    title: "AP World History Flashcards Bundle",
    subject: "AP World History",
    type: "AP Prep",
    condition: "Good",
    price: 0,
    school: "Local Pickup",
    seller: "J.R.",
    mode: "Donate",
    note: "Free for a student who needs extra support.",
  },
];

const subjects = ["All", "AP Human Geography", "AP World History", "Geometry", "SAT"];
const types = ["All", "AP Prep", "Regents Prep", "SAT/ACT"];

export default function ReLeafApp() {
  const marketplaceRef = useRef(null);
  const formRef = useRef(null);
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All");
  const [type, setType] = useState("All");
  const [listings, setListings] = useState(starterListings);
  const [form, setForm] = useState({
    title: "",
    subject: "AP Human Geography",
    type: "AP Prep",
    condition: "Good",
    price: "",
    school: "Herricks High School",
    mode: "Sell",
    note: "",
  });

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      const matchesQuery = `${item.title} ${item.subject} ${item.school}`.toLowerCase().includes(query.toLowerCase());
      const matchesSubject = subject === "All" || item.subject === subject;
      const matchesType = type === "All" || item.type === type;
      return matchesQuery && matchesSubject && matchesType;
    });
  }, [query, subject, type, listings]);

  function addListing(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      alert("Please enter a book title.");
      return;
    }
    const newListing = {
      id: Date.now(),
      ...form,
      price: form.mode === "Donate" ? 0 : Number(form.price || 0),
      seller: "You",
    };
    setListings([newListing, ...listings]);
    setForm({
      title: "",
      subject: "AP Human Geography",
      type: "AP Prep",
      condition: "Good",
      price: "",
      school: "Herricks High School",
      mode: "Sell",
      note: "",
    });
    setTimeout(() => marketplaceRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  }

  function requestBook(item) {
    alert(`Demo request sent for: ${item.title}`);
  }

  const donatedCount = listings.filter((x) => x.mode === "Donate").length;
  const savedEstimate = listings.reduce((sum, item) => sum + (item.mode === "Donate" ? 25 : Math.max(0, 25 - item.price)), 0);

  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          <div className="brand">
            <div className="logo"><Leaf size={24} /></div>
            <div>
              <h1>ReLeaf</h1>
              <p>Turn old books into new opportunities.</p>
            </div>
          </div>
          <button className="btn primary" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}>
            <Plus size={16} /> List a Book
          </button>
        </nav>
      </header>

      <main className="main">
        <section className="hero">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="pill"><Recycle size={16} /> Student marketplace for reused study materials</div>
            <h2>Study smarter. <span>Waste less.</span></h2>
            <p className="heroText">
              ReLeaf helps students buy, sell, trade, and donate used AP, Regents, SAT, and ACT prep materials within trusted school communities.
            </p>
            <div className="heroButtons">
              <button className="btn primary large" onClick={() => marketplaceRef.current?.scrollIntoView({ behavior: "smooth" })}>Browse Books</button>
              <button className="btn outline large" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}>Donate Materials</button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <div className="card heroCard">
              <div className="stats">
                <Stat icon={<BookOpen />} value={listings.length} label="Books listed" />
                <Stat icon={<ShoppingBag />} value={`$${savedEstimate}`} label="Estimated savings" />
                <Stat icon={<HeartHandshake />} value={donatedCount} label="Donations" />
              </div>
              <div className="mission">
                <p className="smallTitle">Mission</p>
                <p>Make exam preparation more affordable, sustainable, and accessible by giving every study guide a second life.</p>
              </div>
              <div className="verified">
                <ShieldCheck size={36} />
                <div>
                  <p className="bold">Verified school communities</p>
                  <p>Designed for local, trusted student-to-student exchanges.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section ref={marketplaceRef} className="marketplace">
          <div>
            <div className="filters">
              <div className="searchBox">
                <Search size={16} />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by book, subject, or school..." />
              </div>
              <div className="selects">
                <SlidersHorizontal size={16} />
                <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                  {subjects.map((x) => <option key={x}>{x}</option>)}
                </select>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  {types.map((x) => <option key={x}>{x}</option>)}
                </select>
              </div>
            </div>

            <div className="listingGrid">
              {filtered.map((item) => (
                <div key={item.id} className="card listing">
                  <div className="listingTop">
                    <div className="bookIcon"><BookOpen size={24} /></div>
                    <span className={`tag ${item.mode === "Donate" ? "donate" : ""}`}>{item.mode}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="note">{item.note}</p>
                  <div className="badges">
                    <Badge>{item.subject}</Badge>
                    <Badge>{item.type}</Badge>
                    <Badge>{item.condition}</Badge>
                  </div>
                  <div className="listingBottom">
                    <div>
                      <p>{item.school}</p>
                      <p>Seller: {item.seller}</p>
                    </div>
                    <div className="priceBlock">
                      <p className="price">{item.price === 0 ? "Free" : `$${item.price}`}</p>
                      <button className="btn small" onClick={() => requestBook(item)}>Request</button>
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && <p className="empty">No books match your search yet. Try another filter.</p>}
            </div>
          </div>

          <div ref={formRef} className="card formCard">
            <h3>List a book</h3>
            <p className="note">Create a sample listing for the prototype.</p>
            <form onSubmit={addListing}>
              <input placeholder="Book title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                {subjects.filter(x => x !== "All").map((x) => <option key={x}>{x}</option>)}
              </select>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {types.filter(x => x !== "All").map((x) => <option key={x}>{x}</option>)}
              </select>
              <div className="twoCol">
                <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })}>
                  <option>Like New</option>
                  <option>Good</option>
                  <option>Fair</option>
                </select>
                <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
                  <option>Sell</option>
                  <option>Donate</option>
                  <option>Trade</option>
                </select>
              </div>
              {form.mode !== "Donate" && (
                <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              )}
              <input placeholder="School or pickup area" value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })} />
              <textarea placeholder="Short note about condition" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
              <button className="btn primary full" type="submit">Add Listing</button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ icon, value, label }) {
  return (
    <div className="stat">
      <div>{icon}</div>
      <p className="statValue">{value}</p>
      <p>{label}</p>
    </div>
  );
}

function Badge({ children }) {
  return <span className="badge">{children}</span>;
}
