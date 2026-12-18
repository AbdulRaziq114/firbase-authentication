import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, signOut, collection, addDoc, db } from "./confige.js";
const auth = getAuth();

onAuthStateChanged(auth, (user) => {
    if (user) {
        const uid = user.uid;
        window.location.replace("dashboard.html");
    }
});
let email = document.querySelector("#email");
let password = document.querySelector("#password");

let adduser = async () => {
    try {
        await addDoc(collection(db, "users"), {
            email: email.value,
            password: password.value,
        });

    } catch (e) {
        console.error("Error adding document: ", e);
    }

};
let logOut = async () => {

    await signOut(auth).then(() => {
    }).catch((error) => {
        console.error(error);
    });

};



let register = async () => {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
        .then((userCredential) => {

            const user = userCredential.user;
            logOut();
            window.location.replace("index.html");


        }
        )
        .catch((error) => {
            console.error(error);
        });
};

let form = document.querySelector("#registerForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    adduser().then(() => register());


});