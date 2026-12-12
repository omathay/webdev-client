"use client";

import { createContext, useContext } from "react";

export const QuizPointsContext = createContext<(points: number) => void>(() => {});

export const useSetQuizPoints = () => useContext(QuizPointsContext);