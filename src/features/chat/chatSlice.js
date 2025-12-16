import { createSlice } from "@reduxjs/toolkit";
import {
	createChat,
	createGroupChat,
	deleteChat,
	fetchChatByChatId,
	fetchChatByUserId,
	fetchChatList,
} from "./chatThunk";

const chatSlice = createSlice({
	name: "chat",
	initialState: {
		chats: [],
		currentChat: null,
		loading: false,
		error: null,
	},
	reducers: {
		clearChatError: (state) => {
			state.error = null;
		},
		setCurrentChat: (state, action) => {
			state.currentChat = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchChatList.pending, (state) => {
				state.loading = true;
			})
			.addCase(fetchChatList.fulfilled, (state, action) => {
				state.loading = false;
				state.chats = action.payload;
			})
			.addCase(fetchChatList.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})

			.addCase(fetchChatByChatId.pending, (state) => {
				state.loading = true;
			})
			.addCase(fetchChatByChatId.fulfilled, (state, action) => {
				state.loading = false;
				state.currentChat = action.payload;
			})
			.addCase(fetchChatByChatId.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})

			.addCase(fetchChatByUserId.pending, (state) => {
				state.loading = true;
			})
			.addCase(fetchChatByUserId.fulfilled, (state, action) => {
				state.loading = false;
				state.currentChat = action.payload;
			})
			.addCase(fetchChatByUserId.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})

			.addCase(createChat.pending, (state) => {
				state.loading = true;
			})
			.addCase(createChat.fulfilled, (state, action) => {
				state.loading = false;
				state.chats.push(action.payload);
			})
			.addCase(createChat.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})

			.addCase(deleteChat.pending, (state) => {
				state.loading = true;
			})
			.addCase(deleteChat.fulfilled, (state, action) => {
				state.loading = false;
				state.chats = state.chats.filter(
					(c) => c._id !== action.payload.chatId
				);
			})
			.addCase(deleteChat.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})

			.addCase(createGroupChat.pending, (state) => {
				state.loading = true;
			})
			.addCase(createGroupChat.fulfilled, (state, action) => {
				state.loading = false;
				state.chats.push(action.payload);
			})
			.addCase(createGroupChat.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const { clearChatError, setCurrentChat } = chatSlice.actions;

export default chatSlice.reducer;
