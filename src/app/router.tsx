import { Route, Routes } from 'react-router-dom'
import { MobileShell } from '../components/layout/MobileShell'
import { FeedPage } from '../pages/FeedPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProfilePage } from '../pages/ProfilePage'
import { SearchPage } from '../pages/SearchPage'
import { UploadPage } from '../pages/UploadPage'

export function AppRouter() {
  return (
    <MobileShell>
      <Routes>
        <Route element={<FeedPage />} index />
        <Route element={<SearchPage />} path="search" />
        <Route element={<UploadPage />} path="upload" />
        <Route element={<ProfilePage />} path="profile" />
        <Route element={<ProfilePage />} path="profile/:userId" />
        <Route element={<LoginPage />} path="login" />
        <Route element={<NotFoundPage />} path="*" />
      </Routes>
    </MobileShell>
  )
}
