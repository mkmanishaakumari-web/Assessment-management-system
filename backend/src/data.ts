export const assessments: any[] = [
  {
    session_id: "session_001",
    accuracy: 80,
    assessment_id: "as_hr_02",
    bodyCompositionData: { BMI: "33.145", BFC: "29.754" },
    exercises: [{ id: 235, name: "Jog test", setList: [{ time: 61 }] }],
    vitalsMap: { vitals: { bp_sys: 124, bp_dia: 82, heart_rate: 75 } }
  },
  {
    session_id: "session_002",
    accuracy: 17,
    assessment_id: "as_card_01",
    bodyCompositionData: { BMI: "9.51" },
    exercises: [{ id: 235, name: "Jog test", setList: [{ time: 47 }] }],
    vitalsMap: { vitals: { bp_sys: 110, bp_dia: 75, heart_rate: 66 } }
  }
];

export function findBySessionId(session_id: string) {
  return assessments.find((a) => a.session_id === session_id);
}
