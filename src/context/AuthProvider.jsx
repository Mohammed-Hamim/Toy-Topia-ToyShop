import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase/firebase.config';



export const AuthContext = createContext();




const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [resetEmail, setResetEmail] = useState('')

    //Function for  Registration
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // Function for Log in
    const logInUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }
    // function for log out
    const LogOut = () => {
        return signOut(auth)
    }

    // Login with google 
    const LogInWithGoogle = (googleProvider) => {
        return signInWithPopup(auth, googleProvider)

    }


    // update user profile
    const updateUserProfile = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData)
    }


    // Reset password 
    const ResetPassword = (email) => {
        return sendPasswordResetEmail(auth, email)
    }



    // observer 
    useEffect(() => {
        setLoading(true)
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setLoading(false)
        })
        return () => {
            unsubscribe()
        }

    }, [])

    const authInfo = {
        user,
        createUser,
        setUser,
        logInUser,
        loading,
        setLoading,
        LogOut,
        LogInWithGoogle,
        updateUserProfile,
        ResetPassword,
        resetEmail,
        setResetEmail
    }

    return <AuthContext value={authInfo}>{children}</AuthContext>

};

export default AuthProvider;