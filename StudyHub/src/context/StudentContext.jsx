import { createContext, useContext } from "react";
const student = {
  name: "Priya Nair",
  email: "priya@gmail.com",
  year: "3rd Year",
};

const StudentContext = createContext();

export function StudentProvider({children}){
  return (
    <StudentContext.Provider value={student}>
      {children}
    </StudentContext.Provider>
  );
}

export function useUser() {
  return useContext(StudentContext);
}