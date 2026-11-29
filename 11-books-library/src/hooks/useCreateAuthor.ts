import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createAuthor } from "../services/BooksAPI";
import type { Author } from "../services/BooksAPI.types";

const useCreateAuthor = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createAuthor,
		onError: () => {
			// 😳
			toast.warning("Something bad happened 😳! It was not possible to create the author. Please try again later.");
		},
		onSuccess: (newAuthor) => {
			// add the new author to the list of authors in the query cache
			queryClient.setQueryData<Author[]>(["authors"], (prevAuthors) => {
				return [...(prevAuthors ?? []), newAuthor];
			});

			// also insert the new author into the query cache
			queryClient.setQueryData(["author", { id: newAuthor.id }], { ...newAuthor, books: [] });

			// 🥂
			toast.success("Author created 🤩");
		},
	});
};

export default useCreateAuthor;
