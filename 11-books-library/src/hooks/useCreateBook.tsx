import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createBook } from "../services/BooksAPI";

const useCreateBook = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createBook,
		onError: () => {
			// 😳
			toast.warning("Something bad happened 😳! It was not possible to create the book. Please try again later.");
		},
		onSuccess: (newBook) => {
			// invalidate the books list
			queryClient.invalidateQueries({
				queryKey: ["books"],
			});

			// also insert the new book into the query cache
			queryClient.setQueryData(["book", { id: newBook.id }], newBook);

			// invalidate the author that we created the book for
			queryClient.invalidateQueries({
				queryKey: ["author", { id: newBook.authorId }],
			});

			// 🥂
			toast.success("Book created 🤩");
		},
	});
};

export default useCreateBook;
