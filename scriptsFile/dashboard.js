import { getAuth, onAuthStateChanged, signOut } from "./confige.js";

const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    const uid = user.uid;
  } else {
    window.location.replace("index.html");
  }
});

let logOut = async () => {
  await signOut(auth).then(() => {
  }).catch((error) => {
    console.error(error);
  });

};

document.querySelector("#logout").addEventListener("click", () => { logOut() });