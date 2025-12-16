import { createAsyncThunk } from "@reduxjs/toolkit";
import { del, get, post } from "../../api";
import {
	CREATE_CHAT,
	CREATE_GROUP_CHAT,
	DELETE_CHAT,
	GET_CHAT_BY_CHAT_ID,
	GET_CHAT_BY_USER_ID,
	GET_CHAT_LIST,
} from "../../utils/apiPaths";

export const createChat = createAsyncThunk(
	"chat/createChat",
	async (data, { rejectWithValue }) => {
		try {
			const response = await post(CREATE_CHAT, data);
			console.log(response,"response ??")
			return response.data;
		} catch (error) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create chat."
			);
		}
	}
);

export const fetchChatList = createAsyncThunk(
	"chat/fetchChatList",
	async (_, { rejectWithValue }) => {
		try {
			const response = await get(GET_CHAT_LIST);
			console.log(response, "response")
			return response.data.data;
		} catch (error) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch chat list."
			);
		}
	}
);

export const fetchChatByUserId = createAsyncThunk(
	"chat/fetchChatByUserId",
	async (userId, { rejectWithValue }) => {
		try {
			const response = await get(`${GET_CHAT_BY_USER_ID}/${userId}`);
			return response.data;
		} catch (error) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch chat by user id."
			);
		}
	}
);

export const fetchChatByChatId = createAsyncThunk(
	"chat/fetchChatByChatId",
	async (chatId, { rejectWithValue }) => {
		try {
			const response = await get(`${GET_CHAT_BY_CHAT_ID}/${chatId}`);
			return response.data;
		} catch (error) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch chat by chat id."
			);
		}
	}
);

export const deleteChat = createAsyncThunk(
	"chat/deleteChat",
	async (chatId, { rejectWithValue }) => {
		try {
			const response = await del(`${DELETE_CHAT}/${chatId}`);
			return { chatId, ...response };
		} catch (error) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete chat."
			);
		}
	}
);

export const createGroupChat = createAsyncThunk(
	"chat/createGroupChat",
	async (data, { rejectWithValue }) => {
		try {
			const response = await post(CREATE_GROUP_CHAT, data);
			return response.data;
		} catch (error) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create group chat."
			);
		}
	}
);
