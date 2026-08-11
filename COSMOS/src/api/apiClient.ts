const API_BASE = 'https://vibewquest-be.onrender.com/api/v1';
const STORAGE_KEY = 'cosmos_notes_studentId';

export const getStudentId = async (): Promise<string> => {
  let studentId = localStorage.getItem(STORAGE_KEY);
  
  if (!studentId) {
    try {
      const res = await fetch(`${API_BASE}/init`);
      if (!res.ok) throw new Error('Failed to initialize API');
      const data = await res.json();
      studentId = data.studentId;
      if (studentId) {
        localStorage.setItem(STORAGE_KEY, studentId);
      } else {
        throw new Error('No studentId in response');
      }
    } catch (e) {
      console.error('API Init Error:', e);
      throw e;
    }
  }
  
  return studentId;
};

export const api = {
  async getAll(collection: string) {
    const studentId = await getStudentId();
    const res = await fetch(`${API_BASE}/${studentId}/${collection}`);
    if (!res.ok) throw new Error(`Failed to fetch ${collection}`);
    return res.json();
  },

  async create(collection: string, data: any) {
    const studentId = await getStudentId();
    const res = await fetch(`${API_BASE}/${studentId}/${collection}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Failed to create in ${collection}`);
    return res.json();
  },

  async update(collection: string, documentId: string, data: any) {
    const studentId = await getStudentId();
    const res = await fetch(`${API_BASE}/${studentId}/${collection}/${documentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Failed to update ${documentId} in ${collection}`);
    return res.json();
  },

  async delete(collection: string, documentId: string) {
    const studentId = await getStudentId();
    const res = await fetch(`${API_BASE}/${studentId}/${collection}/${documentId}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error(`Failed to delete ${documentId} in ${collection}`);
    return res.json();
  }
};
