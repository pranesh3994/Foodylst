import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Vault from './pages/Vault'
import ImportRecipe from './pages/ImportRecipe'
import Generator from './pages/Generator'
import RecipeDetail from './pages/RecipeDetail'
import Feed from './pages/Feed'
import Profile from './pages/Profile'
import Planner from './pages/Planner'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Auth />} />
      <Route path="/signup" element={<Auth isSignup />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="vault" element={<Vault />} />
        <Route path="import" element={<ImportRecipe />} />
        <Route path="generate" element={<Generator />} />
        <Route path="recipe/:id" element={<RecipeDetail />} />
        <Route path="feed" element={<Feed />} />
        <Route path="profile" element={<Profile />} />
        <Route path="planner" element={<Planner />} />
      </Route>
    </Routes>
  )
}

export default App
