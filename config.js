// Firebase 設定（不是密碼，放在網頁裡是正常的）
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD8X-9WgJgcoY0vbag3B6CTpB_PxTRDmTA",
  authDomain: "tochu-selects.firebaseapp.com",
  projectId: "tochu-selects",
  storageBucket: "tochu-selects.firebasestorage.app",
  messagingSenderId: "1058819538766",
  appId: "1:1058819538766:web:438edcbb3849c4a0e7281f"
};
// 能使用的人：Google 帳號 email 的 SHA-256（小寫後計算）→ 網站上顯示的名字
// 用雜湊是為了網站放在公開的 GitHub 時，不會直接露出你們的 email。
// 真正擋人的是 Firebase 的安全規則（firestore.rules），要一起改。
export const MEMBERS = {
  "ce2d29ce75cd7ffc5dc32d0326c18f02ec82339e0f2a5956423db64865dd7f2e": "佳文",
  "6c1c38ba1e85790277cd59e8ca517dc1a77f49cd3880c227979e6987dc00e61d": "瑀恩",
  "1de1f1a1758df753af9248e57b8cd62741952f65ecb8e0ec552ea533a9f12546": "佳文"
};
