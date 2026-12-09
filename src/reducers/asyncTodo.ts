import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

type Person = {
    data: any[];
};

export const api = "https://to-dos-api.softclub.tj/api/todos";

const initialState: Person = {
    data: [],
};

export const getData = createAsyncThunk("todolist/getData", async () => {
    try {
        const { data } = await axios.get(api);
        return data;
    } catch (error) {
        console.error(error);
    }
});

export const deleteData = createAsyncThunk(
    "todolist/deleteData",
    async (id: number, { dispatch }) => {
        try {
            await axios.delete(`${api}/${id}`);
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
            await axios.post(api, user);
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
            await axios.put(`${api}/${user.id}`, user);
            dispatch(getData());
        } catch (error) {
            console.error(error);
        }
    }
);

export const asyncTodoSlice = createSlice({
    name: "todolist",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getData.fulfilled, (state, { payload }) => {
            state.data = payload.data;
        });
    },
});

export default asyncTodoSlice.reducer;