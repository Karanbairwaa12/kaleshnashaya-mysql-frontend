import { useUser } from "../../context/userContext";
const Home = () => {
  const {user} = useUser()
  return (
    <div className="flex h-screen bg-black text-white">
      {/* Sidebar */}
      <div className="w-80 border-r border-[#1a1a1a] flex flex-col">
        {/* User Profile */}
        
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
      </div>
    </div>
  )
}

export default Home