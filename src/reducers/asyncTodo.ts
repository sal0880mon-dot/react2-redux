import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

type Person = {
    data: any[];
    users: any[];
    totalPages:number
};

export const api = "https://to-dos-api.softclub.tj/api/todos";

const initialState: Person = {
    data: [],
    users:[],
    totalPages:1
};


// get todos {

export const getData = createAsyncThunk("todolist/getData", async ({search='',page=1}:{search?:string,page?:number}) => {
    try {
        const { data } = await axios.get(api,{
            params:{
                search,
                page,
                pageSize:10
            }
        });
        return data;
    } catch (error) {
        console.error(error);
    }
});

// }


export const deleteData = createAsyncThunk(
    "todolist/deleteData",
    async (id: number, { dispatch }) => {
        try {
            const { data } = await axios.delete(`${api}/${id}`);
            dispatch(getData());
            return data
        } catch (error) {
            console.error(error);
        }
    }
);

export const addData = createAsyncThunk(
    "todolist/addData",
    async (user: any, { dispatch }) => {
        try {
            const {data}=await axios.post(api, user);
            dispatch(getData());
            return data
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


// get todos {

export const getUser = createAsyncThunk(
    "todolist/getUser",
    async () => {
        try {
            const { data } = await axios.get('https://to-dos-api.softclub.tj/api/users');
            return data
        } catch (error) {
            console.error(error);
        }
    }
);

// }

export const asyncTodoSlice = createSlice({
    name: "todolist",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getData.fulfilled, (state, { payload }) => {
                state.data = payload.data;
                state.totalPages = payload.totalPages;
            })
            .addCase(getUser.fulfilled, (state, { payload }) => {
                state.users = payload.data;
            });
    },
});


export default asyncTodoSlice.reducer;