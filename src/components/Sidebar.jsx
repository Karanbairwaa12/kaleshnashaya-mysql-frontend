import React, { useState, useRef, useEffect } from "react";
import { Search, Plus, Settings } from "lucide-react";
import SettingsMenu from "./SettingsMenu";
import { useSocket } from "../context/SocketContext";
import { useUser } from "../context/userContext";
import { useDispatch, useSelector } from "react-redux";
import { fetchChatByUserId, fetchChatList } from "../features/chat/chatThunk";
import { formatDate } from "../utils/dateForater";
import { setCurrentChat } from "../features/chat/chatSlice";

const Sidebar = () => {
	const dispatch = useDispatch();	
	const { connected } = useSocket();
	const { user } = useUser();
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const menuRef = useRef();

	const {chats, currentChat} = useSelector(state => state.chat)
	console.log(chats, "letsHaveChats")

	// Close popup when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (menuRef.current && !menuRef.current.contains(event.target)) {
				setIsMenuOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	// Example chat list data
	// const chats = [
	// 	{
	// 		id: 1,
	// 		name: "Jane Smith",
	// 		avatar: "/placeholder.svg",
	// 		lastMessage: "Hey! How are you?",
	// 		time: "12:45 PM",
	// 		unread: 2,
	// 		online: true,
	// 	},
	// 	{
	// 		id: 2,
	// 		name: "Michael Johnson",
	// 		avatar: "/abstract-geometric-shapes.png",
	// 		lastMessage: "Let’s catch up tomorrow.",
	// 		time: "11:10 AM",
	// 		unread: 0,
	// 		online: false,
	// 	},
	// ];

	const handleSelectChat = (data) => {
		if(currentChat?._id === data?._id)
			return;
		dispatch(setCurrentChat(data))
	}

	useEffect(() => {
		const handleFetchChatListByUserId = async () => {
			if (user) {
				try {
					const result = await dispatch(fetchChatList());
					const val = result?.payload?.chats
					console.log(val, "vallll")
					if(val && val.length > 0) {
						dispatch(setCurrentChat(val[0]))
					}
					console.log(result, "result")
				} catch (err) {
					console.log("no error", err)
				}
			}
		};

		handleFetchChatListByUserId();
	}, []);

	return (
		<div className="w-80 border-r border-[#1a1a1a] flex flex-col relative bg-black">
			{/* User Info */}
			<div className="p-4 border-b border-[#1a1a1a] relative" ref={menuRef}>
				<div className="flex items-center gap-3">
					{/* Avatar */}
					<div className="relative">
						<div className="h-10 w-10 rounded-full overflow-hidden bg-[#fe9900] flex items-center justify-center text-black font-bold relative">
							<img
								src="/abstract-geometric-shapes.png"
								alt="User Avatar"
								className="h-full w-full object-cover"
							/>
							<span className="absolute">ME</span>
						</div>

						{/* ✅ Green dot only when socket is connected */}
						{connected && (
							<span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-black"></span>
						)}
					</div>
					<div className="flex-1">
						<h3 className="font-medium text-white">{user?.name}</h3>
						<p className="text-sm text-[#cccccc]">
							{connected ? "Online" : "Offline"}
						</p>
					</div>

					{/* Settings Button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className="p-2 text-[#cccccc] hover:text-[#fe9900] hover:bg-[#1a1a1a] rounded relative">
						<Settings className="h-4 w-4" />
					</button>
				</div>

				{/* Popup Menu */}
				<SettingsMenu
					isOpen={isMenuOpen}
					onClose={() => setIsMenuOpen(false)}
				/>
			</div>

			{/* Search */}
			<div className="p-4">
				<div className="relative">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#cccccc]" />
					<input
						type="text"
						placeholder="Search chats..."
						className="pl-10 w-full py-2 rounded-md bg-[#1a1a1a] border border-[#1a1a1a] text-white placeholder:text-[#cccccc] focus:border-[#fe9900] focus:ring-[#fe9900] outline-none"
					/>
				</div>
			</div>

			{/* Chats List */}
			<div className="flex-1 overflow-y-auto">
				 {chats?.chats && chats?.chats?.map((chat) => (
					<div
						key={chat._id}
						className="p-4 cursor-pointer hover:bg-[#1a1a1a] transition-colors flex items-center gap-3"
						onClick={() => handleSelectChat(chat)}
						>
						{/* Chat Avatar with online dot */}
						<div className="relative">
							<div className="h-12 w-12 rounded-full overflow-hidden bg-[#fe9900] flex items-center justify-center text-black font-bold">
								<img
									src={chat.participants[0].avatar}
									alt={chat.participants[0].name}
									className="h-full w-full object-cover"
								/>
								<span>
									{chat.participants[0].name
										.split(" ")
										.map((n) => n[0])
										.join("")}
								</span>
							</div>
							{chat.participants[0].online && (
								<span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-black"></span>
							)}
						</div>

						{/* Chat Info */}
						<div className="flex-1 min-w-0">
							<div className="flex items-center justify-between">
								<h4 className="font-medium text-white truncate">{chat.participants[0].name}</h4>
								<span className="text-xs text-[#cccccc]">{formatDate(chat.lastMessage.createdAt)}</span>
							</div>
							<p className="text-sm text-[#cccccc] truncate">
								{chat.lastMessage.content}
							</p>
						</div>

						{/* Unread Count */}
						{chat.userSettings?.unreadCount > 0 && (
							<div className="bg-[#fe9900] text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
								{chat.userSettings?.unreadCount}
							</div>
						)}
					</div>
				))}
			</div>

			{/* New Chat Button */}
			<div className="absolute bottom-6 right-6">
				<button className="h-14 w-14 flex items-center justify-center rounded-full bg-[#fe9900] hover:bg-[#e5890a] text-black shadow-lg">
					<Plus className="h-6 w-6" />
				</button>
			</div>
		</div>
	);
};

export default Sidebar;
