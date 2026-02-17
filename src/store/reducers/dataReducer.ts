import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    totalCard: 10,
};

export const dataReducer = createSlice({
    name: "dataSlice",
    initialState: initialState,
    reducers: {
        increaseTotalCard: (state) => {
            state.totalCard += 1;
        },  
        increseTotalCardByAmount: (state, action) => {
            state.totalCard += action.payload;
        }
    },
});

export const { increaseTotalCard, increseTotalCardByAmount } = dataReducer.actions;
export default dataReducer.reducer;