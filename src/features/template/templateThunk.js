// src/features/template/templateThunk.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import { get, post, put, del } from "../../api";

// Base path for template endpoints
const TEMPLATE_BASE = "/templates";

// Get all templates
export const getAllTemplates = createAsyncThunk(
  "template/getAllTemplates",
  async (_, { rejectWithValue }) => {
    try {
      const response = await get(TEMPLATE_BASE);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch templates"
      );
    }
  }
);

// Create new template
export const createTemplate = createAsyncThunk(
  "template/createTemplate",
  async (templateData, { rejectWithValue }) => {
    try {
      const response = await post(TEMPLATE_BASE, templateData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create template"
      );
    }
  }
);

// Get template by ID
export const getTemplateById = createAsyncThunk(
  "template/getTemplateById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await get(`${TEMPLATE_BASE}/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch template"
      );
    }
  }
);

// Update template
export const updateTemplate = createAsyncThunk(
  "template/updateTemplate",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await put(`${TEMPLATE_BASE}/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update template"
      );
    }
  }
);

// Delete template
export const deleteTemplate = createAsyncThunk(
  "template/deleteTemplate",
  async (id, { rejectWithValue }) => {
    try {
      await del(`${TEMPLATE_BASE}/${id}`);
      return id; // Return the ID to remove from state
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete template"
      );
    }
  }
);