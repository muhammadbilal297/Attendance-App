import { createSlice } from "@reduxjs/toolkit";

const instSlice = createSlice({
    name: "instConfig",
    initialState: {
        instName: 'SMIT',
        SessionYear: "2025,2026",
        totalStudent: 0

    },
    reducers: {
        updateStudentCount: (a,b) => {
      a.totalStudent = b.payload
        } ,
        updatesessionyear:(a , b ) => {
            a.SessionYear = b.payload
        }
    }
})

export const {updateStudentCount,updatesessionyear} = instSlice.actions
export default instSlice.reducer
