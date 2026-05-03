import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaWallet } from 'react-icons/fa';
import api from '../services/api';

export default function Login() {
    const { loginWithGoogle, currentUser } = useAuth();
    const navigate = useNavigate();

    // Redirect to dashboard if already logged in
    React.useEffect(() => {
        if (currentUser) {
            navigate('/');
        }
    }, [currentUser, navigate]);

    const handleLogin = async () => {
        try {
            await loginWithGoogle();
            // Call the backend login route just to make sure user is created in MongoDB
            await api.post('/auth/login');
            navigate('/');
        } catch (error) {
            console.error('Failed to login', error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-white/20 w-full max-w-md text-center">
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg transform transition hover:scale-105">
                        <FaWallet className="text-white text-4xl" />
                    </div>
                </div>
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 mb-2">Finance Tracker</h1>
                <p className="text-gray-300 mb-8 font-medium">Manage your wealth intelligently</p>
                
                <button 
                    onClick={handleLogin}
                    className="w-full group flex items-center justify-center gap-4 bg-white hover:bg-gray-50 text-gray-800 font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl"
                >
                    <FcGoogle className="text-3xl group-hover:scale-110 transition-transform" />
                    <span className="text-lg">Sign in with Google</span>
                </button>

                <div className="mt-8 text-sm text-gray-400">
                    Secure & fast login powered by Firebase Auth
                </div>
            </div>
        </div>
    );
}
