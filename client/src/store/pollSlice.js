import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  question: null,
  answers: {},
  studentName: "",
};

const pollSlice = createSlice({
  name: "poll",
  initialState,
  reducers: {
    setQuestion(state, action) {
      state.question = action.payload;
    },
    setAnswers(state, action) {
      state.answers = action.payload;
    },
    setStudentName(state, action) {
      state.studentName = action.payload;
    },
    clearPoll(state) {
      state.question = null;
      state.answers = {};
    },
  },
});

export const { setQuestion, setAnswers, setStudentName, clearPoll } =
  pollSlice.actions;
export default pollSlice.reducer;
