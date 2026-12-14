// Sends every result to Firestore. Unsent ones are retried the next time the site opens.
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const PEND = "ecg_pending";
const pending = () => JSON.parse(localStorage.getItem(PEND) || "[]");
const setPending = a => localStorage.setItem(PEND, JSON.stringify(a));
function send(r) {
  const copy = JSON.stringify(r);
  db.collection("results").doc(String(r.id)).set(JSON.parse(copy))
    .then(() => setPending(pending().filter(id => id != r.id)))
    .catch(e => console.warn("Result not saved online:", e.message));
}
function cloudSave(r) { setPending([...new Set([...pending(), r.id])]); send(r); }
addEventListener("load", () => load().filter(r => pending().includes(r.id)).forEach(send));
