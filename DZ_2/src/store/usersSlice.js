import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async () => {
        const res = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );
        return res.data;
    }
);

const usersSlice = createSlice({
    name: "users",
    initialState: {
        list: [],
        status: "idle",
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = "success";
                state.list = action.payload;
            });
    },
});

export default usersSlice.reducer;
