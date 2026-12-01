"use client";

import { useAuth } from "@/hooks/use-auth";

function UserAvatar() {
  const { user } = useAuth();

  if (!user) return null;
  
  return (
    <div>UserAvatar</div>
  )
}

export default UserAvatar