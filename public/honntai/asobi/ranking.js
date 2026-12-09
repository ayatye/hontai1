// 荘園ころころ：みんなのランキング（Firestore の korokoro_ranking コレクション）
// korokoro.js からは window.KoroRank.top10() / submit(name, score, maxLv) で使う。
// 書き込みには Firebase コンソールの Firestore ルールに korokoro_ranking の許可が必要（CLAUDE.md 参照）。
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const db = getFirestore(
  initializeApp({
    apiKey: "AIzaSyCeDWwlVCPrZIZhGoxuAsuvOD3XwvbBM7o",
    authDomain: "daigoroku-website.firebaseapp.com",
    projectId: "daigoroku-website",
    storageBucket: "daigoroku-website.appspot.com",
    messagingSenderId: "405763623042",
    appId: "1:405763623042:web:4371ab95c7b31d341d8c9b",
  })
);
const ref = collection(db, "korokoro_ranking");

async function top10() {
  const snap = await getDocs(query(ref, orderBy("score", "desc"), limit(10)));
  return snap.docs.map((d) => {
    const v = d.data();
    return { id: d.id, name: String(v.name || "名無し"), score: Number(v.score) || 0, maxLv: Number(v.maxLv) || 0 };
  });
}

async function submit(name, score, maxLv) {
  const doc = await addDoc(ref, {
    name: String(name).slice(0, 12),
    score: Math.floor(score),
    maxLv: Math.floor(maxLv),
    createdAt: serverTimestamp(),
  });
  return doc.id;
}

window.KoroRank = { top10, submit };
document.dispatchEvent(new Event("koro-rank-ready"));
