import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabaseClient'
import { Loader2, LogOut, User } from 'lucide-react'

export default function Profile() {
    const { user, signOut } = useAuth()
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [name, setName] = useState('')
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        if (user) {
            getProfile()
        }
    }, [user])

    async function getProfile() {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single()

            if (error && error.code !== 'PGRST116') {
                throw error
            }

            if (data) {
                setProfile(data)
                setName(data.name || '')
            }
        } catch (error) {
            console.error('Error loading user data!', error)
        } finally {
            setLoading(false)
        }
    }

    async function updateProfile() {
        try {
            setSaving(true)
            const updates = {
                id: user.id,
                name,
                updated_at: new Date(),
            }

            const { error } = await supabase.from('profiles').upsert(updates)

            if (error) throw error
            alert('Profile updated!')
        } catch (error) {
            alert('Error updating the data!')
            console.error(error)
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center p-12">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto p-8">
            <h1 className="text-3xl font-bold text-charcoal mb-8">Profile Settings</h1>

            <div className="bg-white rounded-2xl border border-softgrey p-8 shadow-sm">
                <div className="flex items-center gap-6 mb-8 border-b border-softgrey pb-8">
                    <div className="w-20 h-20 bg-softgrey rounded-full flex items-center justify-center text-gray-500">
                        {/* Fallback avatar if no image */}
                        <User size={40} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-charcoal">{user?.email}</h2>
                        <p className="text-gray-500 text-sm">Member since {new Date(user?.created_at).getFullYear()}</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-charcoal mb-2">Display Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 border border-softgrey rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="Chef Ramsey"
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            onClick={updateProfile}
                            disabled={saving}
                            className="flex-1 bg-primary text-white font-medium py-2.5 rounded-xl hover:bg-primary/90 transition-colors flex justify-center items-center gap-2"
                        >
                            {saving && <Loader2 className="animate-spin" size={16} />}
                            Save Changes
                        </button>
                        <button
                            onClick={() => signOut()}
                            className="px-6 py-2.5 bg-red-50 text-red-600 font-medium rounded-xl hover:bg-red-100 transition-colors flex items-center gap-2"
                        >
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
