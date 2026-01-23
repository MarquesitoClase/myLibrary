import axios from "axios";

const API_URL = "http://localhost:3000/books";

//Get
export const getAllBooks = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

//Post
export const createBook = async (newBook) => {
    const response = await axios.post(API_URL, newBook);
    return response.data;
};

//Delete
export const deleteBook = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

//Put
export const updateBook = async (id, updatedBook) => {
    const response = await axios.put(`${API_URL}/${id}`, updatedBook);
    return response.data;
};
