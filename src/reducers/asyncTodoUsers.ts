import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

type Person = {
    data: any[];
};

export const userApi = "https://to-dos-api.softclub.tj/api/users"

const initialState: Person = {
    data: [],
};

export const getData = createAsyncThunk("todolist/getData", async () => {
    try {
        const { data } = await axios.get(userApi);
        return data;
    } catch (error) {
        console.error(error);
    }
});

export const deleteData = createAsyncThunk(
    "todolist/deleteData",
    async (id: number, { dispatch }) => {
        try {
            await axios.delete(`${userApi}/${id}`);
            dispatch(getData());
        } catch (error) {
            console.error(error);
        }
    }
);

export const addData = createAsyncThunk(
    "todolist/addData",
    async (user: any, { dispatch }) => {
        try {
            await axios.post(userApi, user);
            dispatch(getData());
        } catch (error) {
            console.error(error);
        }
    }
);

export const editData = createAsyncThunk(
    "todolist/editData",
    async (user: any, { dispatch }) => {
        try {
            await axios.put(`${userApi}/${user.id}`, user);
            dispatch(getData());
        } catch (error) {
            console.error(error);
        }
    }
);

export const asyncTodoUsersSlice = createSlice({
    name: "todolist",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getData.fulfilled, (state, { payload }) => {
            state.data = payload.data;
        });
    },
});

export default asyncTodoUsersSlice.reducer;