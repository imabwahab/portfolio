import { createContext, useContext } from "react";

/** Lets any component (work cards, system map, command palette) open a case study. */
export const CaseStudyContext = createContext({ open: () => {} });

export const useCaseStudy = () => useContext(CaseStudyContext);
