"use client";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const SCRIPT_URL = process.env.NEXT_PUBLIC_SCRIPT_URL;

export const register = createAsyncThunk(
  "getQuote/register",
  async (formData, { rejectWithValue }) => {
    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(formData),
      });
      return formData;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const getQuote = createSlice({
  name: "getQuote",
  initialState: {
    user: null,
    loading: false,
    success: false,
    error: null,
  },
  reducers: {
    resetStatus: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { resetStatus } = getQuote.actions;
export default getQuote.reducer;