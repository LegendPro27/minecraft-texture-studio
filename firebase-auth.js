import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js"

import { getAuth, signInWithPopup,
GoogleAuthProvider } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"

const firebaseConfig = {

apiKey:"YOURKEY",

authDomain:"YOURPROJECT.firebaseapp.com",

projectId:"YOURPROJECT"

}

const app = initializeApp(firebaseConfig)

const auth = getAuth()

const provider = new GoogleAuthProvider()

export function login(){

signInWithPopup(auth,provider)

}