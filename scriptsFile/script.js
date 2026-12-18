import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from "./confige.js";
const auth = getAuth();
const provider = new GoogleAuthProvider();

onAuthStateChanged(auth, (user) => {
  if (user) {
    const uid = user.uid;
    window.location.replace("dashboard.html");
  }
});



let signin = async () => {
  let email = document.querySelector("#email");
  let password = document.querySelector("#password");
  await signInWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {

      const user = userCredential.user;
    })
    .catch((error) => {
      console.error(error);
      console.error(error);
    });

};
let form = document.querySelector("#loginForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  signin();
});


let googlesignin = async () => {

  await signInWithPopup(auth, provider)
    .then((result) => {
      // This gives you a Google Access Token. You can use it to access the Google API.
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;
      // The signed-in user info.
      const user = result.user;
      // IdP data available using getAdditionalUserInfo(result)
      // ...
    }).catch((error) => {
      console.error(error);
    });
};
document.querySelector("#googleLogin").addEventListener("click", () => { googlesignin() });
