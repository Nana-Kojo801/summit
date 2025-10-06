import { useAuth } from "@/providers/auth-provider"
import type { User } from "@/types"

const useUser = () => {
    const { user } = useAuth()

    return user as User
}

export default useUser