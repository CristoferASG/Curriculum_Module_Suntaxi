import axios from "axios";
import { CurriculumFormData } from "../types/curriculum.types";

// Cambia esta IP por la de tu PC donde corre NestJS
const BASE_URL = "http://192.168.100.51:3000";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export const buildCurriculumPayload = (data: CurriculumFormData, user_id: number) => ({
  user_id,
  academic: data.academicDatas.map((a) => ({
    institution: a.institution,
    qualification: a.qualification,
    start_date: `${a.year}-01-01`,
    end_date: null,
  })),
  work: data.workExperiences.map((w) => ({
    company: w.company,
    position: w.position,
    start_date: `${w.start_date}-01-01`,
    end_date: null,
    description: w.activities,
  })),
  dual: data.dualPractices.map((d) => ({
    date: `${d.start_date}-01-01`,
    institution: d.company,
    learning_position: d.position,
    activities: d.activities,
  })),
  additional: data.additionalInformations.map((ad) => ({
    date: `${ad.date}-01-01`,
    institution: ad.institution,
    achievement: ad.title,
    detail: ad.description,
  })),
});

export const saveCurriculum = async (data: CurriculumFormData, user_id: number = 3) => {
  const payload = buildCurriculumPayload(data, user_id);
  console.log("📦 Payload enviado:", JSON.stringify(payload, null, 2));
  const response = await api.post("/api/curriculum", payload);
  return response.data;
};

export default api;