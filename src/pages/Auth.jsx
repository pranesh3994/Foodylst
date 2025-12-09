import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Flame, Loader2 } from 'lucide-react'

export default function Auth({ isSignup = false }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const { signIn, signUp } = useAuth()
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            if (isSignup) {
                const { error } = await signUp(email, password, { fullName: name })
                if (error) throw error
                // On signup success, maybe redirect or show message
                navigate('/')
            } else {
                const { error } = await signIn(email, password)
                if (error) throw error
                navigate('/')
            }
        } catch (err) {
            console.error(err)
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-softgrey/30">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-softgrey">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white mb-4">
                        <Flame size={28} fill="currentColor" />
                    </div>
                    <h2 className="text-2xl font-bold text-charcoal">
                        {isSignup ? 'Create an Account' : 'Welcome Back'}
                    </h2>
                    <p className="text-gray-500 mt-2">
                        {isSignup ? 'Start your culinary journey' : 'Login to access your recipes'}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {isSignup && (
                        <div>
                            <label className="block text-sm font-medium text-charcoal mb-1">Full Name</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-2 border border-softgrey rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-charcoal mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-2 border border-softgrey rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-charcoal mb-1">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-2 border border-softgrey rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        {loading && <Loader2 className="animate-spin" size={20} />}
                        {isSignup ? 'Sign Up' : 'Log In'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <Link
                        to={isSignup ? '/login' : '/signup'}
                        className="text-primary font-medium hover:underline"
                    >
                        {isSignup ? 'Log in' : 'Sign up'}
                    </Link>
                </div>
            </div>
        </div>
    )
}
