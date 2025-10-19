"use client";
import { useAuth } from '@/context/AuthContext';
import UserDetailsDialog from './UserDetailsDialog';

export default function UserDetailsDialogWrapper() {
  const { user, showUserDetailsDialog, handleUserDetailsComplete } = useAuth();

  return (
    <UserDetailsDialog
      user={user}
      isOpen={showUserDetailsDialog}
      onComplete={handleUserDetailsComplete}
    />
  );
}
