import { LogOut, User } from "lucide-react"
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

const ProfileDropdown = ({ setOpenMenu }: { setOpenMenu: (openMenu: boolean) => void }) => {
    const { logout } = useAuthContext();
    const navigate = useNavigate();

    const handleProfileClick = () => {
        navigate('/profile');
        setOpenMenu(false);
    };

    const handleLogout = () => {
        logout();
        setOpenMenu(false);
    };

    return (
        <div
            className='absolute right-0 mt-2 w-48 bg-white border border-gray-200 
            rounded-lg shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200'
            role="menu"
        >
            <div className='px-4 py-2 border-b border-gray-100'>
                <p className='text-sm font-medium text-gray-900'>Welcome Back</p>
            </div>
            <button
                onClick={handleProfileClick}
                className='w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors'
                role="menuitem"
            >
                <User size={18} />
                <span className='text-sm'>Profile</span>
            </button>
            <button
                onClick={handleLogout}
                className='w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors'
                role="menuitem"
            >
                <LogOut size={18} />
                <span className='text-sm'>Logout</span>
            </button>
        </div>
    )
}

export default ProfileDropdown